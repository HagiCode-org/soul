import * as React from "react"
import {
  Card as PackageCard,
  CardContent as PackageCardContent,
  CardDescription as PackageCardDescription,
  CardFooter as PackageCardFooter,
  CardHeader as PackageCardHeader,
  CardTitle as PackageCardTitle,
} from "@hagicode/ui/card"

import { cn } from "@/lib/utils"

// Soul's cards are 20px-radius panels with a soft panel shadow and no ring. Each class below replaces the package
// card's matching default (its ring, rounded-xl, text-sm, spacing variables and footer treatment) so the look is kept.

function Card({ className, ...props }: React.ComponentProps<typeof PackageCard>) {
  return (
    <PackageCard
      className={cn(
        "flex flex-col gap-4 overflow-visible rounded-[20px] border bg-card p-5 text-[length:inherit] leading-[inherit] text-card-foreground shadow-[var(--panel-shadow)] ring-0 ring-transparent backdrop-blur-sm has-data-[slot=card-footer]:pb-5",
        className,
      )}
      {...props}
    />
  )
}

// The package forces `padding-bottom: var(--card-spacing)` on any header with the `border-b` class, which beats a caller's
// `pb-*` (specificity 0,2,0). Soul's bordered headers all pass pb-5, so that value is restored here.
function CardHeader({ className, ...props }: React.ComponentProps<typeof PackageCardHeader>) {
  return <PackageCardHeader className={cn("grid auto-rows-auto items-stretch gap-2 rounded-none px-0 [.border-b]:pb-5", className)} {...props} />
}

function CardTitle({ className, style, ...props }: React.ComponentProps<typeof PackageCardTitle>) {
  return (
    <PackageCardTitle
      className={cn("font-display text-lg font-normal leading-none tracking-[-0.01em]", className)}
      style={{ fontVariationSettings: '"wght" 540', ...style }}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<typeof PackageCardDescription>) {
  return <PackageCardDescription className={cn("leading-6", className)} {...props} />
}

function CardContent({ className, ...props }: React.ComponentProps<typeof PackageCardContent>) {
  return <PackageCardContent className={cn("grid gap-4 px-0", className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<typeof PackageCardFooter>) {
  return <PackageCardFooter className={cn("flex items-center gap-3 rounded-none border-t-0 bg-transparent p-0", className)} {...props} />
}

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle }
