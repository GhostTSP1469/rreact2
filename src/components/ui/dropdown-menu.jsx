import {
  Content,
  Item,
  Portal,
  Root,
  Separator,
  Trigger,
} from "@radix-ui/react-dropdown-menu"

import { cn } from "@/lib/utils"

const DropdownMenu = Root
 const DropdownMenuTrigger = Trigger

const contentClass =
  "z-50 min-w-[10rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md"

const itemClass =
  "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4"

const separatorClass = "-mx-1 my-1 h-px bg-muted"

function DropdownMenuContent({ className, sideOffset = 4, ...props }) {
  return (
    <Portal>
      <Content
        sideOffset={sideOffset}
        className={cn(contentClass, className)}
        {...props}
      />
    </Portal>
  )
}

function DropdownMenuItem({ className, ...props }) {
  return <Item className={cn(itemClass, className)} {...props} />
}

function DropdownMenuSeparator({ className, ...props }) {
  return <Separator className={cn(separatorClass, className)} {...props} />
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
}
