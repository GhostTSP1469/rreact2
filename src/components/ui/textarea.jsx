import * as React from "react";
import { cn } from "@/lib/utils";
const Textarea = React.forwardRef(({ className, ...props }, ref) => {
    return (<textarea className={cn("flex min-h-28 w-full rounded-[6px] border border-white/10 bg-[#130a21] px-4 py-3 text-sm text-white shadow-sm transition placeholder:text-white/35 focus:border-fuchsia-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/20 disabled:cursor-not-allowed disabled:opacity-50", className)} ref={ref} {...props}/>);
});
Textarea.displayName = "Textarea";
export { Textarea };
