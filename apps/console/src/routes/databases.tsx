import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { ExternalLinkIcon, PlayIcon, RefreshCwIcon, SquareIcon } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { EmptyState, PageHeader, StatCard } from "../components/page";
import { Alert } from "../components/ui/alert";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardTitle } from "../components/ui/card";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../components/ui/table";
import { formatTimestamp } from "../lib/format";

export interface StudioInfo {
	database: string;
	pid: number;
	port: number;
	startedAt: string;
	url: string;
}

export interface DatabaseRow {
	backends: number;
	cacheHit: number | null;
	commits: number;
	deadlocks: number;
	kind: "control-plane" | "tenant" | "other";
	name: string;
	rollbacks: number;
	sizeBytes: number;
	studio: StudioInfo | null;
	tempBytes: number;
}

export interface DatabasesStats {
	controlDbName: string;
	databases: DatabaseRow[];
	error?: string;
	generatedAt: string;
	host: string;
	port: number;
	tenantPrefix: string;
	warnings: string[];
}

function dbEnv() {
	return {
		controlDbName: process.env.DB_NAME ?? "control_plane",
		host: process.env.DB_HOST ?? "localhost",
		password: process.env.DB_PASSWORD ?? "root",
		port: Number(process.env.DB_PORT ?? "5410"),
		ssl: (process.env.DB_SSL ?? "false").toLowerCase() === "true",
		tenantPrefix: process.env.TENANT_DB_PREFIX ?? "tenant",
		user: process.env.DB_USER ?? "root",
	};
}

interface CatalogRow {
	backends: number;
	blks_hit: number;
	blks_read: number;
	commits: number;
	deadlocks: number;
	name: string;
	rollbacks: number;
	size: number;
	temp_bytes: number;
}

async function queryCatalog(database: string): Promise<CatalogRow[]> {
	// Runtime-only: @vite-ignore keeps pg out of the client bundle.
	const { Pool } = await import(/* @vite-ignore */ "pg");
	const env = dbEnv();
	const pool = new Pool({
		database,
		host: env.host,
		password: env.password,
		port: env.port,
		ssl: env.ssl ? { rejectUnauthorized: false } : false,
		user: env.user,
	});
	try {
		const result = await pool.query(
			`SELECT d.datname AS name,
				pg_database_size(d.datname) AS size,
				COALESCE(s.numbackends, 0) AS backends,
				COALESCE(s.xact_commit, 0) AS commits,
				COALESCE(s.xact_rollback, 0) AS rollbacks,
				COALESCE(s.blks_hit, 0) AS blks_hit,
				COALESCE(s.blks_read, 0) AS blks_read,
				COALESCE(s.deadlocks, 0) AS deadlocks,
				COALESCE(s.temp_bytes, 0) AS temp_bytes
			FROM pg_database d
			LEFT JOIN pg_stat_database s ON s.datname = d.datname
			WHERE NOT d.datistemplate
			ORDER BY d.datname`,
		);
		return result.rows.map((row) => ({
			backends: Number(row.backends ?? 0),
			blks_hit: Number(row.blks_hit ?? 0),
			blks_read: Number(row.blks_read ?? 0),
			commits: Number(row.commits ?? 0),
			deadlocks: Number(row.deadlocks ?? 0),
			name: String(row.name),
			rollbacks: Number(row.rollbacks ?? 0),
			size: Number(row.size ?? 0),
			temp_bytes: Number(row.temp_bytes ?? 0),
		}));
	} finally {
		await pool.end();
	}
}

async function databaseExists(name: string): Promise<boolean> {
	const { Pool } = await import(/* @vite-ignore */ "pg");
	const env = dbEnv();
	const pool = new Pool({
		database: env.controlDbName,
		host: env.host,
		password: env.password,
		port: env.port,
		ssl: env.ssl ? { rejectUnauthorized: false } : false,
		user: env.user,
	});
	try {
		const result = await pool.query(
			"SELECT 1 FROM pg_database WHERE datname = $1 AND NOT datistemplate",
			[name],
		);
		return result.rowCount === 1;
	} finally {
		await pool.end();
	}
}

