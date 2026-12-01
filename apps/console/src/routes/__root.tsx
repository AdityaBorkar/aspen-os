import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Link, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";

const toasterStyle = {
	background: "var(--color-popover)",
	border: "1px solid var(--color-border)",
	borderRadius: "var(--radius-pill)",
	boxShadow: "var(--shadow-floating)",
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
			<body className="m-0 min-h-screen cursor-default bg-page p-0 font-sans text-foreground antialiased select-none">
				<header className="border-b">
					<div className="mx-auto flex w-full max-w-content items-center justify-between px-6 py-3">
						<Link to="/" className="font-semibold">
							Aspen OS Console
						</Link>
						<span className="font-mono text-2xs text-muted-foreground">static preview</span>
					</div>
				</header>
				{children}
				<Toaster position="bottom-center" theme="light" closeButton toastOptions={toasterOptions} />
				<TanStackDevtools config={devtoolsConfig} plugins={devtoolsPlugins} />
				<Scripts />
			</body>
		</html>
	);
}
