export type UnitPhase = "live-next" | "static-now";

export interface UnitInfo {
	description: string;
	name: string;
	phase: UnitPhase;
	reads: string[];
	title: string;
	writes: string[];
}

export const UNIT_ORDER: string[] = [
	"db",
	"auth",
	"logs",
	"pubsub",
	"storage",
	"kvStore",
	"rpc",
	"audit",
	"comms",
];

export const UNITS: Record<string, UnitInfo> = {
	audit: {
		description: "Append-only trail of who did what, for review and compliance.",
		name: "audit",
		phase: "static-now",
		reads: ["audit.query(filter)", "audit.count(filter)", "audit.reconstructState()"],
		title: "Audit",
		writes: ["audit.write() (workflows only)"],
	},
	auth: {
		description: "Sessions, roles, and access checks for console users.",
		name: "auth",
		phase: "static-now",
		reads: ["rest.user.get()", "rest.role.list()", "rest.session.validate()"],
		title: "Auth",
		writes: ["sign-in / sign-out (gated)"],
	},
	comms: {
		description: "Notifications and inbox delivery via registered templates.",
		name: "comms",
		phase: "static-now",
		reads: ["comms.getRegisteredTemplates()", "inbox listing", "message-sweeper outbox status"],
		title: "Comms",
		writes: ["queue notification"],
	},
	db: {
		description: "Tenant-isolated Postgres access, schemas, and tenant list.",
		name: "db",
		phase: "static-now",
		reads: ["db.getTenantDb()", "db.getSchemas()", "resolver.list()"],
		title: "Database",
		writes: ["pushSchema() (prepare phase)"],
	},
	kvStore: {
		description: "Fast key-value state with counters and get-or-set.",
		name: "kvStore",
		phase: "static-now",
		reads: ["kvStore.get()", "kvStore.exists()"],
		title: "KV Store",
		writes: ["kvStore.set() / del()", "kvStore.increment() / getOrSet()"],
	},
	logs: {
		description: "Structured runtime logs with level and stats queries.",
		name: "logs",
		phase: "static-now",
		reads: ["logs.query(filter)", "logs.getStats()", "filter by level / time"],
		title: "Logs",
		writes: ["append via runtime logger"],
	},
	pubsub: {
		description: "Topics, queues, subscriptions, and schedules at a glance.",
		name: "pubsub",
		phase: "static-now",
		reads: [
			"pubsub.getQueueSize()",
			"pubsub.getSchedules()",
			"pubsub.getUnsubscribedProducedTopics()",
		],
		title: "Pub/Sub",
		writes: ["pubsub.publish() / schedule()"],
	},
	rpc: {
		description: "Health and echo probes for service liveness.",
		name: "rpc",
		phase: "live-next",
		reads: ["rpc health.check", "rpc echo", "getUnsubscribedProducedTopics()"],
		title: "RPC",
		writes: [],
	},
	storage: {
		description: "File objects with metadata and signed upload/download URLs.",
		name: "storage",
		phase: "static-now",
		reads: ["storage.list()", "storage.getMetadata()", "storage.getSignedGetUrl()"],
		title: "Storage",
		writes: ["storage.getSignedPutUrl() (upload)"],
	},
};

export interface UnitPreview {
	columns: string[];
	live: string;
	rows: string[][];
}

export const PREVIEWS: Record<string, UnitPreview> = {
	audit: {
		columns: ["Actor", "Action", "At"],
		live: "audit.query(filter)",
		rows: [
			["amira", "invoice.approve", "09:41:07Z"],
			["system", "comms.deliver", "09:40:52Z"],
			["jon", "storage.upload", "09:38:11Z"],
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
			["task-reminder", "inbox"],
			["announcement", "inbox"],
		],
	},
	db: {
		columns: ["Schema", "Tenant"],
		live: "db.getSchemas() + resolver.list()",
		rows: [
			["acme_orders", "acme"],
			["acme_notes", "acme"],
			["globex_orders", "globex"],
		],
	},
	kvStore: {
		columns: ["Key", "Value", "TTL"],
		live: "kvStore list (no list op yet; needs get + exists scan)",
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
		live: "pubsub.getQueueSize() + getSchedules()",
		rows: [
			["invoice.due", "12", "1"],
			["comms.deliver", "3", "0"],
			["task.remind", "0", "2"],
		],
	},
	rpc: {
		columns: ["Procedure", "Status"],
		live: "rpc health.check (first live candidate)",
		rows: [
			["health.check", "ok"],
			["echo", "ok"],
			["topics", "1 unsubscribed"],
		],
	},
	storage: {
		columns: ["Key", "Size", "Updated"],
		live: "storage.list() + getMetadata()",
		rows: [
			["invoices/acme-01.pdf", "84 KB", "09:12Z"],
			["avatars/jon.png", "12 KB", "08:47Z"],
			["exports/globex.csv", "231 KB", "yesterday"],
		],
	},
};
