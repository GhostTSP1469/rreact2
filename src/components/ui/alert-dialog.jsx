import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
const AlertDialog = AlertDialogPrimitive.Root;
const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
const AlertDialogPortal = AlertDialogPrimitive.Portal;
const AlertDialogCancel = AlertDialogPrimitive.Cancel;
const AlertDialogAction = AlertDialogPrimitive.Action;
const AlertDialogOverlay = React.forwardRef(({ className, ...props }, ref) => (<AlertDialogPrimitive.Overlay ref={ref} className={cn("fixed inset-0 z-50 bg-[#08040d]/80 backdrop-blur-sm", className)} {...props}/>));
AlertDialogOverlay.displayName = AlertDialogPrimitive.Overlay.displayName;
const AlertDialogContent = React.forwardRef(({ className, ...props }, ref) => (<AlertDialogPortal>
    <AlertDialogOverlay />
    <AlertDialogPrimitive.Content ref={ref} className={cn("fixed left-1/2 top-1/2 z-50 grid w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-5 rounded-[8px] border border-fuchsia-500/35 bg-[#160d24] p-6 text-white shadow-[0_0_80px_rgba(218,24,221,0.18)]", className)} {...props}/>
  </AlertDialogPortal>));
AlertDialogContent.displayName = AlertDialogPrimitive.Content.displayName;
const AlertDialogHeader = ({ className, ...props }) => (<div className={cn("grid gap-2", className)} {...props}/>);
AlertDialogHeader.displayName = "AlertDialogHeader";
const AlertDialogFooter = ({ className, ...props }) => (<div className={cn("flex flex-col-reverse gap-3 sm:flex-row sm:justify-end", className)} {...props}/>);
AlertDialogFooter.displayName = "AlertDialogFooter";
const AlertDialogTitle = React.forwardRef(({ className, ...props }, ref) => (<AlertDialogPrimitive.Title ref={ref} className={cn("text-xl font-bold text-white", className)} {...props}/>));
AlertDialogTitle.displayName = AlertDialogPrimitive.Title.displayName;
const AlertDialogDescription = React.forwardRef(({ className, ...props }, ref) => (<AlertDialogPrimitive.Description ref={ref} className={cn("text-sm leading-6 text-white/60", className)} {...props}/>));
AlertDialogDescription.displayName = AlertDialogPrimitive.Description.displayName;
const AlertCancelButton = React.forwardRef(({ className, ...props }, ref) => (<AlertDialogCancel asChild ref={ref}>
    <Button variant="outline" className={className} {...props}/>
  </AlertDialogCancel>));
AlertCancelButton.displayName = "AlertCancelButton";
const AlertActionButton = React.forwardRef(({ className, ...props }, ref) => (<AlertDialogAction ref={ref} className={cn(buttonVariants({ variant: "danger" }), className)} {...props}/>));
AlertActionButton.displayName = "AlertActionButton";
export { AlertActionButton, AlertCancelButton, AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger };
