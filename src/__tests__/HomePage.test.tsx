import { cleanup, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vite-plus/test"

import { LANGUAGE_EVENT } from "@hagicode/hagilight-core/language"

import SoulApp from "@/components/SoulApp"
import { changeLocale, i18n } from "@/i18n/config"
import { HomePage } from "@/pages/HomePage"
import { ALL_CATEGORY_ID } from "@/i18n/locales"
import { createEmptyDraft } from "@/lib/builder/draft"
import { createLocalMaterials } from "@/lib/builder/material-repository"

const materials = createLocalMaterials()
const mainFragment = materials.mainFragments[0]
const ruleFragment = materials.expressionFragments[0]
const rawDraft = {
  ...createEmptyDraft(),
  selectedMainFragmentId: mainFragment.fragmentId,
  selectedRuleFragmentId: ruleFragment.fragmentId,
  mainSlotText: mainFragment.content,
  ruleSlotText: ruleFragment.content,
}
const currentDraft = {
  ...rawDraft,
  name: `${mainFragment.title} × ${ruleFragment.title}`,
  previewText: `${mainFragment.content}\n${ruleFragment.content}`,
}

const mockBuilder = {
  materials,
  draft: currentDraft,
  rawDraft,
  preview: {
    title: currentDraft.name,
    text: currentDraft.previewText,
    missing: [],
  },
  previewHint: null,
  canCompose: true,
  libraryQuery: "",
  selectedCategory: ALL_CATEGORY_ID,
  categories: [ALL_CATEGORY_ID, mainFragment.meta.category],
  feedback: null,
  filteredMainFragments: materials.mainFragments.slice(0, 3),
  filteredRuleFragments: materials.expressionFragments.slice(0, 3),
  filteredInspirationFragments: materials.inspirationFragments.slice(0, 3),
  resolvedFragments: {
    mainFragment,
    ruleFragment,
    inspirationFragment: null,
  },
  reloadMaterials: vi.fn(),
  setLibraryQuery: vi.fn(),
  setSelectedCategory: vi.fn(),
  selectMainFragment: vi.fn(),
  clearMainFragment: vi.fn(),
  selectRuleFragment: vi.fn(),
  clearRuleFragment: vi.fn(),
  selectInspirationFragment: vi.fn(),
  clearSelectedInspiration: vi.fn(),
  updateMainSlotText: vi.fn(),
  updateRuleSlotText: vi.fn(),
  updateCustomPrompt: vi.fn(),
  copyPreviewText: vi.fn(),
}

vi.mock("@/hooks/use-soul-builder", () => ({
  useSoulBuilder: () => mockBuilder,
}))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

describe("HomePage", () => {
  it("renders header and footer around the builder workbench without breaking drawer flow", async () => {
    const user = userEvent.setup()
    render(<HomePage />)

    expect(screen.getByRole("region", { name: "Soul Builder workbench" })).toBeInTheDocument()
    expect(screen.getAllByText("Agent Soul Editor").length).toBeGreaterThanOrEqual(2)

    await user.click(screen.getAllByRole("button", { name: "Base role" })[0])
    expect(screen.getByRole("dialog", { name: "Choose a base role" })).toBeInTheDocument()
    expect(screen.getAllByText("Agent Soul Editor").length).toBeGreaterThanOrEqual(2)
  })

  it("keeps responsive shell hooks", () => {
    render(<HomePage />)

    expect(screen.getByRole("main")).toHaveClass("site-shell", "overflow-x-clip")
  })

  it("follows the language picked in the shared header", async () => {
    await changeLocale("en-US")
    render(<SoulApp />)
    await screen.findByRole("main")

    document.dispatchEvent(new CustomEvent(LANGUAGE_EVENT, { detail: { lang: "zh-CN" } }))

    await waitFor(() => expect(i18n.language).toBe("zh-CN"))
    await changeLocale("en-US")
  })

  it("switches locale at runtime while preserving the open drawer and authored draft text", async () => {
    const user = userEvent.setup()
    render(<HomePage />)

    await user.click(screen.getAllByRole("button", { name: "Base role" })[0])
    expect(screen.getByRole("dialog", { name: "Choose a base role" })).toBeInTheDocument()
    expect(screen.getByRole("textbox", { name: "Base role slot" })).toHaveValue(mainFragment.content)

    await changeLocale("zh-CN")

    await waitFor(() => {
      expect(screen.getByRole("dialog", { name: "基础角色选择" })).toBeInTheDocument()
    })
    expect(screen.getByRole("textbox", { name: "基础角色插槽" })).toHaveValue(mainFragment.content)
    expect(screen.getByRole("button", { name: "基础角色" })).toHaveAttribute("aria-pressed", "true")
  })
})
