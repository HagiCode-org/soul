import { fileURLToPath } from "node:url"

import react from "@astrojs/react"
import { hagilight, hagilightFavicon } from "@hagicode/hagilight/integration"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"

export default defineConfig({
  site: "https://soul.hagicode.com",
  output: "static",
  integrations: [react(), hagilightFavicon(), hagilight({ analytics: { posthog: { enabled: false } } })],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },
})
