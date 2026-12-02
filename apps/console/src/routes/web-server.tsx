import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useCallback, useEffect } from "react";

export interface WebServerPort {
	comm: string;
	local: string;
	pid: number;
	proto: string;
}

export interface WebServerConnection {
	comm: string;
	local: string;
	peer: string;
	pid: number;
	proto: string;
	state: string;
}

export interface WebServerSubtree {
	connections: number;
	cpu: number;
	diskRead: number;
	diskWrite: number;
	mem: number;
	pids: number;
	ports: number;
	rssBytes: number;
	swapBytes: number;
}

export interface WebServerNode {
	args: string;
	children: WebServerNode[];
	comm: string;
	connectionCount: number;
	cpu: number;
	depth: number;
	diskRead: number;
	diskWrite: number;
	etime: string;
	mem: number;
	pid: number;
	portCount: number;
	ppid: number;
	rssBytes: number;
	subtree: WebServerSubtree;
	swapBytes: number;
	vszBytes: number;
}

export interface WebServerStats {
	alive: boolean;
	connections: WebServerConnection[];
	error?: string;
	generatedAt: string;
	group: WebServerSubtree & { vszBytes: number };
	interfaces: { name: string; rxBytes: number; txBytes: number }[];
	pid: number | null;
	pidFile: string;
	pidRaw: string;
	ports: WebServerPort[];
	tree: WebServerNode[];
	warnings: string[];
}

async function run(cmd: string, args: string[]): Promise<string> {
	try {
		const childProcess = await import("node:child_process");
		const { promisify } = await import("node:util");
		const execFileAsync = promisify(childProcess.execFile);
		const { stdout } = await execFileAsync(cmd, args, {
			encoding: "utf8",
			maxBuffer: 16 * 1024 * 1024,
			timeout: 8000,
		});
		return typeof stdout === "string" ? stdout : "";
	} catch {
		return "";
	}
}

interface ProcRow {
	args: string;
	comm: string;
	cpu: number;
	etime: string;
	mem: number;
	pid: number;
	ppid: number;
	rssBytes: number;
	vszBytes: number;
}

function parsePs(output: string): ProcRow[] {
	const rows: ProcRow[] = [];
	for (const line of output.split("\n")) {
		const trimmed = line.trim();
		if (!trimmed || /^pid\b/i.test(trimmed)) {
			continue;
		}
		const match = /^(\S+)\s+(\S+)\s+(\S+)\s+(\S+)\s+(\S+)\s+(\S+)\s+(\S+)\s+(\S+)\s?(.*)$/.exec(
			trimmed,
		);
		if (!match) {
			continue;
		}
		const [, pidRaw, ppidRaw, comm, etime, cpuRaw, memRaw, rssRaw, vszRaw, args] = match;
		const pid = Number.parseInt(pidRaw ?? "", 10);
		const ppid = Number.parseInt(ppidRaw ?? "", 10);
		if (!Number.isInteger(pid) || !Number.isInteger(ppid)) {
			continue;
		}
		rows.push({
			args: (args ?? "").trim() || (comm ?? ""),
			comm: comm ?? "",
			cpu: Number.parseFloat(cpuRaw ?? "") || 0,
			etime: etime ?? "",
			mem: Number.parseFloat(memRaw ?? "") || 0,
			pid,
			ppid,
			rssBytes: (Number.parseInt(rssRaw ?? "", 10) || 0) * 1024,
			vszBytes: (Number.parseInt(vszRaw ?? "", 10) || 0) * 1024,
		});
	}
	return rows;
}

