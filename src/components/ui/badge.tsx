import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Badge as PackageBadge } from "@hagicode/ui/badge"

import { cn } from "@/lib/utils"

// Soul's badge is a mono, uppercase pill with its own inset highlight. The package badge is a compact, sentence-case
// chip; these classes are merged over it so the rendered look stays the same. Only the three variants soul uses are kept.
const soulBadgeVariants = cva("font-mono-ui h-auto w-fit shrink overflow-visible gap-[normal] whitespace-normal rounded-full px-3 py-1 text-[11px] font-normal uppercase tracking-[0.2em] transition-colors", {
  variants: {
    variant: {
      default: "border-white/12 bg-white/82 text-[#18191a] shadow-[0_0_0_1px_rgba(255,255,255,0.1)_inset]",
      secondary: "border-border bg-secondary text-foreground shadow-[var(--ring-shadow)]",
      outline: "border-border bg-transparent text-muted-foreground shadow-[var(--ring-shadow)]",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

type BadgeProps = Omit<React.ComponentProps<typeof PackageBadge>, "variant"> & VariantProps<typeof soulBadgeVariants>

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return <PackageBadge variant={variant} className={cn(soulBadgeVariants({ variant }), className)} {...props} />
}

export { Badge }
