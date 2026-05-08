import * as React from "react";
import { cn } from "@/lib/utils";
const Input = React.forwardRef(({ className, type, ...props }, ref) => {
    return (<input type={type} className={cn("flex h-11 w-full rounded-[6px] border border-white/10 bg-[#130a21] px-4 py-2 text-sm text-white shadow-sm transition placeholder:text-white/35 focus:border-fuchsia-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/20 disabled:cursor-not-allowed disabled:opacity-50", className)} ref={ref} {...props}/>);
});
Input.displayName = "Input";
export { Input };
