import * as React from "react";
import { cn } from "@/lib/utils";
const Label = React.forwardRef(({ className, ...props }, ref) => {
    return (<label ref={ref} className={cn("text-sm font-semibold text-white/85", className)} {...props}/>);
});
Label.displayName = "Label";
export { Label };
