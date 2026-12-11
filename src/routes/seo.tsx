import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal, RevealWords } from "@/components/site/Reveal";
import { RepelText } from "@/components/site/RepelText";
import { SectionLabel } from "@/components/site/Section";
import { SpotlightCard } from "@/components/site/Wow";
import { SoortenUitleg, ZoekDemo } from "@/components/site/SeoDemo";
import { SEO_STEPS } from "@/lib/site-content";

export const Route = createFileRoute("/seo")({
  head: () => ({
    meta: [
      { title: "SEO — Novela Webdesign" },
      {
        name: "description",
        content:
          "Gevonden worden op Google met SEO, GEO en AEO. Zoekwoordenonderzoek, technische SEO en lokale vindbaarheid.",
      },
      { property: "og:title", content: "SEO — Novela Webdesign" },
      {
        property: "og:description",
        content: "Een stevige SEO-basis bij elke website, met opties voor doorgroeien.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.novelawebdesign.nl/seo" }],
  }),
  component: SeoPage,
});

// Dezelfde vijf onderdelen als op de homepage, met een extra regel in gewone taal.
const GEWONE_TAAL: Record<string, { kop: string; hulp: string }> = {
  Zoekwoordenonderzoek: {
    kop: "Uitzoeken waar klanten op zoeken",
    hulp: "Zo schrijven we in de woorden die jouw klanten echt gebruiken.",
  },
  "Technische SEO": {
    kop: "Een snelle, nette website",
    hulp: "Google houdt van sites die vlot laden en goed werken op een telefoon.",
  },
  "Lokale SEO": {
    kop: "Gevonden worden in je eigen buurt",
    hulp: "Je staat op de kaart en klanten in de buurt zien je bedrijf.",
  },
  "GEO & AEO": {
    kop: "Ook gevonden worden door AI",
    hulp: "Zodat ChatGPT en Google je kunnen noemen in hun antwoorden.",
  },
  "Content & meten": {
    kop: "Goede teksten en kijken wat werkt",
    hulp: "We zien hoeveel mensen komen en wat ze doen, en verbeteren daarop.",
  },
};

function SeoPage() {
  return (
    <article>
      <section className="px-6 pb-16 pt-40 lg:px-12 md:pb-24">
        <div className="mx-auto max-w-[1600px]">
          <SectionLabel>Gevonden worden</SectionLabel>
          <h1 className="mt-6 font-display text-6xl leading-[1.02] text-ink md:text-[8rem] xl:text-[9rem] 2xl:text-[10rem]">
            <RevealWords text="Gevonden" /> <br />
            <RevealWords text="worden op" />{" "}
            <span className="italic">
              <RepelText text="Google." className="text-accent" delay={0.6} />
            </span>
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-2xl text-lg text-ink-soft">
              Een mooie website helpt niet als niemand hem ziet.{" "}
              <strong className="text-ink">SEO</strong> is gewoon: ervoor zorgen dat mensen jouw
              bedrijf vinden zodra ze zoeken naar wat jij doet. Zonder dat je per klik betaalt. Bij
              elke website is een stevige basis inbegrepen.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Interactief voorbeeld */}
      <section className="bg-surface px-6 py-20 md:py-32 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <SectionLabel>Zie het zelf</SectionLabel>
          <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] text-ink md:text-6xl">
            Zo ziet jouw bedrijf eruit <span className="italic text-accent">als iemand zoekt.</span>
          </h2>
          <p className="mb-12 mt-5 max-w-2xl text-ink-soft">
            Vul je bedrijfsnaam in en zet onderdelen aan. Je ziet direct hoe het zoekresultaat van
            je bedrijf erdoor verandert.
          </p>
          <ZoekDemo />
        </div>
      </section>

      {/* Uitleg termen */}
      <section className="bg-background px-6 py-20 md:py-32 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <SectionLabel>Zoeken verandert</SectionLabel>
          <h2 className="mt-6 font-display text-4xl leading-[1.05] text-ink md:text-6xl">
            Niet alleen Google. <span className="italic text-accent">Ook AI.</span>
          </h2>
          <p className="mb-12 mt-5 max-w-2xl text-ink-soft">
            Je hoort vaak drie afkortingen: SEO, GEO en AEO. Hier staat in gewone woorden wat ze
            betekenen.
          </p>
          <SoortenUitleg />
        </div>
      </section>

      {/* Wat wij doen */}
      <section className="bg-surface px-6 py-20 md:py-32 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <SectionLabel>Wat wij doen</SectionLabel>
          <h2 className="mt-6 font-display text-4xl leading-[1.05] text-ink md:text-6xl">
            Vijf dingen, <span className="italic text-accent">stap voor stap.</span>
          </h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {SEO_STEPS.map(([n, t, b], i) => {
              const g = GEWONE_TAAL[t];
              return (
                <motion.li
                  key={n}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-8%" }}
                  transition={{ delay: (i % 5) * 0.06, duration: 0.6 }}
                  className="list-none overflow-hidden rounded-2xl border border-ink/10 bg-background transition-colors hover:border-accent/40"
                >
                  <SpotlightCard tilt className="p-6">
                    <div className="font-display text-5xl leading-none text-accent/40">{n}</div>
                    <h3 className="mt-4 font-display text-2xl leading-tight text-ink">
                      {g?.kop ?? t}
                    </h3>
                    <p className="mt-2 text-[15px] leading-snug text-ink-soft">{g?.hulp ?? b}</p>
                    <p className="mt-3 border-t border-ink/10 pt-3 text-[12px] uppercase tracking-[0.06em] text-ink-soft [overflow-wrap:anywhere]">
                      {t}
                    </p>
                  </SpotlightCard>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Inbegrepen / doorgroeien */}
      <section className="bg-background px-6 py-20 md:py-32 lg:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-ink/10 bg-surface/50 p-8 md:p-10">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Inbegrepen
              </div>
              <h3 className="mt-3 font-display text-3xl text-ink md:text-4xl">Bij elke website</h3>
              <ul className="mt-6 space-y-3">
                {[
                  "Technische basis voor vindbaarheid in zoekmachines",
                  "Basisoptimalisatie voor zoekmachines en AI-zoekdiensten",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-3 text-ink">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] text-white">
                      ✓
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-ink/10 bg-background p-8 md:p-10">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-soft">
                Extra
              </div>
              <h3 className="mt-3 font-display text-3xl text-ink md:text-4xl">Verder groeien</h3>
              <ul className="mt-6 space-y-3">
                {[
                  "Doorlopende SEO",
                  "Content en teksten",
                  "Analyses met Google Search Console",
                  "Social ads",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-3 text-ink">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink/25 text-[11px]" />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-ink-soft">
                Wij denken mee over wat past bij jouw doel en budget.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink px-6 py-24 text-background md:py-36 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <h2 className="font-display text-5xl leading-[1.05] md:text-7xl xl:text-8xl">
            Gevonden worden? <br />
            <span className="italic text-accent">Wij helpen.</span>
          </h2>
          <p className="mt-6 max-w-xl text-background/70">
            Vertel ons over je bedrijf en je krijgt een vrijblijvende prijsindicatie.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/offerte"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-9 py-5 text-base font-semibold text-white transition-transform hover:scale-105"
            >
              Vraag een prijsindicatie aan →
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full border border-background/30 px-9 py-5 text-base font-semibold text-background hover:bg-background/10"
            >
              Eerst even praten
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
