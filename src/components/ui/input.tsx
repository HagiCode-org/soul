import * as React from "react"
import { Input as PackageInput } from "@hagicode/ui/input"

import { cn } from "@/lib/utils"

// Soul's input is an 44px field on the void surface with an accent-blue focus glow. The package input's compact size,
// its own focus ring and its disabled and dark backgrounds are replaced here.
function Input({ className, ...props }: React.ComponentProps<typeof PackageInput>) {
  return (
    <PackageInput
      className={cn(
        "h-11 rounded-[14px] border-input bg-[color:var(--surface-void)] px-4 py-0 text-sm text-foreground shadow-[0_1px_0_rgba(255,255,255,0.05)_inset] transition-[border-color,box-shadow,background-color] focus:border-[color:var(--accent-blue)] focus:shadow-[0_0_0_4px_var(--accent-blue-soft),0_1px_0_rgba(255,255,255,0.05)_inset] focus-visible:border-[color:var(--accent-blue)] focus-visible:ring-0 dark:bg-[color:var(--surface-void)] disabled:bg-[color:var(--surface-void)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 dark:disabled:bg-[color:var(--surface-void)]",
        className,
      )}
      {...props}
    />
  )
}

export { Input }
