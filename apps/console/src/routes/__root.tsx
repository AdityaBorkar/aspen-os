import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { TanStackDevtools } from "@tanstack/react-devtools";
import {
	createRootRoute,
	HeadContent,
	Link,
	Scripts,
	useRouterState,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import {
	BoxesIcon,
	DatabaseIcon,
	HardDriveIcon,
	HomeIcon,
	LayoutDashboardIcon,
	MenuIcon,
	MoonIcon,
	ScrollTextIcon,
	ServerIcon,
	SunIcon,
	TerminalIcon,
	UsersIcon,
	XIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Toaster } from "sonner";

import { Button, buttonVariants } from "../components/ui/button";
import { TooltipProvider } from "../components/ui/tooltip";
import { applyTheme, readStoredTheme, storeTheme } from "../lib/theme";
import type { ThemeMode } from "../lib/theme";
import { UNIT_ICONS } from "../lib/unit-icons";
import { UNIT_ORDER, UNITS } from "../lib/units";
import { cn } from "../lib/utils";

import appCss from "../styles.css?url";

// Dev-only: lets agents copy UI-element source context (hover + Cmd/Ctrl+C).
if (typeof window !== "undefined" && import.meta.env.DEV) {
	void import("react-grab");
}

const ADMIN_NAV = [
	{ icon: BoxesIcon, label: "Contractors", to: "/contractors" },
	{ icon: LayoutDashboardIcon, label: "Organizations", to: "/organizations" },
	{ icon: UsersIcon, label: "Users", to: "/users" },
	{ icon: ScrollTextIcon, label: "Audit Trail", to: "/audit-trail" },
] as const;

const RESOURCE_NAV = [
	{ icon: ServerIcon, label: "Web Server", to: "/web-server" },
	{ icon: DatabaseIcon, label: "Databases", to: "/databases" },
	{ icon: HardDriveIcon, label: "Storage", to: "/storage" },
] as const;

const CRUMBS: Record<string, string> = {
	"/audit-trail": "Audit Trail",
	"/contractors": "Contractors",
	"/databases": "Databases",
	"/organizations": "Organizations",
	"/storage": "Storage",
	"/users": "Users",
	"/web-server": "Web Server",
};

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
			{ content: "#f3f3ef", media: "(prefers-color-scheme: light)", name: "theme-color" },
			{ content: "#08090f", media: "(prefers-color-scheme: dark)", name: "theme-color" },
			{ content: "Aspen OS Console", property: "og:site_name" },
			{ content: "website", property: "og:type" },
			{ title: "Aspen OS Console" },
		],
		scripts: [
			{
				children: `try{var m=localStorage.getItem("aspen_theme")||"dark";if(m==="system")m=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=m==="light"?"light":"dark"}catch(e){}`,
			},
		],
	}),
	notFoundComponent: NotFound,
	shellComponent: RootDocument,
});

function NotFound() {
	return (
		<div className="flex flex-col items-start gap-5 border-b border-border pb-10">
			<p className="flex items-center gap-2 eyebrow">
				<span aria-hidden="true" className="inline-block size-1 bg-brand" />
				404
			</p>
			<h1 className="text-display-md font-medium tracking-tight">Page not found</h1>
			<p className="max-w-md text-sm leading-relaxed text-muted-foreground">
				This route does not exist or was moved. Return to the overview to continue.
			</p>
			<Link className={buttonVariants({ size: "lg" })} to="/">
				Back to overview
			</Link>
		</div>
	);
}

function BrandGlyph() {
	return (
		<svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24">
			<path d="M3 19 12 4l9 15h-5.4L12 12.2 8.4 19H3Z" fill="currentColor" fillOpacity="0.95" />
		</svg>
	);
}

