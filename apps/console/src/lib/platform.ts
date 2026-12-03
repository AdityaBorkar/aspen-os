import type { Console } from "@aspen-os/console";
import type { TenantPlatformInstance } from "@aspen-os/platform/server";

export type ConsolePlatform = TenantPlatformInstance<[Console]>;

const cache = globalThis as unknown as Record<
	string,
	ConsolePlatform | Promise<ConsolePlatform> | undefined
>;
const PLATFORM_KEY = "aspenConsolePlatform";
const READY_KEY = "aspenConsolePlatformReady";

function buildConsoleConfig() {
	const host = process.env.DB_HOST ?? "localhost";
	const port = Number(process.env.DB_PORT ?? "5410");
	const user = process.env.DB_USER ?? "root";
	const password = process.env.DB_PASSWORD ?? "root";
	const controlDbName = process.env.DB_NAME ?? "control_plane";
	const ssl = (process.env.DB_SSL ?? "false").toLowerCase() === "true";

	return {
		auth: {
			baseURL: process.env.AUTH_BASE_URL ?? "http://localhost:3000",
			secret: process.env.AUTH_SECRET ?? "console-dev-secret-please-change-0123456789",
		},
		db: {
			connection: { host, password, port, ssl, user },
			controlDbName,
			tenantDbPrefix: process.env.TENANT_DB_PREFIX ?? "tenant",
		},
		kvStore: {},
		logs: { serviceName: "console" },
		pubsub: {},
		rpc: {},
		storage: {
			bucket: process.env.STORAGE_BUCKET ?? "console-local",
			provider: {
				credentials: {
					accessKeyId: process.env.STORAGE_ACCESS_KEY ?? "minio",
					secretAccessKey: process.env.STORAGE_SECRET_KEY ?? "minio12345",
				},
				endpoint: process.env.STORAGE_ENDPOINT ?? "http://localhost:9000",
				forcePathStyle: true,
				region: process.env.STORAGE_REGION ?? "us-east-1",
				type: "s3" as const,
			},
			tenantBucketPrefix:
				process.env.STORAGE_TENANT_BUCKET_PREFIX ?? process.env.STORAGE_BUCKET ?? "console-local",
		},
	};
}

export function getConsolePlatform(): Promise<ConsolePlatform> {
	const cached = cache[PLATFORM_KEY] as ConsolePlatform | undefined;
	if (cached) {
		return Promise.resolve(cached);
	}
	const pending = cache[READY_KEY] as Promise<ConsolePlatform> | undefined;
	if (pending) {
		return pending;
	}
	// Runtime-only imports: `@vite-ignore` keeps the platform (and its native
	// DB drivers) out of the Vite/Nitro bundles. They resolve from
	// node_modules when the server function runs on node.
	const ready = (async () => {
		const [{ TenantPlatform }, { Console: ConsoleModule }] = await Promise.all([
			import(/* @vite-ignore */ "@aspen-os/platform/server"),
			import(/* @vite-ignore */ "@aspen-os/console"),
		]);
		const consoleDef = ConsoleModule.create(undefined);
		const platform = TenantPlatform.create(buildConsoleConfig(), [consoleDef]);
		await platform.$prepareInfra();
		const typed = platform as unknown as ConsolePlatform;
		cache[PLATFORM_KEY] = typed;
		return typed;
	})();
	cache[READY_KEY] = ready;
	return ready;
}