interface StudioRecord {
	configPath: string;
	database: string;
	dir: string;
	pid: number;
	port: number;
	startedAt: string;
}

function studioStore(): Map<string, StudioRecord> {
	const global = globalThis as unknown as Record<string, Map<string, StudioRecord> | undefined>;
	const existing = global.aspenDbStudios;
	if (existing) {
		return existing;
	}
	const created = new Map<string, StudioRecord>();
	global.aspenDbStudios = created;
	return created;
}

function sanitizeDbName(name: string): string {
	return name.replace(/[^a-zA-Z0-9_-]/g, "_");
}

function studioDirFor(database: string, port: number): string {
	return `/tmp/aspen-db-studio-${sanitizeDbName(database)}-${port}`;
}

function parseStudioDir(configPath: string): { database: string; port: number } | null {
	const segments = configPath.split("/");
	const base = segments[segments.length - 2] ?? "";
	const prefix = "aspen-db-studio-";
	if (!base.startsWith(prefix)) {
		return null;
	}
	const rest = base.slice(prefix.length);
	const match = /-(\d+)$/.exec(rest);
	if (!match?.[1]) {
		return null;
	}
	return {
		database: rest.slice(0, rest.length - match[0].length),
		port: Number.parseInt(match[1], 10),
	};
}

function isAlive(pid: number): boolean {
	try {
		process.kill(pid, 0);
		return true;
	} catch {
		return false;
	}
}

async function scanStudioProcesses(): Promise<{ configPath: string; pid: number }[]> {
	try {
		const childProcess = await import(/* @vite-ignore */ "node:child_process");
		const { promisify } = await import(/* @vite-ignore */ "node:util");
		const execFileAsync = promisify(childProcess.execFile);
		const { stdout } = await execFileAsync("ps", ["-eo", "pid,args"], {
			maxBuffer: 4 * 1024 * 1024,
			timeout: 8000,
		});
		const found: { configPath: string; pid: number }[] = [];
		for (const line of stdout.split("\n")) {
			const match = /^\s*(\d+)\s+(.*)$/.exec(line);
			if (!match?.[1] || !match[2]) {
				continue;
			}
			const args = match[2];
			if (!args.includes("drizzle-kit") || !args.includes("studio") || !args.includes("--config")) {
				continue;
			}
			const config = /--config\s+(\S+)/.exec(args);
			if (!config?.[1] || !config[1].includes("aspen-db-studio-")) {
				continue;
			}
			found.push({ configPath: config[1], pid: Number.parseInt(match[1], 10) });
		}
		return found;
	} catch {
		return [];
	}
}

function studioPageUrl(port: number): string {
	// Hosted Studio UI; it connects back to the local `drizzle-kit studio`
	// server, which binds 0.0.0.0 so localhost always works from this machine.
	return `https://local.drizzle.studio?port=${port}`;
}

async function listStudios(databases: string[]): Promise<Map<string, StudioInfo>> {
	const store = studioStore();
	for (const [name, record] of store) {
		if (!isAlive(record.pid)) {
			store.delete(name);
		}
	}
	const bySanitized = new Map(databases.map((name) => [sanitizeDbName(name), name]));
	for (const proc of await scanStudioProcesses()) {
		const parsed = parseStudioDir(proc.configPath);
		if (!parsed || !isAlive(proc.pid)) {
			continue;
		}
		const real = bySanitized.get(parsed.database);
		if (!real || store.has(real)) {
			continue;
		}
		// Adopt studios started before the last console restart (detached children survive it).
		const dir = proc.configPath.split("/").slice(0, -1).join("/");
		store.set(real, {
			configPath: proc.configPath,
			database: real,
			dir,
			pid: proc.pid,
			port: parsed.port,
			startedAt: new Date().toISOString(),
		});
	}
	const out = new Map<string, StudioInfo>();
	for (const [name, record] of store) {
		out.set(name, {
			database: name,
			pid: record.pid,
			port: record.port,
			startedAt: record.startedAt,
			url: studioPageUrl(record.port),
		});
	}
	return out;
}