async function readPidFile(): Promise<{ pid: number | null; pidFile: string; pidRaw: string }> {
	const fs = await import("node:fs/promises");
	const path = await import("node:path");
	const { fileURLToPath } = await import("node:url");
	const here = path.dirname(fileURLToPath(import.meta.url));
	const candidates = [
		path.resolve(process.cwd(), "server.pid"),
		path.resolve(process.cwd(), "apps/console/server.pid"),
		path.resolve(here, "../../server.pid"),
	];
	for (const candidate of candidates) {
		try {
			const text = await fs.readFile(candidate, "utf8");
			const raw = text.trim();
			const pid = Number.parseInt(raw, 10);
			return {
				pid: Number.isInteger(pid) && pid > 0 ? pid : null,
				pidFile: candidate.endsWith("apps/console/server.pid")
					? "apps/console/server.pid"
					: "server.pid",
				pidRaw: raw,
			};
		} catch {
			continue;
		}
	}
	return { pid: null, pidFile: "server.pid", pidRaw: "" };
}

async function readProcStats(pid: number): Promise<{ read: number; swap: number; write: number }> {
	const { readFile } = await import("node:fs/promises");
	const stats = { read: 0, swap: 0, write: 0 };
	try {
		const content = await readFile(`/proc/${pid}/io`, "utf8");
		for (const line of content.split("\n")) {
			if (line.startsWith("read_bytes:")) {
				stats.read = Number.parseInt(line.split(":")[1]?.trim() ?? "", 10) || 0;
			}
			if (line.startsWith("write_bytes:")) {
				stats.write = Number.parseInt(line.split(":")[1]?.trim() ?? "", 10) || 0;
			}
		}
	} catch {
		// Process may have exited; keep zeros.
	}
	try {
		const status = await readFile(`/proc/${pid}/status`, "utf8");
		for (const line of status.split("\n")) {
			if (line.startsWith("VmSwap:")) {
				const kb = line.split(":")[1]?.trim().split(/\s+/)[0] ?? "";
				stats.swap = (Number.parseInt(kb, 10) || 0) * 1024;
			}
		}
	} catch {
		// Process may have exited; keep zero.
	}
	return stats;
}

function parseSs(output: string): {
	connections: (Omit<WebServerConnection, "comm" | "pid"> & { pids: number[] })[];
	ports: (Omit<WebServerPort, "comm" | "pid"> & { pids: number[] })[];
} {
	const ports: (Omit<WebServerPort, "comm" | "pid"> & { pids: number[] })[] = [];
	const connections: (Omit<WebServerConnection, "comm" | "pid"> & { pids: number[] })[] = [];
	for (const line of output.split("\n")) {
		const trimmed = line.trim();
		if (!trimmed || /^netid\b/i.test(trimmed)) {
			continue;
		}
		const parts = trimmed.split(/\s+/);
		if (parts.length < 6) {
			continue;
		}
		const netid = parts[0] ?? "";
		const state = parts[1] ?? "";
		const local = parts[4] ?? "";
		const peer = parts[5] ?? "";
		if (!netid || !state || !local || !peer) {
			continue;
		}
		const pids: number[] = [];
		const pidPattern = /pid=(\d+)/g;
		let pidMatch: RegExpExecArray | null;
		while ((pidMatch = pidPattern.exec(trimmed)) !== null) {
			const parsed = Number.parseInt(pidMatch[1] ?? "", 10);
			if (Number.isInteger(parsed)) {
				pids.push(parsed);
			}
		}
		if (pids.length === 0) {
			continue;
		}
		const proto = netid.replace("6", "");
		if (state === "LISTEN") {
			ports.push({ local, pids, proto });
		} else {
			connections.push({ local, peer, pids, proto, state });
		}
	}
	return { connections, ports };
}

async function readInterfaces(): Promise<{ name: string; rxBytes: number; txBytes: number }[]> {
	try {
		const { readFile } = await import("node:fs/promises");
		const content = await readFile("/proc/net/dev", "utf8");
		const out: { name: string; rxBytes: number; txBytes: number }[] = [];
		for (const line of content.split("\n")) {
			const colon = line.indexOf(":");
			if (colon === -1) {
				continue;
			}
			const name = line.slice(0, colon).trim();
			if (!name || name === "Inter" || name.startsWith("face")) {
				continue;
			}
			const nums = line
				.slice(colon + 1)
				.trim()
				.split(/\s+/)
				.map((n) => Number.parseInt(n, 10) || 0);
			if (nums.length < 9) {
				continue;
			}
			out.push({ name, rxBytes: nums[0] ?? 0, txBytes: nums[8] ?? 0 });
		}
		return out;
	} catch {
		return [];
	}
}

