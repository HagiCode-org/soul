import * as React from "react"
import { Textarea as PackageTextarea } from "@hagicode/ui/textarea"

import { cn } from "@/lib/utils"

// Soul's textarea is a fixed-minimum, 16px-radius field on the void surface with the same accent-blue focus glow as
// Input. The package textarea grows by content and uses a flex display; both are switched back to soul's behaviour.
function Textarea({ className, ...props }: React.ComponentProps<typeof PackageTextarea>) {
  return (
    <PackageTextarea
      className={cn(
        "inline-block field-sizing-fixed min-h-32 rounded-[16px] border-input bg-[color:var(--surface-void)] px-4 py-3 text-sm leading-6 text-foreground shadow-[0_1px_0_rgba(255,255,255,0.05)_inset] transition-[border-color,box-shadow,background-color] focus:border-[color:var(--accent-blue)] focus:shadow-[0_0_0_4px_var(--accent-blue-soft),0_1px_0_rgba(255,255,255,0.05)_inset] focus-visible:border-[color:var(--accent-blue)] focus-visible:ring-0 dark:bg-[color:var(--surface-void)] disabled:bg-[color:var(--surface-void)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 dark:disabled:bg-[color:var(--surface-void)]",
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
