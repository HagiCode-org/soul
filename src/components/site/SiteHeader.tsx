import { useTranslation } from "react-i18next"

import { Badge } from "@/components/ui/badge"

/** The page's title block. Navigation, language and theme are in the shared HagiLight header, mounted in index.astro. */
export function SiteHeader() {
  const { t } = useTranslation()

  return (
    <div className="site-header">
      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display text-[1.85rem] leading-none tracking-[-0.01em] sm:text-[2.2rem]" style={{ fontVariationSettings: '"wght" 500' }}>
            HagiSoul
          </span>
          <Badge variant="outline">{t("site.header.brandBadge")}</Badge>
        </div>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">{t("site.header.description")}</p>
      </div>
    </div>
  )
}
