# Instructies voor AI-agents

<!-- STUDIO-VELORA:BEGIN -->
## Project (Studio Velora)

Onze eigen website, novelawebdesign.nl. studiovelora.nl stuurt hierheen door (`src/server.ts`, en zolang we op Vercel zitten ook `vercel.json`). Stack: TanStack Start (React 19, Vite), Tailwind CSS, shadcn/ui; gebouwd met Lovable. Hosting: nog Vercel, wordt Cloudflare Workers (taak 01 in `systeem-team-taken`). `vite.config.ts` kiest zelf: op Vercel bouwt hij voor Vercel, overal anders voor Cloudflare (`wrangler.jsonc`).

### Commando's
- `bun install`, `bun run dev`, `bun run build`, `bun run lint`

### Waar staat wat
- Pagina's: `src/routes/` (één bestand per route). Begin daar.
- Eigen componenten: `src/components/`.

### Niet lezen tenzij echt nodig (bespaart tokens)
- `src/components/ui/`: ± 46 standaard shadcn-componenten, niet aanpassen
- `src/routeTree.gen.ts`: wordt automatisch gegenereerd
- `bun.lock`, `bun.lockb`, `package-lock.json`: lockfiles
- `public/` en andere afbeeldingen; `node_modules/`, `dist/`, `.output/`

### Regels
- Gekoppeld aan Lovable: geen force push, geen gepushte commits herschrijven, repo nooit hernoemen.
- Grotere wijzigingen in een branch met een PR, niet direct op `main`.
- Geen API-sleutels, wachtwoorden of tokens in de code; die horen in omgevingsvariabelen.
- Teksten op de site zijn Nederlands.
- `netlify.toml` is een oude Netlify-koppeling; opruimen staat als taak 04 in `systeem-team-taken`.
<!-- STUDIO-VELORA:END -->
