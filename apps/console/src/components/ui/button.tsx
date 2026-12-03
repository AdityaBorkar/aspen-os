import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
	"group/button inline-flex shrink-0 items-center justify-center rounded-full border text-[13px] font-medium whitespace-nowrap transition-colors outline-none select-none disabled:pointer-events-none disabled:opacity-45 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
	{
		defaultVariants: {
			size: "default",
			variant: "default",
		},
		variants: {
			size: {
				default: "h-8 gap-1.5 px-3.5",
				icon: "size-8",
				"icon-lg": "size-9",
				"icon-sm": "size-7 [&_svg:not([class*='size-'])]:size-3.5",
				"icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
				lg: "h-10 gap-2 px-5 text-sm has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
				sm: "h-7 gap-1.5 px-3 text-xs has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-3.5",
				xs: "h-6 gap-1 px-2.5 text-[11px] has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
			},
			variant: {
				default:
					"border-white/10 bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-brand-hover active:not-aria-[haspopup]:translate-y-px",
				destructive:
					"border-destructive/25 bg-destructive/10 text-destructive hover:bg-destructive/20",
				ghost: "border-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
				link: "border-transparent text-brand underline-offset-4 hover:underline",
				outline:
					"border-border-control bg-transparent text-foreground hover:border-border-strong hover:bg-accent",
				secondary: "border-border bg-secondary text-secondary-foreground hover:bg-container-hover",
			},
		},
	},
);

function Button({
	className,
	variant = "default",
	size = "default",
	...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
	return (
		<ButtonPrimitive
			data-slot="button"
			className={cn(buttonVariants({ className, size, variant }))}
			{...props}
		/>
	);
}

export { Button, buttonVariants };