const fetchWebServerStats = createServerFn({ method: "GET" }).handler(
	async (): Promise<WebServerStats> => {
		const warnings: string[] = [];
		const generatedAt = new Date().toISOString();
		const { pid, pidFile, pidRaw } = await readPidFile();
		const empty = (error: string): WebServerStats => ({
			alive: false,
			connections: [],
			error,
			generatedAt,
			group: {
				connections: 0,
				cpu: 0,
				diskRead: 0,
				diskWrite: 0,
				mem: 0,
				pids: 0,
				ports: 0,
				rssBytes: 0,
				swapBytes: 0,
				vszBytes: 0,
			},
			interfaces: [],
			pid,
			pidFile,
			pidRaw,
			ports: [],
			tree: [],
			warnings,
		});
		if (pid === null) {
			return empty(pidRaw ? `Invalid PID in ${pidFile}: “${pidRaw}”` : `${pidFile} not found`);
		}

		let psOut = await run("ps", [
			"-eo",
			"pid,ppid,comm,etime,pcpu,pmem,rss,vsz,args",
			"--no-headers",
		]);
		if (!psOut.trim()) {
			psOut = await run("ps", ["-eo", "pid,ppid,comm,etime,pcpu,pmem,rss,vsz,args"]);
			if (!psOut.trim()) {
				warnings.push("ps produced no output");
				return empty("Could not list processes");
			}
		}
		const rows = parsePs(psOut);
		const byPid = new Map(rows.map((row) => [row.pid, row]));
		if (!byPid.has(pid)) {
			return empty(`PID ${pid} from ${pidFile} is not running`);
		}

		const childrenOf = new Map<number, ProcRow[]>();
		for (const row of rows) {
			const list = childrenOf.get(row.ppid) ?? [];
			list.push(row);
			childrenOf.set(row.ppid, list);
		}
		const inTree = new Set<number>();
		const queue = [pid];
		while (queue.length > 0) {
			const current = queue.pop();
			if (current === undefined || inTree.has(current)) {
				continue;
			}
			inTree.add(current);
			for (const child of childrenOf.get(current) ?? []) {
				queue.push(child.pid);
			}
		}

		const [ssOut, interfaces, statEntries] = await Promise.all([
			run("ss", ["-tunap"]),
			readInterfaces(),
			Promise.all([...inTree].map(async (p) => [p, await readProcStats(p)] as const)),
		]);
		if (!ssOut.trim()) {
			warnings.push("ss produced no output; ports/connections unavailable");
		}
		if (interfaces.length === 0) {
			warnings.push("host network counters unavailable");
		}
		const procStats = new Map(statEntries.map(([p, entry]) => [p, entry]));
		const { connections: ssConns, ports: ssPorts } = parseSs(ssOut);

		const ports: WebServerPort[] = [];
		for (const port of ssPorts) {
			for (const p of port.pids) {
				if (inTree.has(p)) {
					ports.push({
						comm: byPid.get(p)?.comm ?? "",
						local: port.local,
						pid: p,
						proto: port.proto,
					});
				}
			}
		}
		const connections: WebServerConnection[] = [];
		for (const conn of ssConns) {
			for (const p of conn.pids) {
				if (inTree.has(p)) {
					connections.push({
						comm: byPid.get(p)?.comm ?? "",
						local: conn.local,
						peer: conn.peer,
						pid: p,
						proto: conn.proto,
						state: conn.state,
					});
				}
			}
		}
		const orderedPorts = ports.toSorted((a, b) => a.local.localeCompare(b.local));
		const orderedConnections = connections.toSorted(
			(a, b) => a.pid - b.pid || a.peer.localeCompare(b.peer),
		);
		const portCount = new Map<number, number>();
		const connCount = new Map<number, number>();
		for (const port of ports) {
			portCount.set(port.pid, (portCount.get(port.pid) ?? 0) + 1);
		}
		for (const conn of connections) {
			connCount.set(conn.pid, (connCount.get(conn.pid) ?? 0) + 1);
		}

		const build = (row: ProcRow, depth: number, visiting: Set<number>): WebServerNode => {
			visiting.add(row.pid);
			const kids = (childrenOf.get(row.pid) ?? [])
				.filter((kid) => inTree.has(kid.pid) && !visiting.has(kid.pid))
				.toSorted((a, b) => a.pid - b.pid);
			const children = kids.map((kid) => build(kid, depth + 1, new Set(visiting)));
			const entry = procStats.get(row.pid) ?? { read: 0, swap: 0, write: 0 };
			const subtree: WebServerSubtree = {
				connections: connCount.get(row.pid) ?? 0,
				cpu: row.cpu,
				diskRead: entry.read,
				diskWrite: entry.write,
				mem: row.mem,
				pids: 1,
				ports: portCount.get(row.pid) ?? 0,
				rssBytes: row.rssBytes,
				swapBytes: entry.swap,
			};
			for (const child of children) {
				subtree.connections += child.subtree.connections;
				subtree.cpu += child.subtree.cpu;
				subtree.diskRead += child.subtree.diskRead;
				subtree.diskWrite += child.subtree.diskWrite;
				subtree.mem += child.subtree.mem;
				subtree.pids += child.subtree.pids;
				subtree.ports += child.subtree.ports;
				subtree.rssBytes += child.subtree.rssBytes;
				subtree.swapBytes += child.subtree.swapBytes;
			}
			return {
				args: row.args,
				children,
				comm: row.comm,
				connectionCount: connCount.get(row.pid) ?? 0,
				cpu: row.cpu,
				depth,
				diskRead: entry.read,
				diskWrite: entry.write,
				etime: row.etime,
				mem: row.mem,
				pid: row.pid,
				portCount: portCount.get(row.pid) ?? 0,
				ppid: row.ppid,
				rssBytes: row.rssBytes,
				subtree,
				swapBytes: entry.swap,
				vszBytes: row.vszBytes,
			};
		};
		const root = byPid.get(pid);
		if (!root) {
			return empty(`PID ${pid} from ${pidFile} is not running`);
		}
		const tree = [build(root, 0, new Set())];
		const group = {
			connections: orderedConnections.length,
			cpu: tree[0]?.subtree.cpu ?? 0,
			diskRead: tree[0]?.subtree.diskRead ?? 0,
			diskWrite: tree[0]?.subtree.diskWrite ?? 0,
			mem: tree[0]?.subtree.mem ?? 0,
			pids: tree[0]?.subtree.pids ?? 0,
			ports: orderedPorts.length,
			rssBytes: tree[0]?.subtree.rssBytes ?? 0,
			swapBytes: tree[0]?.subtree.swapBytes ?? 0,
			vszBytes: [...inTree].reduce((sum, p) => sum + (byPid.get(p)?.vszBytes ?? 0), 0),
		};
		return {
			alive: true,
			connections: orderedConnections,
			generatedAt,
			group,
			interfaces,
			pid,
			pidFile,
			pidRaw,
			ports: orderedPorts,
			tree,
			warnings,
		};
	},
);

