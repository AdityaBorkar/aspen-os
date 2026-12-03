import * as React from "react";

import { Card } from "#/components/ui/card";
import { cn } from "#/lib/utils";

export function PageHeader({
	eyebrow,
	title,
	description,
	actions,
}: {
	actions?: React.ReactNode;
	description?: React.ReactNode;
	eyebrow?: string;
	title: string;
}) {
	return (
		<div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-7">
			<div className="min-w-0">
				{eyebrow ? (
					<p className="flex items-center gap-2 eyebrow">
						<span aria-hidden="true" className="inline-block size-1 bg-brand" />
						{eyebrow}
					</p>
				) : null}
				<h1 className={cn("text-display-md font-medium tracking-tight", eyebrow && "mt-3")}>
					{title}
				</h1>
				{description ? (
					<p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
						{description}
					</p>
				) : null}
			</div>
			{actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
		</div>
	);
}

export function SectionHeading({
	index,
	title,
	detail,
	actions,
}: {
	index?: string;
	title: string;
	detail?: string;
	actions?: React.ReactNode;
}) {
	return (
		<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
			<div className="flex items-baseline gap-3">
				{index ? (
					<span className="font-mono text-[10px] tracking-[0.12em] text-brand">{index}</span>
				) : null}
				<h2 className="text-lg font-medium tracking-tight text-foreground">{title}</h2>
			</div>
			<div className="flex items-center gap-3">
				{detail ? (
					<span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
						{detail}
					</span>
				) : null}
				{actions}
			</div>
		</div>
	);
}

export function StatCard({ label, value, hint }: { hint?: string; label: string; value: string }) {
	return (
		<Card className="gap-0">
			<div className="flex flex-col gap-2">
				<span className="font-mono text-[10px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
					{label}
				</span>
				<span className="font-display numeric text-[1.75rem] leading-none font-[450] tracking-tight text-foreground">
					{value}
				</span>
				{hint ? (
					<p className="font-mono text-[10px] leading-relaxed text-muted-foreground">{hint}</p>
				) : null}
			</div>
		</Card>
	);
}

export function EmptyState({ action, message }: { action?: React.ReactNode; message?: string }) {
	return (
		<div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-control/50 bg-surface-inset/40 px-4 py-14 text-center">
			<span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
				No records
			</span>
			<p className="text-sm text-foreground-secondary">
				{message ?? "Try adjusting filters or create a new record."}
			</p>
			{action ? <div className="mt-2">{action}</div> : null}
		</div>
	);
}
