// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Vercel zet VERCEL=1 tijdens de build. Zo blijft de site daar werken tot het domein naar
// Cloudflare is verhuisd (taak 01 in systeem-team-taken). Daarna mag alleen "cloudflare-module"
// overblijven. Haal `nitro` niet weg: buiten Lovable wordt er dan geen server gebouwd.
const preset = process.env.VERCEL ? "vercel" : "cloudflare-module";

export default defineConfig({
  nitro: {
    preset,
    // Vult wrangler.jsonc aan tot .output/server/wrangler.json; `npx wrangler deploy` gebruikt die.
    cloudflare: { nodeCompat: true, deployConfig: true },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
