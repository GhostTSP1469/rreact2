import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-[6px] text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 disabled:pointer-events-none disabled:opacity-50", {
    variants: {
        variant: {
            default: "border border-fuchsia-500 bg-[#21142d] text-white shadow-[5px_5px_0_#e014df] hover:bg-[#2a1939]",
            neon: "border border-fuchsia-500 bg-[#c215c8] text-white shadow-[5px_5px_0_#e014df] hover:bg-[#d622dc]",
            outline: "border border-fuchsia-500 bg-transparent text-white hover:bg-fuchsia-500/15",
            ghost: "bg-transparent text-white hover:bg-white/10",
            danger: "border border-rose-400 bg-rose-500/15 text-rose-100 hover:bg-rose-500/25"
        },
        size: {
            default: "h-11 px-6",
            sm: "h-9 px-4 text-xs",
            lg: "h-12 px-8",
            icon: "h-10 w-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
const Button = React.forwardRef(({ className, variant, size, ...props }, ref) => {
    return (<button className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}/>);
});
Button.displayName = "Button";
export { Button, buttonVariants };