async function isPortFree(port: number): Promise<boolean> {
	const net = await import(/* @vite-ignore */ "node:net");
	return new Promise((resolve) => {
		const server = net.createServer();
		server.once("error", () => resolve(false));
		server.once("listening", () => {
			server.close(() => {
				resolve(true);
			});
		});
		server.listen(port, "0.0.0.0");
	});
}

async function waitForPort(port: number, timeoutMs: number): Promise<boolean> {
	const net = await import(/* @vite-ignore */ "node:net");
	const deadline = Date.now() + timeoutMs;
	while (Date.now() < deadline) {
		const open = await new Promise<boolean>((resolve) => {
			const socket = net.createConnection({ host: "127.0.0.1", port, timeout: 1000 });
			socket.once("connect", () => {
				socket.destroy();
				resolve(true);
			});
			socket.once("error", () => {
				socket.destroy();
				resolve(false);
			});
			socket.once("timeout", () => {
				socket.destroy();
				resolve(false);
			});
		});
		if (open) {
			return true;
		}
		await new Promise<void>((resolve) => {
			setTimeout(resolve, 300);
		});
	}
	return false;
}

async function findStudioBin(): Promise<{ args: string[]; cmd: string }> {
	const path = await import(/* @vite-ignore */ "node:path");
	const fs = await import(/* @vite-ignore */ "node:fs/promises");
	let dir: string | null = process.cwd();
	while (dir !== null) {
		for (const rel of [
			"node_modules/drizzle-kit/bin.js",
			"packages/platform/node_modules/drizzle-kit/bin.js",
			"packages/workspace/node_modules/drizzle-kit/bin.js",
		]) {
			const candidate = path.join(dir, rel);
			try {
				await fs.access(candidate);
				return { args: [candidate], cmd: process.execPath };
			} catch {
				// Try the next candidate.
			}
		}
		const parent = path.dirname(dir);
		dir = parent === dir ? null : parent;
	}
	return { args: ["drizzle-kit"], cmd: "bunx" };
}

function renderDrizzleConfig(database: string): string {
	const env = dbEnv();
	const ssl = env.ssl ? "{ rejectUnauthorized: false }" : "false";
	return `// Generated by Aspen OS console; do not edit.
export default {
  dialect: "postgresql",
  dbCredentials: {
    database: ${JSON.stringify(database)},
    host: ${JSON.stringify(env.host)},
    password: ${JSON.stringify(env.password)},
    port: ${env.port},
    ssl: ${ssl},
    user: ${JSON.stringify(env.user)},
  },
};
`;
}

const STUDIO_PORT_START = 4984;
const STUDIO_PORT_END = 5100;

const fetchDatabases = createServerFn({ method: "GET" }).handler(
	async (): Promise<DatabasesStats> => {
		const warnings: string[] = [];
		const generatedAt = new Date().toISOString();
		const env = dbEnv();
		const empty = (error?: string): DatabasesStats => ({
			controlDbName: env.controlDbName,
			databases: [],
			error,
			generatedAt,
			host: env.host,
			port: env.port,
			tenantPrefix: env.tenantPrefix,
			warnings,
		});
		let catalog: CatalogRow[];
		try {
			catalog = await queryCatalog(env.controlDbName);
		} catch {
			try {
				catalog = await queryCatalog("postgres");
				warnings.push(
					`Control database “${env.controlDbName}” unreachable; listing via “postgres”.`,
				);
			} catch (error) {
				return empty(error instanceof Error ? error.message : String(error));
			}
		}
		const studios = await listStudios(catalog.map((row) => row.name));
		const databases: DatabaseRow[] = catalog.map((row) => {
			const kind =
				row.name === env.controlDbName
					? ("control-plane" as const)
					: row.name.startsWith(`${env.tenantPrefix}_`)
						? ("tenant" as const)
						: ("other" as const);
			const reads = row.blks_hit + row.blks_read;
			return {
				backends: row.backends,
				cacheHit: reads > 0 ? row.blks_hit / reads : null,
				commits: row.commits,
				deadlocks: row.deadlocks,
				kind,
				name: row.name,
				rollbacks: row.rollbacks,
				sizeBytes: row.size,
				studio: studios.get(row.name) ?? null,
				tempBytes: row.temp_bytes,
			};
		});
		const rank = (kind: DatabaseRow["kind"]): number =>
			kind === "control-plane" ? 0 : kind === "tenant" ? 1 : 2;
		databases.sort((a, b) => rank(a.kind) - rank(b.kind) || a.name.localeCompare(b.name));
		return {
			controlDbName: env.controlDbName,
			databases,
			generatedAt,
			host: env.host,
			port: env.port,
			tenantPrefix: env.tenantPrefix,
			warnings,
		};
	},
);

const startStudioFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => data as { database: string })
	.handler(async ({ data }): Promise<StudioInfo> => {
		const database = data.database?.trim() ?? "";
		if (!/^[a-zA-Z0-9_.-]+$/.test(database)) {
			throw new Error(`Invalid database name: “${database}”`);
		}
		if (!(await databaseExists(database))) {
			throw new Error(`Database “${database}” does not exist`);
		}
		const existing = (await listStudios([database])).get(database);
		if (existing) {
			return existing;
		}
		const store = studioStore();
		const taken = new Set([...store.values()].map((record) => record.port));
		let port = STUDIO_PORT_START;
		while (port <= STUDIO_PORT_END && (taken.has(port) || !(await isPortFree(port)))) {
			port += 1;
		}
		if (port > STUDIO_PORT_END) {
			throw new Error(`No free port in ${STUDIO_PORT_START}–${STUDIO_PORT_END} for Drizzle Studio`);
		}
		const dir = studioDirFor(database, port);
		const configPath = `${dir}/drizzle.config.ts`;
		const fs = await import(/* @vite-ignore */ "node:fs/promises");
		await fs.mkdir(dir, { recursive: true });
		await fs.writeFile(configPath, renderDrizzleConfig(database), "utf8");

		const { spawn } = await import(/* @vite-ignore */ "node:child_process");
		const bin = await findStudioBin();
		const child = spawn(
			bin.cmd,
			[...bin.args, "studio", "--config", configPath, "--port", String(port), "--host", "0.0.0.0"],
			{ detached: true, env: { ...process.env }, stdio: "ignore" },
		);
		child.unref();
		if (child.pid === undefined) {
			throw new Error(`Failed to spawn Drizzle Studio for “${database}”`);
		}
		const startedAt = new Date().toISOString();
		store.set(database, { configPath, database, dir, pid: child.pid, port, startedAt });
		if (!(await waitForPort(port, 20_000))) {
			await stopStudioProcess(database).catch(() => {});
			throw new Error(`Drizzle Studio for “${database}” did not listen on port ${port} in time`);
		}
		return { database, pid: child.pid, port, startedAt, url: studioPageUrl(port) };
	});

async function stopStudioProcess(database: string): Promise<boolean> {
	const store = studioStore();
	const record = store.get(database);
	if (!record) {
		const discovered = (await listStudios([database])).get(database);
		if (!discovered) {
			return false;
		}
		try {
			process.kill(discovered.pid, "SIGTERM");
		} catch {
			return false;
		}
		return true;
	}
	store.delete(database);
	try {
		process.kill(record.pid, "SIGTERM");
	} catch {
		// Already gone; still clean up the config dir below.
	}
	const deadline = Date.now() + 5000;
	while (Date.now() < deadline && isAlive(record.pid)) {
		await new Promise<void>((resolve) => {
			setTimeout(resolve, 200);
		});
	}
	if (isAlive(record.pid)) {
		try {
			process.kill(record.pid, "SIGKILL");
		} catch {
			// Gone between the check and the kill.
		}
	}
	const fs = await import(/* @vite-ignore */ "node:fs/promises");
	await fs.rm(record.dir, { force: true, recursive: true }).catch(() => {});
	return true;
}

const stopStudioFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => data as { database: string })
	.handler(async ({ data }): Promise<{ database: string; stopped: boolean }> => {
		const database = data.database?.trim() ?? "";
		const stopped = await stopStudioProcess(database);
		return { database, stopped };
	});

export const Route = createFileRoute("/databases")({
	component: DatabasesPage,
	head: () => ({ meta: [{ title: "Databases · Aspen OS Console" }] }),
	loader: () => fetchDatabases(),
});

