import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { RefreshCwIcon } from "lucide-react";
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
import type { InfraKind } from "../lib/format";
import { formatBytes, formatInfraKind, formatTimestamp } from "../lib/format";
import { getConsolePlatform } from "../lib/platform";

export interface StorageBucketRow {
	bucket: string;
	error?: string;
	exists: boolean;
	kind: InfraKind;
	objectCount: number | null;
	tenantId: string | null;
	tenantName: string | null;
	tenantSlug: string | null;
	totalBytes: number | null;
}

export interface StorageStats {
	buckets: StorageBucketRow[];
	controlBucket: string;
	endpoint: string;
	error?: string;
	generatedAt: string;
	tenantBucketPrefix: string;
}

function readStorageEnv() {
	const controlBucket = process.env.STORAGE_BUCKET ?? "console-local";
	return {
		controlBucket,
		endpoint: process.env.STORAGE_ENDPOINT ?? "http://localhost:9000",
		tenantBucketPrefix:
			process.env.STORAGE_TENANT_BUCKET_PREFIX ?? process.env.STORAGE_BUCKET ?? "console-local",
	};
}

const fetchStorage = createServerFn({ method: "GET" }).handler(async (): Promise<StorageStats> => {
	const generatedAt = new Date().toISOString();
	const env = readStorageEnv();
	try {
		const platform = await getConsolePlatform();
		const buckets = (await platform.run("$global", () =>
			platform.console.storage.list.run({ filters: { limit: 200, offset: 0 } }),
		)) as StorageBucketRow[];
		return { ...env, buckets, generatedAt };
	} catch (error) {
		return {
			...env,
			buckets: [],
			error: error instanceof Error ? error.message : String(error),
			generatedAt,
		};
	}
});

const provisionBucketFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => data as { tenantId: string })
	.handler(async ({ data }): Promise<{ bucket: string; tenantId: string }> => {
		const tenantId = data.tenantId?.trim() ?? "";
		if (!tenantId) {
			throw new Error("tenantId is required");
		}
		const platform = await getConsolePlatform();
		return platform.run("$global", () =>
			platform.console.storage.provision.run({ id: tenantId }),
		) as Promise<{ bucket: string; tenantId: string }>;
	});

export const Route = createFileRoute("/storage")({
	component: StoragePage,
	head: () => ({ meta: [{ title: "Storage · Aspen OS Console" }] }),
	loader: () => fetchStorage(),
});

function StoragePage() {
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
	const totalBytes = data.buckets.reduce((sum, row) => sum + (row.totalBytes ?? 0), 0);
	const totalObjects = data.buckets.reduce((sum, row) => sum + (row.objectCount ?? 0), 0);
	const missing = data.buckets.filter((row) => !row.exists).length;

	const provisionBucket = useCallback(
		async (tenantId: string) => {
			setPending(tenantId);
			setActionError(null);
			try {
				await provisionBucketFn({ data: { tenantId } });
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
				title="Storage"
				description={`S3 buckets on ${data.endpoint} (control “${data.controlBucket}”, tenants “${data.tenantBucketPrefix}-*”). One bucket per tenant, like tenant databases.`}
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

			{!data.error && (
				<>
					<div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
						<StatCard label="Buckets" value={String(data.buckets.length)} />
						<StatCard label="Objects" value={String(totalObjects)} />
						<StatCard label="Total size" value={formatBytes(totalBytes)} />
						<StatCard label="Missing" value={String(missing)} />
					</div>

					<Card className="gap-3">
						<div className="flex items-center justify-between">
							<CardTitle>Tenant buckets</CardTitle>
							<Badge variant="secondary">{data.buckets.length}</Badge>
						</div>
						{data.buckets.length === 0 ? (
							<EmptyState message="No buckets found." />
						) : (
							<Table aria-label="Tenant buckets">
								<TableHeader>
									<TableRow>
										<TableHead>Bucket</TableHead>
										<TableHead className="max-2xl:hidden">Kind</TableHead>
										<TableHead className="max-2xl:hidden">Tenant</TableHead>
										<TableHead className="text-right max-2xl:hidden">Objects</TableHead>
										<TableHead className="text-right max-sm:hidden">Size</TableHead>
										<TableHead>Status</TableHead>
										<TableHead className="text-right">Actions</TableHead>
									</TableRow>
								</TableHeader>
								<TableBody>
									{data.buckets.map((row) => (
										<TableRow key={row.bucket}>
											<TableCell className="font-mono text-xs">
												<span className="block max-w-[160px] truncate">{row.bucket}</span>
											</TableCell>
											<TableCell className="max-2xl:hidden">
												<Badge variant="outline">{formatInfraKind(row.kind)}</Badge>
											</TableCell>
											<TableCell className="font-mono text-xs max-2xl:hidden">
												{row.tenantSlug ?? row.tenantId ?? "—"}
											</TableCell>
											<TableCell className="text-right font-mono numeric text-xs max-2xl:hidden">
												{row.objectCount ?? "—"}
											</TableCell>
											<TableCell className="text-right font-mono numeric text-xs max-sm:hidden">
												{formatBytes(row.totalBytes)}
											</TableCell>
											<TableCell>
												{row.error ? (
													<Badge variant="destructive" title={row.error}>
														error
													</Badge>
												) : row.exists ? (
													<Badge variant="success">● ready</Badge>
												) : (
													<Badge variant="warning">missing</Badge>
												)}
											</TableCell>
											<TableCell className="text-right">
												{row.kind === "tenant" && row.tenantId && !row.exists ? (
													<Button
														variant="outline"
														size="xs"
														disabled={pending === row.tenantId}
														onClick={() => void provisionBucket(row.tenantId as string)}
													>
														{pending === row.tenantId ? "Provisioning…" : "Provision bucket"}
													</Button>
												) : (
													<span className="text-muted-foreground">—</span>
												)}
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
