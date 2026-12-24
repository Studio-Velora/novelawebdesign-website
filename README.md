# Novela Webdesign

Onze eigen website, novelawebdesign.nl. studiovelora.nl stuurt hierheen door (`src/server.ts`).

| | |
|---|---|
| Soort | Eigen site |
| Gebouwd met | Lovable, daarna afgewerkt in code |
| Stack | TanStack Start (React 19, Vite), Tailwind CSS, shadcn/ui |
| Hosting | Nog Vercel, wordt Cloudflare Workers (taak 01 in `systeem-team-taken`). `vite.config.ts` kiest zelf: op Vercel bouwt hij voor Vercel, overal anders voor Cloudflare. |
| Package manager | bun |

## Lokaal draaien

```bash
bun install
bun run dev
```

Bouwen: `bun run build` (voor Cloudflare; met `VERCEL=1` ervoor zoals Vercel het doet).
Daarna lokaal draaien zoals op Cloudflare: `npx wrangler dev -c .output/server/wrangler.json`.

## Waar staat wat

- `src/routes/`: de pagina's, één bestand per route
- `src/components/`: eigen componenten (`src/components/ui/` zijn standaard shadcn-componenten)
- `public/`: afbeeldingen en andere statische bestanden

`netlify.toml` is een oude Netlify-koppeling; opruimen staat als taak 04 in `systeem-team-taken`.

Handboek voor het hele bouwproces: repo `Studio-Velora/systeem-website-bouw-proces`. Openstaande teamtaken: `Studio-Velora/systeem-team-taken`.
