import { createFileRoute, Link } from "@tanstack/react-router";
import {
	ArrowDownIcon,
	ArrowRightIcon,
	ArrowUpRightIcon,
	BoxesIcon,
	DatabaseIcon,
	HardDriveIcon,
	LayoutDashboardIcon,
	ScrollTextIcon,
	ServerIcon,
	TerminalIcon,
	UsersIcon,
} from "lucide-react";

import { SectionHeading } from "../components/page";
import { buttonVariants } from "../components/ui/button";
import { UNIT_ICONS } from "../lib/unit-icons";
import { UNIT_ORDER, UNITS } from "../lib/units";
import { cn } from "../lib/utils";

export const Route = createFileRoute("/")({
	component: Home,
	head: () => ({ meta: [{ title: "Overview · Aspen OS Console" }] }),
});

const ADMIN_LINKS = [
	{
		icon: BoxesIcon,
		label: "Contractors",
		meta: "Owners, tenants, billing",
		to: "/contractors",
	},
	{
		icon: LayoutDashboardIcon,
		label: "Organizations",
		meta: "Tenant registry",
		to: "/organizations",
	},
	{ icon: UsersIcon, label: "Users", meta: "Console access, incl. contractors", to: "/users" },
	{ icon: ScrollTextIcon, label: "Audit Trail", meta: "Every mutation", to: "/audit-trail" },
] as const;

const RESOURCE_LINKS = [
	{ icon: ServerIcon, label: "Web Server", meta: "Process tree, ports", to: "/web-server" },
	{ icon: DatabaseIcon, label: "Databases", meta: "Postgres tenants", to: "/databases" },
	{ icon: HardDriveIcon, label: "Storage", meta: "Buckets and objects", to: "/storage" },
	{ hash: "units", icon: TerminalIcon, label: "Platform units", meta: "Reads and writes", to: "/" },
] as const;

function Home() {
	const units = UNIT_ORDER.flatMap((name) => {
		const unit = UNITS[name];
		return unit ? [unit] : [];
	});
	const reads = units.reduce((total, unit) => total + unit.reads.length, 0);
	const writes = units.reduce((total, unit) => total + unit.writes.length, 0);

	return (
		<div className="-mt-7 sm:-mt-10">
			<section className="relative border-b border-border hero-wash">
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 hidden guide-lines opacity-70 lg:block"
				/>
				<div className="relative mx-auto flex max-w-3xl flex-col items-center pt-14 pb-0 text-center sm:pt-20">
					<span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-inset/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
						<span className="size-1.5 rounded-full bg-brand" />
						Console · phase 2
					</span>
					<h1 className="mt-7 text-display font-medium text-foreground">Mission control.</h1>
					<p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
						Platform units, tenant data, and console operations in one control plane. Inspect reads,
						writes, and live system state.
					</p>
					<div className="mt-8 flex flex-wrap justify-center gap-2.5">
						<a className={buttonVariants({ size: "lg" })} href="#units">
							Browse units
							<ArrowDownIcon />
						</a>
						<Link className={buttonVariants({ size: "lg", variant: "outline" })} to="/web-server">
							Inspect web server
							<ArrowRightIcon />
						</Link>
					</div>

					<div className="mt-14 grid w-full max-w-2xl grid-cols-2 gap-px border border-b-0 border-border bg-border sm:grid-cols-4">
						{[
							{ label: "Units", value: String(units.length).padStart(2, "0") },
							{ label: "Reads", value: String(reads).padStart(2, "0") },
							{ label: "Writes", value: String(writes).padStart(2, "0") },
							{ label: "Resources", value: "04" },
						].map((stat) => (
							<div key={stat.label} className="bg-page px-4 py-4">
								<p className="font-display numeric text-[1.8rem] leading-none font-[450] tracking-tight text-foreground">
									{stat.value}
								</p>
								<p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
									{stat.label}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="pt-12" id="units">
				<SectionHeading
					index="01"
					title="Platform units"
					detail={`${units.length} units · ${reads} reads · ${writes} writes`}
				/>
				<div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
					{units.map((unit, index) => {
						const Icon = UNIT_ICONS[unit.name] ?? ServerIcon;
						return (
							<Link
								key={unit.name}
								className="group relative flex min-h-[196px] flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-border-strong hover:bg-container/70"
								params={{ unitName: unit.name }}
								to="/units/$unitName"
							>
								<div className="flex items-start justify-between gap-3">
									<span className="grid size-9 place-items-center rounded-lg border border-border bg-surface-inset text-muted-foreground transition-colors group-hover:border-brand/30 group-hover:text-brand">
										<Icon className="size-4" />
									</span>
									<span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground">
										{String(index + 1).padStart(2, "0")}
									</span>
								</div>
								<h3 className="mt-5 text-xl font-medium tracking-tight text-foreground">
									{unit.title}
								</h3>
								<p className="mt-1.5 line-clamp-2 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
									{unit.description}
								</p>
								<div className="mt-auto flex items-center justify-between border-t border-border pt-3.5">
									<div className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
										<span>${unit.name}</span>
										<span aria-hidden="true" className="text-border-strong">
											·
										</span>
										<span>{unit.reads.length} reads</span>
									</div>
									<ArrowUpRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
								</div>
							</Link>
						);
					})}
				</div>
			</section>

			<section className="pt-14">
				<SectionHeading index="02" title="Console" detail="Admin and resources" />
				<div className="mt-5 grid gap-5 md:grid-cols-2">
					<ConsoleList title="Admin" links={ADMIN_LINKS} />
					<ConsoleList title="Resources" links={RESOURCE_LINKS} />
				</div>
			</section>

			<footer className="mt-16 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-6 pb-1 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
				<span>Aspen OS Console</span>
				<span>Platform units in preview · admin data live</span>
			</footer>
		</div>
	);
}

function ConsoleList({
	title,
	links,
}: {
	title: string;
	links: readonly {
		icon: typeof ServerIcon;
		label: string;
		meta: string;
		to: string;
		hash?: string;
	}[];
}) {
	return (
		<div className="rounded-2xl border border-border bg-card p-5">
			<p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
				{title}
			</p>
			<div className="mt-2">
				{links.map((link, index) => (
					<Link
						key={link.to}
						className={cn(
							"group flex items-center gap-3 border-b border-border py-3.5 last:border-0",
							index === 0 && "pt-2",
						)}
						hash={link.hash}
						to={link.to}
					>
						<link.icon className="size-4 text-muted-foreground transition-colors group-hover:text-brand" />
						<span className="text-sm text-foreground-secondary transition-colors group-hover:text-foreground">
							{link.label}
						</span>
						<span className="ml-auto hidden font-mono text-[10px] text-muted-foreground sm:block">
							{link.meta}
						</span>
						<ArrowRightIcon className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
					</Link>
				))}
			</div>
		</div>
	);
}