export const Route = createFileRoute("/web-server")({
	component: WebServerPage,
	loader: () => fetchWebServerStats(),
});

function formatBytes(bytes: number): string {
	if (bytes <= 0) {
		return "0 B";
	}
	const units = ["B", "KB", "MB", "GB", "TB"];
	const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
	return `${(bytes / 1024 ** i).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

function formatNum(n: number): string {
	return n.toFixed(1);
}

function connectionStateClass(state: string): string {
	if (state === "ESTAB" || state === "ESTABLISHED") {
		return "text-success";
	}
	if (state === "LISTEN") {
		return "text-info";
	}
	if (state.startsWith("SYN") || state === "CLOSING" || state === "LAST-ACK") {
		return "text-warning";
	}
	return "text-muted-foreground";
}

function Hint({ id, text }: { id: string; text: string }) {
	return (
		<span className="group relative ml-auto inline-flex">
			<button
				aria-describedby={id}
				className="inline-flex size-5 cursor-help items-center justify-center rounded-full border font-sans text-2xs text-muted-foreground"
				type="button"
			>
				?
			</button>
			<span
				className="pointer-events-none absolute top-full right-0 z-10 mt-2 hidden w-64 rounded-card border bg-popover p-3 font-sans text-sm font-normal text-muted-foreground normal-case group-focus-within:block group-hover:block"
				id={id}
				role="tooltip"
			>
				{text}
			</span>
		</span>
	);
}

function flatten(nodes: WebServerNode[]): WebServerNode[] {
	return nodes.flatMap((node) => [node, ...flatten(node.children)]);
}

function WebServerPage() {
	const data = Route.useLoaderData();
	const router = useRouter();
	const refresh = useCallback(() => {
		void router.invalidate();
	}, [router]);
	useEffect(() => {
		const id = setInterval(refresh, 5000);
		return () => clearInterval(id);
	}, [refresh]);
	const rows = flatten(data.tree);
	const updatedAt = new Date(data.generatedAt).toLocaleString(undefined, {
		dateStyle: "medium",
		timeStyle: "medium",
	});

	return (
		<div>
			<div className="flex flex-wrap items-center gap-3">
				<div>
					<h1 className="text-display-sm font-semibold tracking-tight">Web Server</h1>
				</div>
				<div className="ml-auto flex flex-col items-end gap-1">
					<button
						type="button"
						onClick={refresh}
						className="rounded-control border px-3 py-1.5 text-sm hover:bg-container"
					>
						Refresh
					</button>
					<p className="font-mono text-2xs text-muted-foreground">Updated {updatedAt}</p>
					<p className="font-mono text-2xs text-muted-foreground">Refreshes every 5s</p>
				</div>
			</div>

			{data.error && (
				<section className="mt-4 rounded-card border border-danger bg-card p-5">
					<h2 className="font-semibold text-danger">Unavailable</h2>
					<p className="mt-1 text-sm text-muted-foreground">{data.error}</p>
				</section>
			)}
			{data.warnings.map((warning) => (
				<p key={warning} className="mt-2 text-sm text-warning">
					{warning}
				</p>
			))}

			{data.alive && (
				<>
					<div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
						{[
							{
								hint: "hint-uptime",
								label: "Uptime",
								note: "Elapsed time since the root server process started.",
								value: data.tree[0]?.etime ?? "—",
							},
							{
								hint: "hint-processes",
								label: "Processes",
								note: "Live processes in this tree: the server.pid process plus its descendants.",
								value: String(data.group.pids),
							},
							{
								hint: "hint-cpu",
								label: "CPU (group)",
								note: "Summed CPU % across the tree; can exceed 100% on multi-core machines.",
								value: `${formatNum(data.group.cpu)}%`,
							},
							{
								hint: "hint-ram",
								label: "RAM RSS (group)",
								note: "Summed resident memory; pages shared between processes may be counted more than once.",
								value: formatBytes(data.group.rssBytes),
							},
							{
								hint: "hint-disk-read",
								label: "Disk read (group)",
								note: "Cumulative bytes read since process start, from /proc/PID/io.",
								value: formatBytes(data.group.diskRead),
							},
							{
								hint: "hint-disk-write",
								label: "Disk write (group)",
								note: "Cumulative bytes written since process start, from /proc/PID/io.",
								value: formatBytes(data.group.diskWrite),
							},
						].map((card) => (
							<section key={card.label} className="rounded-card border bg-card p-5">
								<p className="flex items-center gap-2 eyebrow">
									{card.label}
									<Hint id={card.hint} text={card.note} />
								</p>
								<p className="mt-2 font-mono text-lg">{card.value}</p>
							</section>
						))}
					</div>

					<section className="mt-4 rounded-card border bg-card p-5">
						<h2 className="flex items-center gap-2 font-semibold">
							Process tree (individual + subtree Σ)
							<Hint
								id="hint-tree"
								text="One row per process, indented by depth. Plain values are the process's own; Σ rolls up the whole subtree below it."
							/>
						</h2>
						<div className="mt-3 overflow-x-auto">
							<table className="w-full min-w-[880px] text-left text-sm">
								<thead>
									<tr className="text-2xs tracking-wider text-muted-foreground uppercase">
										<th className="pr-4 pb-2 font-semibold">Process</th>
										<th className="pr-4 pb-2 font-semibold">PID</th>
										<th className="pr-4 pb-2 font-semibold">CPU</th>
										<th className="pr-4 pb-2 font-semibold">MEM</th>
										<th className="pr-4 pb-2 font-semibold">RSS</th>
										<th className="pr-4 pb-2 font-semibold">Swap</th>
										<th className="pr-4 pb-2 font-semibold">Disk R / W</th>
										<th className="pr-4 pb-2 font-semibold">Ports</th>
										<th className="pb-2 font-semibold">Conns</th>
									</tr>
								</thead>
								<tbody>
									{rows.map((node) => (
										<tr key={node.pid} className="border-t">
											{/* oxlint-disable-next-line react-perf/jsx-no-new-object-as-prop -- depth indent is dynamic per row. */}
											<td className="py-2 pr-4" style={{ paddingLeft: node.depth * 20 }}>
												<span className="font-mono text-2xs text-foreground-secondary">
													{"└ ".repeat(node.depth > 0 ? 1 : 0)}
													{node.comm}
												</span>
												<span
													className="block max-w-64 truncate font-mono text-2xs text-muted-foreground"
													title={node.args}
												>
													{node.args}
												</span>
											</td>
											<td className="py-2 pr-4 font-mono text-2xs">{node.pid}</td>
											<td className="py-2 pr-4 font-mono text-2xs">
												{formatNum(node.cpu)}%
												{node.children.length > 0 && (
													<span className="block text-muted-foreground">
														Σ {formatNum(node.subtree.cpu)}%
													</span>
												)}
											</td>
											<td className="py-2 pr-4 font-mono text-2xs">
												{formatNum(node.mem)}%
												{node.children.length > 0 && (
													<span className="block text-muted-foreground">
														Σ {formatNum(node.subtree.mem)}%
													</span>
												)}
											</td>
											<td className="py-2 pr-4 font-mono text-2xs">
												{formatBytes(node.rssBytes)}
												{node.children.length > 0 && (
													<span className="block text-muted-foreground">
														Σ {formatBytes(node.subtree.rssBytes)}
													</span>
												)}
											</td>
											<td className="py-2 pr-4 font-mono text-2xs">
												{formatBytes(node.swapBytes)}
												{node.children.length > 0 && (
													<span className="block text-muted-foreground">
														Σ {formatBytes(node.subtree.swapBytes)}
													</span>
												)}
											</td>
											<td className="py-2 pr-4 font-mono text-2xs">
												{formatBytes(node.diskRead)} / {formatBytes(node.diskWrite)}
												{node.children.length > 0 && (
													<span className="block text-muted-foreground">
														Σ {formatBytes(node.subtree.diskRead)} /{" "}
														{formatBytes(node.subtree.diskWrite)}
													</span>
												)}
											</td>
											<td className="py-2 pr-4 font-mono text-2xs">{node.portCount}</td>
											<td className="py-2 font-mono text-2xs">{node.connectionCount}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</section>

					<div className="mt-4 grid gap-4 lg:grid-cols-2">
						<section className="rounded-card border bg-card p-5">
							<h2 className="flex items-center gap-2 font-semibold">
								Open ports ({data.ports.length})
								<Hint
									id="hint-ports"
									text="Listening sockets owned by processes in this tree (via ss); a socket shared by several tree processes is listed once per process."
								/>
							</h2>
							{data.ports.length === 0 ? (
								<p className="mt-2 text-sm text-muted-foreground">
									No listening sockets for this tree.
								</p>
							) : (
								<table className="mt-3 w-full text-left text-sm">
									<thead>
										<tr className="text-2xs tracking-wider text-muted-foreground uppercase">
											<th className="pr-4 pb-2 font-semibold">Proto</th>
											<th className="pr-4 pb-2 font-semibold">Local</th>
											<th className="pb-2 font-semibold">PID</th>
										</tr>
									</thead>
									<tbody>
										{data.ports.map((port) => (
											<tr key={`${port.proto}-${port.local}-${port.pid}`} className="border-t">
												<td className="py-2 pr-4 font-mono text-2xs">{port.proto}</td>
												<td className="py-2 pr-4 font-mono text-2xs">{port.local}</td>
												<td className="py-2 font-mono text-2xs">
													{port.pid} ({port.comm})
												</td>
											</tr>
										))}
									</tbody>
								</table>
							)}
						</section>

						<section className="rounded-card border bg-card p-5">
							<h2 className="flex items-center gap-2 font-semibold">
								Host network (shared namespace totals)
								<Hint
									id="hint-host-network"
									text="Per-process byte counters aren't exposed by the kernel, so throughput is shown per host interface; per-process network is the ports/connections above."
								/>
							</h2>
							<table className="mt-3 w-full text-left text-sm">
								<thead>
									<tr className="text-2xs tracking-wider text-muted-foreground uppercase">
										<th className="pr-4 pb-2 font-semibold">Interface</th>
										<th className="pr-4 pb-2 font-semibold">RX</th>
										<th className="pb-2 font-semibold">TX</th>
									</tr>
								</thead>
								<tbody>
									{data.interfaces.map((iface) => (
										<tr key={iface.name} className="border-t">
											<td className="py-2 pr-4 font-mono text-2xs">{iface.name}</td>
											<td className="py-2 pr-4 font-mono text-2xs">{formatBytes(iface.rxBytes)}</td>
											<td className="py-2 font-mono text-2xs">{formatBytes(iface.txBytes)}</td>
										</tr>
									))}
								</tbody>
							</table>
						</section>
					</div>

					<section className="mt-4 rounded-card border bg-card p-5">
						<h2 className="flex items-center gap-2 font-semibold">
							Connections ({data.connections.length})
							<Hint
								id="hint-connections"
								text="State colors — green established, blue listening, amber handshake/closing, gray everything else."
							/>
						</h2>
						{data.connections.length === 0 ? (
							<p className="mt-2 text-sm text-muted-foreground">No connections for this tree.</p>
						) : (
							<div className="mt-3 max-h-96 overflow-auto">
								<table className="w-full text-left text-sm">
									<thead className="sticky top-0 bg-card">
										<tr className="text-2xs tracking-wider text-muted-foreground uppercase">
											<th className="pr-4 pb-2 font-semibold">State</th>
											<th className="pr-4 pb-2 font-semibold">Local</th>
											<th className="pr-4 pb-2 font-semibold">Peer</th>
											<th className="pb-2 font-semibold">PID</th>
										</tr>
									</thead>
									<tbody>
										{data.connections.map((conn) => (
											<tr
												key={`${conn.proto}-${conn.state}-${conn.local}-${conn.peer}-${conn.pid}`}
												className="border-t"
											>
												<td
													className={`py-2 pr-4 font-mono text-2xs ${connectionStateClass(conn.state)}`}
												>
													{conn.state}
												</td>
												<td className="py-2 pr-4 font-mono text-2xs">{conn.local}</td>
												<td className="py-2 pr-4 font-mono text-2xs">{conn.peer}</td>
												<td className="py-2 font-mono text-2xs">
													{conn.pid} ({conn.comm})
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						)}
					</section>
				</>
			)}
		</div>
	);
}
