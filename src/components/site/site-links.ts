import { DISCORD_INVITE_URL, QQ_GROUPS } from '@hagicode/hagilight-core/qq-group';
import type { TFunction } from "i18next"
import { gaEventAttributes, type GaCategory } from "@hagicode/hagilight-core/analytics-events"
import { classifyLink, getLinkRel } from "@hagicode/hagilight-core/links"

export type SiteLinkId = string

export type SiteLink = {
  id: SiteLinkId
  label: string
  description?: string
  href: string
  ariaLabel: string
  external: boolean
  openInNewTab: boolean
}

export type SiteLinkSection = {
  id: string
  title: string
  links: readonly SiteLink[]
}

type SiteLinkDefinition = Omit<SiteLink, "label" | "ariaLabel"> & {
  labelKey: string
  ariaLabelKey: string
}

const NEW_TAB_TARGET = "_blank" as const
const soulSiteLinkDefinitions = {
  docs: {
    id: "docs",
    labelKey: "site.links.docs.label",
    href: "https://docs.hagicode.com/",
    ariaLabelKey: "site.links.docs.ariaLabel",
    external: true,
    openInNewTab: true,
  },
  website: {
    id: "website",
    labelKey: "site.links.website.label",
    href: "https://hagicode.com",
    ariaLabelKey: "site.links.website.ariaLabel",
    external: true,
    openInNewTab: true,
  },
  github: {
    id: "github",
    labelKey: "site.links.github.label",
    href: "https://github.com/HagiCode-org/site",
    ariaLabelKey: "site.links.github.ariaLabel",
    external: true,
    openInNewTab: true,
  },
  discord: {
    id: "discord",
    labelKey: "site.links.discord.label",
    href: DISCORD_INVITE_URL,
    ariaLabelKey: "site.links.discord.ariaLabel",
    external: true,
    openInNewTab: true,
  },
  qqGroup: {
    id: "qq-group",
    labelKey: "site.links.qqGroup.label",
    href: QQ_GROUPS.main.joinUrl,
    ariaLabelKey: "site.links.qqGroup.ariaLabel",
    external: true,
    openInNewTab: true,
  },
  email: {
    id: "email",
    labelKey: "site.links.email.label",
    href: "mailto:support@hagicode.com",
    ariaLabelKey: "site.links.email.ariaLabel",
    external: true,
    openInNewTab: false,
  },
} as const satisfies Record<string, SiteLinkDefinition>

function buildSiteLink(t: TFunction, definition: SiteLinkDefinition): SiteLink {
  return {
    id: definition.id,
    href: definition.href,
    external: definition.external,
    openInNewTab: definition.openInNewTab,
    label: t(definition.labelKey),
    ariaLabel: t(definition.ariaLabelKey),
  }
}

export function getHeaderNavigationLinks(t: TFunction) {
  return [
    buildSiteLink(t, soulSiteLinkDefinitions.docs),
    buildSiteLink(t, soulSiteLinkDefinitions.website),
    buildSiteLink(t, soulSiteLinkDefinitions.discord),
  ] as const
}

// Community destinations are reported as `community`; every other header link is `navigation`.
const COMMUNITY_LINK_IDS: ReadonlySet<SiteLinkId> = new Set(["github", "discord", "qq-group"])

/**
 * Click-tracking attributes for a header link. The label is the link's stable id, never its
 * localized text, so the same link reports the same label under every interface language.
 */
export function getSiteLinkAnalyticsAttributes(link: Pick<SiteLink, "id">, location: string) {
  const category: GaCategory = COMMUNITY_LINK_IDS.has(link.id) ? "community" : "navigation"
  return gaEventAttributes({ category, label: link.id, location })
}

export function getSiteLinkTarget(link: Pick<SiteLink, "openInNewTab">) {
  return link.openInNewTab ? NEW_TAB_TARGET : undefined
}

export function getSiteLinkRel(link: Pick<SiteLink, "href" | "openInNewTab">) {
  if (!link.openInNewTab) return undefined
  return getLinkRel(classifyLink(link.href))
}
