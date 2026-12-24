import * as React from "react"
import { X } from "lucide-react"
import {
  SheetClose,
  SheetContent as PackageSheetContent,
  SheetDescription as PackageSheetDescription,
  SheetHeader as PackageSheetHeader,
  SheetTitle as PackageSheetTitle,
} from "@hagicode/ui/sheet"

import { cn } from "@/lib/utils"

export { Sheet } from "@hagicode/ui/sheet"

// The package sheet is a full-height panel with a close row, w-3/4 and a shell surface (gradient background, border and
// box-shadow set by unlayered shell.css). Soul's drawer is an inset, 20px-radius floating panel with its own close
// button, so the sizes are set per side and the surface uses important utilities, which beat the unlayered shell rules.
// The overlay is rendered by the package without a className hook; its scrim is set in index.css.
const sheetContentBase =
  "gap-[normal] rounded-[20px] border border-border! bg-popover! bg-none! text-[length:inherit] leading-[inherit] text-popover-foreground shadow-[var(--floating-shadow)]! backdrop-blur-xl transition ease-in-out data-[state=closed]:duration-200 data-[state=open]:duration-300"

const sheetSideClasses = {
  right:
    "data-[side=right]:inset-y-2 data-[side=right]:right-2 data-[side=right]:h-[calc(100%-1rem)] data-[side=right]:w-[min(34rem,calc(100vw-1rem))] data-[side=right]:max-w-none data-[side=right]:border data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right lg:data-[side=right]:inset-y-4 lg:data-[side=right]:right-4 lg:data-[side=right]:w-[min(32rem,calc(100vw-3rem))]",
  left: "data-[side=left]:inset-y-2 data-[side=left]:left-2 data-[side=left]:h-[calc(100%-1rem)] data-[side=left]:w-[min(34rem,calc(100vw-1rem))] data-[side=left]:max-w-none data-[side=left]:border data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left lg:data-[side=left]:inset-y-4 lg:data-[side=left]:left-4 lg:data-[side=left]:w-[min(32rem,calc(100vw-3rem))]",
} as const

type SheetContentProps = Omit<React.ComponentProps<typeof PackageSheetContent>, "showCloseButton" | "closeLabel" | "side"> & {
  side?: "left" | "right"
  // Required: the package default is the English word "Close"; soul passes a translated label.
  closeLabel: string
}

function SheetContent({ side = "right", className, children, closeLabel, ...props }: SheetContentProps) {
  return (
    <PackageSheetContent side={side} showCloseButton={false} className={cn(sheetContentBase, sheetSideClasses[side], className)} {...props}>
      {children}
      <SheetClose
        className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full border border-border bg-[color:var(--surface-void)] text-muted-foreground shadow-[var(--ring-shadow)] transition hover:opacity-75 hover:text-foreground"
        aria-label={closeLabel}
      >
        <X size={18} />
      </SheetClose>
    </PackageSheetContent>
  )
}

function SheetHeader({ className, contentClassName, ...props }: React.ComponentProps<typeof PackageSheetHeader>) {
  return <PackageSheetHeader className={cn("grid items-stretch gap-2 p-0 text-left", className)} contentClassName={cn("gap-2", contentClassName)} {...props} />
}

function SheetTitle({ className, style, ...props }: React.ComponentProps<typeof PackageSheetTitle>) {
  return (
    <PackageSheetTitle
      className={cn("font-display text-[2rem] font-normal tracking-[-0.01em] text-popover-foreground", className)}
      style={{ fontVariationSettings: '"wght" 400', ...style }}
      {...props}
    />
  )
}

function SheetDescription({ className, ...props }: React.ComponentProps<typeof PackageSheetDescription>) {
  return <PackageSheetDescription className={cn("leading-6", className)} {...props} />
}

export { SheetContent, SheetHeader, SheetTitle, SheetDescription }
