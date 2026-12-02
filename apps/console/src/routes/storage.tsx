import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useState } from "react";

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
	const refresh = useCallback(() => {
		void router.invalidate();
	}, [router]);
	useEffect(() => {
		const id = setInterval(refresh, 5000);
		return () => clearInterval(id);
	}, [refresh]);
	const updatedAt = new Date(data.generatedAt).toLocaleString(undefined, {
		dateStyle: "medium",
		timeStyle: "medium",
	});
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
		<div>
			<div className="flex flex-wrap items-center gap-3">
				<div>
					<h1 className="text-display-sm font-semibold tracking-tight">Storage</h1>
					<p className="mt-1 max-w-prose text-sm text-muted-foreground">
						S3 buckets on {data.endpoint} (control “{data.controlBucket}”, tenants “
						{data.tenantBucketPrefix}-*”). One bucket per tenant, like tenant databases.
					</p>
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
			{actionError && (
				<p className="mt-4 rounded-control border border-danger px-3 py-2 text-sm text-danger">
					{actionError}
				</p>
			)}

			{!data.error && (
				<>
					<div className="mt-6 grid gap-4 sm:grid-cols-4">
						{[
							{ label: "Buckets", value: String(data.buckets.length) },
							{ label: "Objects", value: String(totalObjects) },
							{ label: "Total size", value: formatBytes(totalBytes) },
							{ label: "Missing", value: String(missing) },
						].map((card) => (
							<section key={card.label} className="rounded-card border bg-card p-5">
								<p className="eyebrow">{card.label}</p>
								<p className="mt-2 font-mono text-lg">{card.value}</p>
							</section>
						))}
					</div>

					<section className="mt-4 rounded-card border bg-card p-5">
						<h2 className="font-semibold">Tenant buckets ({data.buckets.length})</h2>
						{data.buckets.length === 0 ? (
							<p className="mt-2 text-sm text-muted-foreground">No buckets found.</p>
						) : (
							<div className="mt-3 overflow-x-auto">
								<table className="w-full min-w-[960px] text-left text-sm">
									<thead>
										<tr className="text-2xs tracking-wider text-muted-foreground uppercase">
											<th className="pr-4 pb-2 font-semibold">Bucket</th>
											<th className="pr-4 pb-2 font-semibold">Kind</th>
											<th className="pr-4 pb-2 font-semibold">Tenant</th>
											<th className="pr-4 pb-2 font-semibold">Objects</th>
											<th className="pr-4 pb-2 font-semibold">Size</th>
											<th className="pr-4 pb-2 font-semibold">Status</th>
											<th className="pb-2 font-semibold">Actions</th>
										</tr>
									</thead>
									<tbody>
										{data.buckets.map((bucket) => (
											<tr key={bucket.bucket} className="border-t">
												<td className="py-2 pr-4 font-mono text-2xs">{bucket.bucket}</td>
												<td className="py-2 pr-4">
													<span className="rounded-pill bg-muted px-2 py-0.5 font-mono text-2xs text-muted-foreground">
														{kindLabel(bucket.kind)}
													</span>
												</td>
												<td className="py-2 pr-4 font-mono text-2xs">
													{bucket.tenantSlug ?? bucket.tenantId ?? "—"}
												</td>
												<td className="py-2 pr-4 font-mono text-2xs">
													{bucket.objectCount ?? "—"}
												</td>
												<td className="py-2 pr-4 font-mono text-2xs">
													{formatBytes(bucket.totalBytes)}
												</td>
												<td className="py-2 pr-4 font-mono text-2xs">
													{bucket.error ? (
														<span className="text-danger" title={bucket.error}>
															error
														</span>
													) : bucket.exists ? (
														<span className="text-success">● ready</span>
													) : (
														<span className="text-warning">missing</span>
													)}
												</td>
												<td className="py-2">
													{bucket.kind === "tenant" && bucket.tenantId && !bucket.exists ? (
														<button
															type="button"
															disabled={pending === bucket.tenantId}
															onClick={() => void provision(bucket.tenantId as string)}
															className="rounded-control border px-2 py-1 text-2xs hover:bg-container disabled:opacity-50"
														>
															{pending === bucket.tenantId ? "Creating…" : "Ensure bucket"}
														</button>
													) : (
														<span className="text-muted-foreground">—</span>
													)}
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
