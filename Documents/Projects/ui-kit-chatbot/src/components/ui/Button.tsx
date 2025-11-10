import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap border-none rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 ",
  {
    variants: {
      variant: {
        default:
          "text-[#98A1AE] hover:text-slate-600 transition hover:bg-[#e5e7eb] border-none  duration-150 hover:-translate-x-0.5",

        destructive:
          "bg-destructive text-white transition duration-150 hover:bg-destructive/90 hover:-translate-y-0.5 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",

        outline:
          "border bg-background shadow-xs transition duration-150 hover:bg-accent hover:text-accent-foreground hover:-translate-y-0.5 dark:bg-input/30 dark:border-input dark:hover:bg-input/50",

        secondary: "bg-primary transition duration-150 hover:-translate-y-0.5",

        ghost:
          "transition duration-150 hover:bg-accent hover:text-accent-foreground hover:-translate-y-0.5 dark:hover:bg-accent/50",

        link: "text-primary underline-offset-4 transition duration-150 hover:underline hover:-translate-y-0.5",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