function formatBytes(bytes: number): string {
	if (bytes <= 0) {
		return "0 B";
	}
	const units = ["B", "KB", "MB", "GB", "TB"];
	const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
	return `${(bytes / 1024 ** i).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

function formatPercent(ratio: number | null): string {
	return ratio === null ? "—" : `${(ratio * 100).toFixed(1)}%`;
}

function kindLabel(kind: DatabaseRow["kind"]): string {
	return kind === "control-plane" ? "control plane" : kind;
}

function StudioActions({
	database,
	onStart,
	onStop,
	pending,
	studioPort,
	studioUrl,
}: {
	database: string;
	onStart: (database: string) => void;
	onStop: (database: string) => void;
	pending: boolean;
	studioPort: number | null;
	studioUrl: string | null;
}) {
	const handleStart = useCallback(() => {
		onStart(database);
	}, [database, onStart]);
	const handleStop = useCallback(() => {
		onStop(database);
	}, [database, onStop]);
	if (studioUrl === null || studioPort === null) {
		return (
			<Button
				variant="outline"
				size="xs"
				aria-label={`Start Drizzle Studio for ${database}`}
				disabled={pending}
				onClick={handleStart}
			>
				<PlayIcon />
				{pending ? <span>Starting…</span> : <span className="hidden sm:inline">Start Studio</span>}
			</Button>
		);
	}
	return (
		<span className="flex items-center gap-1.5">
			<Button
				variant="outline"
				size="xs"
				aria-label={`Open Drizzle Studio for ${database}`}
				nativeButton={false}
				render={
					<a href={studioUrl} target="_blank" rel="noreferrer">
						<ExternalLinkIcon />
						<span className="hidden sm:inline">Open</span>
					</a>
				}
			/>
			<Button
				variant="ghost"
				size="xs"
				aria-label={`Stop Drizzle Studio for ${database}`}
				disabled={pending}
				onClick={handleStop}
			>
				<SquareIcon />
				{pending ? <span>…</span> : <span className="hidden sm:inline">Stop</span>}
			</Button>
		</span>
	);
}

function DatabasesPage() {
	const data = Route.useLoaderData();
	const router = useRouter();
	const [pending, setPending] = useState<string | null>(null);
	const [actionError, setActionError] = useState<string | null>(null);
	const [refreshing, setRefreshing] = useState(false);
	const refresh = useCallback(() => {
		void router.invalidate();
	}, [router]);
	const manualRefresh = useCallback(async () => {
		setRefreshing(true);
		try {
			await router.invalidate();
		} finally {
			setRefreshing(false);
		}
	}, [router]);
	useEffect(() => {
		const id = setInterval(refresh, 5000);
		return () => clearInterval(id);
	}, [refresh]);
	const updatedAt = formatTimestamp(data.generatedAt);
	const running = data.databases.filter((db) => db.studio !== null).length;
	const totalSize = data.databases.reduce((sum, db) => sum + db.sizeBytes, 0);
	const totalBackends = data.databases.reduce((sum, db) => sum + db.backends, 0);

	const startDatabase = useCallback(
		async (database: string) => {
			setPending(database);
			setActionError(null);
			try {
				await startStudioFn({ data: { database } });
				await router.invalidate();
			} catch (error) {
				setActionError(error instanceof Error ? error.message : String(error));
			} finally {
				setPending(null);
			}
		},
		[router],
	);

	const stopDatabase = useCallback(
		async (database: string) => {
			setPending(database);
			setActionError(null);
			try {
				await stopStudioFn({ data: { database } });
				await router.invalidate();
			} catch (error) {
				setActionError(error instanceof Error ? error.message : String(error));
			} finally {
				setPending(null);
			}
		},
		[router],
	);

	return (
		<div className="flex flex-col gap-4">
			<PageHeader
				eyebrow="Resources"
				title="Databases"
				description={`Tenant databases on ${data.host}:${data.port} (prefix “${data.tenantPrefix}_”). Start a Drizzle Studio per database to inspect its live schema and rows.`}
				actions={
					<Button
						variant="outline"
						className="print:hidden"
						disabled={refreshing}
						onClick={manualRefresh}
					>
						<RefreshCwIcon className={refreshing ? "animate-spin" : undefined} />
						{refreshing ? "Refreshing…" : "Refresh"}
					</Button>
				}
			/>
			<p className="font-mono text-2xs text-muted-foreground print:hidden">
				Updated {updatedAt} · Refreshes every 5s
			</p>

			{data.error && (
				<Alert variant="destructive">
					<p className="text-sm font-medium">Unavailable</p>
					<p className="text-sm text-muted-foreground">{data.error}</p>
				</Alert>
			)}
			{actionError && (
				<Alert variant="destructive">
					<p className="text-sm">{actionError}</p>
				</Alert>
			)}
			{data.warnings.map((warning) => (
				<Alert key={warning} variant="warning">
					<p className="text-sm">{warning}</p>
				</Alert>
			))}

			{!data.error && (
				<>
					<div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
						<StatCard label="Databases" value={String(data.databases.length)} />
						<StatCard label="Total size" value={formatBytes(totalSize)} />
						<StatCard label="Connections" value={String(totalBackends)} />
						<StatCard label="Studios running" value={String(running)} />
					</div>

					<Card className="gap-3">
						<div className="flex items-center justify-between">
							<CardTitle>Tenant databases</CardTitle>
							<Badge variant="secondary">{data.databases.length}</Badge>
						</div>
						{data.databases.length === 0 ? (
							<EmptyState message="No databases found on this host." />
						) : (
							<Table aria-label="Tenant databases">
								<TableHeader>
									<TableRow>
										<TableHead>Database</TableHead>
										<TableHead className="max-2xl:hidden print:hidden">Kind</TableHead>
										<TableHead className="text-right max-sm:hidden">Size</TableHead>
										<TableHead className="text-right max-2xl:hidden print:hidden">Conns</TableHead>
										<TableHead className="text-right max-2xl:hidden print:hidden">
											Cache hit
										</TableHead>
										<TableHead className="text-right max-2xl:hidden print:hidden">
											Commits / Rollbacks
										</TableHead>
										<TableHead className="max-lg:hidden">Studio</TableHead>
										<TableHead className="text-right print:hidden">Actions</TableHead>
									</TableRow>
								</TableHeader>
								<TableBody>
									{data.databases.map((db) => (
										<TableRow key={db.name}>
											<TableCell className="font-mono text-xs">
												<span className="flex items-center gap-2">
													<span className="max-sm:max-w-[135px] max-sm:truncate">{db.name}</span>
													<span className="lg:hidden">
														{db.studio ? (
															<Badge variant="success">live</Badge>
														) : (
															<Badge variant="secondary">stopped</Badge>
														)}
													</span>
												</span>
											</TableCell>
											<TableCell className="max-2xl:hidden print:hidden">
												<Badge variant="outline">{kindLabel(db.kind)}</Badge>
											</TableCell>
											<TableCell className="text-right font-mono numeric text-xs max-sm:hidden">
												{formatBytes(db.sizeBytes)}
											</TableCell>
											<TableCell className="text-right font-mono numeric text-xs max-2xl:hidden print:hidden">
												{db.backends}
											</TableCell>
											<TableCell className="text-right font-mono numeric text-xs max-2xl:hidden print:hidden">
												{formatPercent(db.cacheHit)}
											</TableCell>
											<TableCell className="text-right font-mono numeric text-xs max-2xl:hidden print:hidden">
												{db.commits} / {db.rollbacks}
											</TableCell>
											<TableCell className="font-mono text-xs max-lg:hidden">
												{db.studio ? (
													<Badge variant="success">:{db.studio.port} ● live</Badge>
												) : (
													<span className="text-muted-foreground">stopped</span>
												)}
											</TableCell>
											<TableCell className="text-right print:hidden">
												<StudioActions
													database={db.name}
													pending={pending === db.name}
													onStart={startDatabase}
													onStop={stopDatabase}
													studioPort={db.studio?.port ?? null}
													studioUrl={db.studio?.url ?? null}
												/>
											</TableCell>
										</TableRow>
									))}
								</TableBody>
							</Table>
						)}
					</Card>
				</>
			)}
		</div>
	);
}
