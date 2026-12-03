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
import { formatTimestamp } from "../lib/format";
import { getPlatform } from "../lib/platform";

export interface StorageBucketRow {
	bucket: string;
	error?: string;
	exists: boolean;
	kind: "control-plane" | "tenant" | "other";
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

function storageEnv() {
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
	const env = storageEnv();
	try {
		const platform = await getPlatform();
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
		const platform = await getPlatform();
		return platform.run("$global", () =>
			platform.console.storage.provision.run({ tenantId }),
		) as Promise<{ bucket: string; tenantId: string }>;
	});

export const Route = createFileRoute("/storage")({
	component: StoragePage,
	head: () => ({ meta: [{ title: "Storage · Aspen OS Console" }] }),
	loader: () => fetchStorage(),
});

function formatBytes(bytes: number | null): string {
	if (bytes === null || bytes <= 0) {
		return bytes === null ? "—" : "0 B";
	}
	const units = ["B", "KB", "MB", "GB", "TB"];
	const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
	return `${(bytes / 1024 ** i).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

function kindLabel(kind: StorageBucketRow["kind"]): string {
	return kind === "control-plane" ? "control plane" : kind;
}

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
	const totalBytes = data.buckets.reduce((sum, bucket) => sum + (bucket.totalBytes ?? 0), 0);
	const totalObjects = data.buckets.reduce((sum, bucket) => sum + (bucket.objectCount ?? 0), 0);
	const missing = data.buckets.filter((bucket) => !bucket.exists).length;

	const provision = useCallback(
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
									{data.buckets.map((bucket) => (
										<TableRow key={bucket.bucket}>
											<TableCell className="font-mono text-xs">
												<span className="block max-w-[160px] truncate">{bucket.bucket}</span>
											</TableCell>
											<TableCell className="max-2xl:hidden">
												<Badge variant="outline">{kindLabel(bucket.kind)}</Badge>
											</TableCell>
											<TableCell className="font-mono text-xs max-2xl:hidden">
												{bucket.tenantSlug ?? bucket.tenantId ?? "—"}
											</TableCell>
											<TableCell className="text-right font-mono numeric text-xs max-2xl:hidden">
												{bucket.objectCount ?? "—"}
											</TableCell>
											<TableCell className="text-right font-mono numeric text-xs max-sm:hidden">
												{formatBytes(bucket.totalBytes)}
											</TableCell>
											<TableCell>
												{bucket.error ? (
													<Badge variant="destructive" title={bucket.error}>
														error
													</Badge>
												) : bucket.exists ? (
													<Badge variant="success">● ready</Badge>
												) : (
													<Badge variant="warning">missing</Badge>
												)}
											</TableCell>
											<TableCell className="text-right">
												{bucket.kind === "tenant" && bucket.tenantId && !bucket.exists ? (
													<Button
														variant="outline"
														size="xs"
														disabled={pending === bucket.tenantId}
														onClick={() => void provision(bucket.tenantId as string)}
													>
														{pending === bucket.tenantId ? "Creating…" : "Ensure bucket"}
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
