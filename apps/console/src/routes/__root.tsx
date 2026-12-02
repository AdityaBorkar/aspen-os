import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Link, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { Toaster } from "sonner";

import { UNIT_ORDER, UNITS } from "../lib/units";

import appCss from "../styles.css?url";

// Dev-only: lets agents copy UI-element source context (hover + Cmd/Ctrl+C).
// Module self-guards on `typeof window`, so this is a no-op during SSR.
if (typeof window !== "undefined" && import.meta.env.DEV) {
	void import("react-grab");
}

const toasterStyle = {
	background: "var(--color-popover)",
	border: "1px solid var(--color-border)",
	borderRadius: "var(--radius-pill)",
	color: "var(--color-foreground)",
	fontFamily: "var(--font-sans)",
	maxWidth: "400px",
} as const;

const devtoolsConfig = { position: "bottom-right" } as const;

const devtoolsPlugins = [
	{
		name: "Tanstack Router",
		render: <TanStackRouterDevtoolsPanel />,
	},
];

const toasterOptions = { duration: 8000, style: toasterStyle };

export const Route = createRootRoute({
	head: () => ({
		links: [
			{ href: "/icon.png", rel: "icon", type: "image/png" },
			{ href: "/icon.png", rel: "apple-touch-icon" },
			{ href: appCss, rel: "stylesheet" },
		],
		meta: [
			{ charSet: "utf8" },
			{ content: "width=device-width, initial-scale=1", name: "viewport" },
			{ content: "#f0f4ef", media: "(prefers-color-scheme: light)", name: "theme-color" },
			{ content: "#12181f", media: "(prefers-color-scheme: dark)", name: "theme-color" },
			{ content: "Aspen OS Console", property: "og:site_name" },
			{ content: "website", property: "og:type" },
			{ title: "Aspen OS Console" },
		],
		// Apply the stored theme before first paint; mirrors lib/theme's "aspen_theme" handling.
		scripts: [
			{
				children: `try{var m=localStorage.getItem("aspen_theme");if(m==="system")m=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";if(m==="dark")document.documentElement.dataset.theme=m}catch(e){}`,
			},
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" data-theme="light" className="bg-page" suppressHydrationWarning>
			<head>
				<HeadContent />
			</head>
			<body className="m-0 flex h-dvh cursor-default flex-col bg-page p-0 font-sans text-foreground antialiased select-none">
				<div className="flex min-h-0 w-full flex-1 flex-col md:flex-row">
					<aside className="w-full shrink-0 border-b md:min-h-0 md:w-60 md:overflow-y-auto md:border-r md:border-b-0">
						<nav className="flex gap-1 overflow-x-auto p-3 md:flex-col md:overflow-x-hidden md:overflow-y-auto md:p-4">
							<p className="hidden px-3 pt-3 pb-1 text-base font-semibold md:block">Console</p>
							<p className="hidden px-3 pt-3 pb-1 eyebrow md:block">Admin</p>
							{(
								[
									{ label: "Service Providers", to: "/service-providers" },
									{ label: "Organizations", to: "/organizations" },
									{ label: "Users", to: "/users" },
									{ label: "Audit Trail", to: "/audit-trail" },
								] as const
							).map((item) => (
								<Link
									key={item.to}
									to={item.to}
									className="rounded-control px-3 py-2 text-sm whitespace-nowrap text-muted-foreground hover:bg-container hover:text-foreground [&.active]:bg-container [&.active]:font-semibold [&.active]:text-foreground"
								>
									{item.label}
								</Link>
							))}
							<p className="hidden px-3 pt-3 pb-1 eyebrow md:block">Resources</p>
							<Link
								to="/web-server"
								className="rounded-control px-3 py-2 text-sm whitespace-nowrap text-muted-foreground hover:bg-container hover:text-foreground [&.active]:bg-container [&.active]:font-semibold [&.active]:text-foreground"
							>
								Web Server
							</Link>
							<Link
								to="/databases"
								className="rounded-control px-3 py-2 text-sm whitespace-nowrap text-muted-foreground hover:bg-container hover:text-foreground [&.active]:bg-container [&.active]:font-semibold [&.active]:text-foreground"
							>
								Databases
							</Link>
							<Link
								to="/storage"
								className="rounded-control px-3 py-2 text-sm whitespace-nowrap text-muted-foreground hover:bg-container hover:text-foreground [&.active]:bg-container [&.active]:font-semibold [&.active]:text-foreground"
							>
								Storage
							</Link>
							<p className="hidden px-3 pt-3 pb-1 eyebrow md:block">Units</p>
							{UNIT_ORDER.map((name) => {
								const unit = UNITS[name];
								if (!unit) {
									return null;
								}
								return (
									<Link
										key={name}
										to="/units/$unitName"
										params={{ unitName: name }}
										className="flex shrink-0 items-center gap-2 rounded-control px-3 py-2 text-sm whitespace-nowrap text-muted-foreground hover:bg-container hover:text-foreground [&.active]:bg-container [&.active]:font-semibold [&.active]:text-foreground"
									>
										<span>{unit.title}</span>
										<code className="font-mono text-2xs opacity-70">${unit.name}</code>
									</Link>
								);
							})}
						</nav>
					</aside>
					<main className="min-h-0 min-w-0 flex-1 overflow-y-auto px-6 py-8">{children}</main>
				</div>
				<Toaster position="bottom-center" theme="light" closeButton toastOptions={toasterOptions} />
				<TanStackDevtools config={devtoolsConfig} plugins={devtoolsPlugins} />
				<Scripts />
			</body>
		</html>
	);
}