function ThemeToggle({
	mode,
	onModeChange,
}: {
	mode: ThemeMode;
	onModeChange: (mode: ThemeMode) => void;
}) {
	function toggle() {
		const next = mode === "dark" ? "light" : "dark";
		onModeChange(next);
		storeTheme(next);
		applyTheme(next);
	}
	return (
		<Button
			variant="ghost"
			size="icon"
			onClick={toggle}
			aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} theme`}
			title={`Theme: ${mode}`}
		>
			{mode === "dark" ? <SunIcon /> : <MoonIcon />}
		</Button>
	);
}

function NavItem({
	to,
	label,
	icon: Icon,
	meta,
	onNavigate,
	active,
}: {
	to: string;
	label: string;
	icon: typeof TerminalIcon;
	meta?: string;
	onNavigate?: () => void;
	active: boolean;
}) {
	return (
		<Link
			to={to}
			onClick={onNavigate}
			aria-current={active ? "page" : undefined}
			className={cn(
				"group flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[13px] text-muted-foreground transition-colors",
				"hover:bg-accent/60 hover:text-foreground",
				active && "bg-accent text-foreground shadow-[inset_2px_0_0_var(--color-brand)]",
			)}
		>
			<Icon
				className={cn(
					"size-[15px] shrink-0 opacity-70 transition-opacity group-hover:opacity-100",
					active && "text-brand opacity-100",
				)}
			/>
			<span className="truncate">{label}</span>
			{meta ? (
				<code className="ml-auto font-mono text-2xs tracking-tight text-muted-foreground">
					{meta}
				</code>
			) : null}
		</Link>
	);
}

function NavSection({ title, children }: { children: React.ReactNode; title: string }) {
	return (
		<div className="flex flex-col gap-1">
			<p className="px-2.5 pt-4 pb-1.5 font-mono text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
				{title}
			</p>
			{children}
		</div>
	);
}

function Sidebar({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
	const isActive = (to: string) => pathname === to || pathname.startsWith(`${to}/`);
	return (
		<div className="flex h-full min-h-0 flex-col">
			<Link
				to="/"
				onClick={onNavigate}
				className="flex items-center gap-3 px-5 py-5 focus-visible:rounded-lg"
			>
				<span className="grid size-8 place-items-center rounded-[10px] border border-brand/30 bg-brand/10 text-brand">
					<BrandGlyph />
				</span>
				<span className="leading-none">
					<span className="block text-[15px] font-medium tracking-tight text-foreground">
						Aspen OS
					</span>
					<span className="mt-1.5 block font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
						Console
					</span>
				</span>
			</Link>
			<div className="mx-5 h-px bg-border" />
			<nav aria-label="Console" className="min-h-0 flex-1 thin-scrollbar overflow-y-auto px-3 pb-4">
				<div className="pt-3">
					<NavItem
						active={pathname === "/"}
						icon={HomeIcon}
						label="Overview"
						onNavigate={onNavigate}
						to="/"
					/>
				</div>
				<NavSection title="Admin">
					{ADMIN_NAV.map((item) => (
						<NavItem
							key={item.to}
							active={isActive(item.to)}
							icon={item.icon}
							label={item.label}
							onNavigate={onNavigate}
							to={item.to}
						/>
					))}
				</NavSection>
				<NavSection title="Resources">
					{RESOURCE_NAV.map((item) => (
						<NavItem
							key={item.to}
							active={isActive(item.to)}
							icon={item.icon}
							label={item.label}
							onNavigate={onNavigate}
							to={item.to}
						/>
					))}
				</NavSection>
				<NavSection title="Units">
					{UNIT_ORDER.map((name) => {
						const unit = UNITS[name];
						if (!unit) {
							return null;
						}
						return (
							<NavItem
								key={name}
								active={pathname === `/units/${name}`}
								icon={UNIT_ICONS[name] ?? TerminalIcon}
								label={unit.title}
								meta={`$${unit.name}`}
								onNavigate={onNavigate}
								to={`/units/${name}`}
							/>
						);
					})}
				</NavSection>
			</nav>
			<div className="m-3 mt-auto rounded-xl border border-border bg-surface-inset/70 p-3">
				<div className="flex items-center gap-2">
					<span className="size-1.5 rounded-full bg-brand" />
					<span className="text-xs text-foreground-secondary">Preview build</span>
					<span className="ml-auto font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
						Phase 2
					</span>
				</div>
				<p className="mt-1.5 font-mono text-[10px] leading-relaxed text-muted-foreground">
					Units preview · admin data live
				</p>
			</div>
		</div>
	);
}

function Breadcrumb({ pathname }: { pathname: string }) {
	let current = CRUMBS[pathname] ?? "Overview";
	if (pathname.startsWith("/units/")) {
		const name = pathname.slice("/units/".length);
		current = UNITS[name]?.title ?? "Unit";
	}
	return (
		<div className="flex min-w-0 items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase">
			<Link className="text-muted-foreground hover:text-foreground" to="/">
				Console
			</Link>
			<span aria-hidden="true" className="text-border-strong">
				/
			</span>
			<span className="truncate text-foreground-secondary">{current}</span>
		</div>
	);
}

function RootDocument({ children }: { children: React.ReactNode }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [navOpen, setNavOpen] = useState(false);
	const [themeMode, setThemeMode] = useState<ThemeMode>("dark");
	const firstRender = useRef(true);

	useEffect(() => {
		setNavOpen(false);
	}, [pathname]);

	useEffect(() => {
		if (firstRender.current) {
			firstRender.current = false;
			return;
		}
		const main = document.getElementById("main");
		if (main) {
			main.scrollTop = 0;
			main.focus();
		}
	}, [pathname]);

	useEffect(() => {
		setThemeMode(readStoredTheme());
	}, []);

	return (
		<html lang="en" data-theme="dark" className="bg-page" suppressHydrationWarning>
			<head>
				<HeadContent />
			</head>
			<body className="m-0 h-dvh overflow-hidden bg-page p-0 font-sans text-foreground antialiased">
				<a
					href="#main"
					className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
				>
					Skip to content
				</a>
				<TooltipProvider>
					<div className="flex h-dvh min-h-0 w-full">
						<aside className="hidden w-[264px] shrink-0 border-r border-border bg-background lg:flex lg:flex-col">
							<Sidebar pathname={pathname} />
						</aside>

						<DialogPrimitive.Root open={navOpen} onOpenChange={setNavOpen}>
							<DialogPrimitive.Portal>
								<DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-scrim backdrop-blur-sm lg:hidden" />
								<DialogPrimitive.Popup
									id="mobile-navigation"
									className="fixed inset-y-0 left-0 z-50 flex h-dvh w-[280px] max-w-[85vw] flex-col border-r border-border bg-background shadow-floating outline-none lg:hidden"
								>
									<DialogPrimitive.Title className="sr-only">Navigation</DialogPrimitive.Title>
									<DialogPrimitive.Description className="sr-only">
										Console sections, resources, and platform units.
									</DialogPrimitive.Description>
									<div className="flex justify-end px-3 pt-3">
										<DialogPrimitive.Close
											render={<Button variant="ghost" size="icon" aria-label="Close navigation" />}
										>
											<XIcon />
										</DialogPrimitive.Close>
									</div>
									<Sidebar pathname={pathname} onNavigate={() => setNavOpen(false)} />
								</DialogPrimitive.Popup>
							</DialogPrimitive.Portal>
						</DialogPrimitive.Root>

						<div className="flex min-w-0 flex-1 flex-col">
							<header className="sticky top-0 z-30 flex h-[57px] shrink-0 items-center gap-3 border-b border-border material-chrome px-4 sm:px-8 lg:px-12">
								<Button
									variant="ghost"
									size="icon"
									className="lg:hidden"
									aria-expanded={navOpen}
									aria-haspopup="dialog"
									aria-label="Open navigation"
									onClick={() => setNavOpen(true)}
								>
									<MenuIcon />
								</Button>
								<Breadcrumb pathname={pathname} />
								<div className="ml-auto flex items-center gap-1.5">
									<ThemeToggle mode={themeMode} onModeChange={setThemeMode} />
								</div>
							</header>

							<main
								id="main"
								tabIndex={0}
								aria-label="Page content"
								className="min-h-0 flex-1 thin-scrollbar overflow-y-auto outline-none"
							>
								<div className="mx-auto w-full max-w-content px-5 py-7 sm:px-8 sm:py-10 lg:px-12">
									{children}
								</div>
							</main>
						</div>
					</div>
				</TooltipProvider>
				<Toaster
					position="bottom-center"
					theme={themeMode === "system" ? "system" : themeMode}
					closeButton
					containerAriaLabel="Notifications"
					toastOptions={{
						closeButtonAriaLabel: "Dismiss notification",
						duration: 8000,
						style: {
							background: "var(--color-popover)",
							border: "1px solid var(--color-border)",
							borderRadius: "var(--radius-control)",
							color: "var(--color-foreground)",
							fontFamily: "var(--font-sans)",
						},
					}}
				/>
				<TanStackDevtools
					config={{ position: "bottom-right" }}
					plugins={[{ name: "Tanstack Router", render: <TanStackRouterDevtoolsPanel /> }]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
