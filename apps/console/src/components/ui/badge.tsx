import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";

const badgeVariants = cva(
	"group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border px-2 py-0.5 font-mono text-[11px] font-medium tracking-[0.04em] whitespace-nowrap transition-colors focus-visible:border-ring has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive [&>svg]:pointer-events-none [&>svg]:size-3!",
	{
		defaultVariants: {
			variant: "default",
		},
		variants: {
			variant: {
				default: "border-brand/30 bg-brand/15 text-brand-strong [a]:hover:bg-brand/25",
				destructive:
					"border-destructive/25 bg-destructive/10 text-destructive [a]:hover:bg-destructive/20",
				ghost: "border-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
				info: "border-info/25 bg-info/10 text-info [a]:hover:bg-info/20",
				link: "border-transparent text-brand underline-offset-4 hover:underline",
				outline:
					"border-border-strong bg-transparent text-foreground-secondary [a]:hover:bg-accent",
				secondary:
					"border-border bg-secondary text-foreground-secondary [a]:hover:bg-container-hover",
				success: "border-success/25 bg-success/10 text-success [a]:hover:bg-success/20",
				warning: "border-warning/25 bg-warning/10 text-warning [a]:hover:bg-warning/20",
			},
		},
	},
);

function Badge({
	className,
	variant = "default",
	render,
	...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
	return useRender({
		defaultTagName: "span",
		props: mergeProps<"span">(
			{
				className: cn(badgeVariants({ variant }), className),
			},
			props,
		),
		render,
		state: {
			slot: "badge",
			variant,
		},
	});
}

export { Badge, badgeVariants };
