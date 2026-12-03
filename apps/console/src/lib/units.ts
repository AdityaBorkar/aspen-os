export type UnitPhase = "live" | "preview";

export interface UnitInfo {
	description: string;
	name: string;
	phase: UnitPhase;
	reads: string[];
	title: string;
	writes: string[];
}

export const UNIT_ORDER: string[] = [
	"audit",
	"auth",
	"comms",
	"db",
	"kvStore",
	"logs",
	"pubsub",
	"rpc",
	"storage",
];

export const UNITS: Record<string, UnitInfo> = {
	audit: {
		description: "Append-only record of every mutation, queryable by action and entity.",
		name: "audit",
		phase: "preview",
		reads: ["audit.query(filter)", "audit.count(filter)", "audit.reconstructState()"],
		title: "Audit",
		writes: ["audit.write(entry)"],
	},
	auth: {
		description: "Sessions, roles, and access checks for console users.",
		name: "auth",
		phase: "preview",
		reads: ["auth.getUser()", "auth.listRoles()", "auth.validateSession()"],
		title: "Auth",
		writes: ["auth.signIn()", "auth.signOut()"],
	},
	comms: {
		description: "Notifications and inbox delivery via registered templates.",
		name: "comms",
		phase: "preview",
		reads: ["comms.getRegisteredTemplates()", "inbox listing", "message-sweeper outbox status"],
		title: "Comms",
		writes: ["comms.queue()"],
	},
	db: {
		description: "Tenant-isolated Postgres access, schemas, and tenant list.",
		name: "db",
		phase: "preview",
		reads: ["db.getTenantDb()", "db.getSchemas()", "db.resolver.list()"],
		title: "Database",
		writes: ["db.pushSchema()"],
	},
	kvStore: {
		description: "Fast key-value state with counters and get-or-set.",
		name: "kvStore",
		phase: "preview",
		reads: ["kvStore.get()", "kvStore.exists()"],
		title: "KV Store",
		writes: ["kvStore.set() / kvStore.del()", "kvStore.increment() / kvStore.getOrSet()"],
	},
	logs: {
		description: "Structured runtime logs with level and stats queries.",
		name: "logs",
		phase: "preview",
		reads: ["logs.query(filter)", "logs.getStats()", "filter by level / time"],
		title: "Logs",
		writes: ["logs.append()"],
	},
	pubsub: {
		description: "Topics, queues, subscriptions, and schedules at a glance.",
		name: "pubsub",
		phase: "preview",
		reads: [
			"pubsub.getQueueSize()",
			"pubsub.getSchedules()",
			"pubsub.getUnsubscribedProducedTopics()",
		],
		title: "Pub/Sub",
		writes: ["pubsub.publish() / pubsub.schedule()"],
	},
	rpc: {
		description: "Health and echo probes for service liveness.",
		name: "rpc",
		phase: "preview",
		reads: ["rpc.health.check()", "rpc.echo()", "rpc.getUnsubscribedProducedTopics()"],
		title: "RPC",
		writes: [],
	},
	storage: {
		description: "S3-compatible object storage with one bucket per tenant.",
		name: "storage",
		phase: "preview",
		reads: ["storage.list()", "storage.getBucketUsage()", "storage.bucketExists()"],
		title: "Storage",
		writes: ["storage.upload()", "storage.provisionTenantBucket()"],
	},
};

export interface UnitPreview {
	columns: string[];
	live: string;
	rows: string[][];
}

export const PREVIEWS: Record<string, UnitPreview> = {
	audit: {
		columns: ["Action", "Entity", "Actor"],
		live: "audit.query(filter)",
		rows: [
			["tenant.onboarded", "organization", "system"],
			["member.added", "organization-member", "amira"],
			["bucket.provisioned", "storage-bucket", "system"],
		],
	},
	auth: {
		columns: ["User", "Role", "Session"],
		live: "session lookup via auth unit",
		rows: [
			["amira", "admin", "active"],
			["jon", "editor", "active"],
			["bot-sweeper", "service", "expired"],
		],
	},
	comms: {
		columns: ["Template", "Channel"],
		live: "comms.getRegisteredTemplates()",
		rows: [
			["invoice-due", "inbox"],
			["welcome", "inbox"],
			["announcement", "inbox"],
		],
	},
	db: {
		columns: ["Schema", "Tenant"],
		live: "db.getSchemas() + db.resolver.list()",
		rows: [
			["acme_orders", "acme"],
			["acme_notes", "acme"],
			["globex_orders", "globex"],
		],
	},
	kvStore: {
		columns: ["Key", "Value", "TTL"],
		live: "kvStore.get() + kvStore.exists() scan",
		rows: [
			["session:amira", '{"role":"admin"}', "3600s"],
			["rate:acme", "42", "60s"],
			["flag:new-ui", "true", "—"],
		],
	},
	logs: {
		columns: ["Timestamp", "Level", "Message"],
		live: "logs.query(filter) + logs.getStats()",
		rows: [
			["09:41:02Z", "info", "pubsub delivered invoice-due"],
			["09:40:55Z", "warn", "queue depth rising on comms"],
			["09:40:12Z", "error", "signed URL expired for upload"],
		],
	},
	pubsub: {
		columns: ["Topic", "Queue size", "Schedules"],
		live: "pubsub.getQueueSize() + pubsub.getSchedules()",
		rows: [
			["invoice.due", "12", "1"],
			["invoice.paid", "3", "0"],
			["announcement.queued", "0", "2"],
		],
	},
	rpc: {
		columns: ["Procedure", "Status"],
		live: "rpc.health.check (first live candidate)",
		rows: [
			["health.check", "ok"],
			["echo", "ok"],
			["topics", "1 unsubscribed"],
		],
	},
	storage: {
		columns: ["Bucket", "Objects", "Status"],
		live: "storage.listBuckets() + storage.getBucketUsage()",
		rows: [
			["console-local", "18", "ready"],
			["console-local-acme", "42", "ready"],
			["console-local-globex", "0", "missing"],
		],
	},
};
