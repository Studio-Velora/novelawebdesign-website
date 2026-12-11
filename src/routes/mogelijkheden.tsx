import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BentoFeatures } from "@/components/site/BentoFeatures";
import { Reveal, RevealWords } from "@/components/site/Reveal";
import { SectionLabel } from "@/components/site/Section";
import { RepelText } from "@/components/site/RepelText";
import { SpotlightCard } from "@/components/site/Wow";
import { CATS, IC_COLORS, MOGELIJKHEDEN, type Cat } from "@/lib/mogelijkheden-data";

export const Route = createFileRoute("/mogelijkheden")({
  head: () => ({
    meta: [
      { title: "Mogelijkheden — Novela Webdesign" },
      {
        name: "description",
        content:
          "Alles dat wij kunnen bouwen: van afspraakmodules tot AI chatbots en klantportalen.",
      },
      { property: "og:title", content: "Mogelijkheden — Novela Webdesign" },
      {
        property: "og:description",
        content: "Een overzicht van features die wij toevoegen aan websites en webshops.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.novelawebdesign.nl/mogelijkheden" }],
  }),
  component: Mogelijkheden,
});

function Mogelijkheden() {
  const [activeFilter, setActiveFilter] = useState<Cat>("Alle");
  const [zoek, setZoek] = useState("");

  const q = zoek.trim().toLowerCase();
  const filtered = MOGELIJKHEDEN.filter(
    (m) =>
      (activeFilter === "Alle" || m.cat === activeFilter) &&
      (!q || `${m.title} ${m.desc} ${m.cat} ${m.ex}`.toLowerCase().includes(q)),
  );

  return (
    <article>
      <section className="px-6 pt-40 pb-20 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <SectionLabel>Mogelijkheden</SectionLabel>
          <h1 className="mt-6 font-display text-6xl leading-[1.02] text-ink md:text-[8rem] xl:text-[9rem] 2xl:text-[10rem]">
            <RevealWords text="Alles" /> <RevealWords text="mogelijk." /> <br />
            <span className="italic">
              <RepelText text="Niets" className="text-accent" delay={0.4} />{" "}
              <RepelText text="te" className="text-accent" delay={0.55} />{" "}
              <RepelText text="veel." className="text-accent" delay={0.7} />
            </span>
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-xl text-lg text-ink-soft">
              Van een eenvoudige contactpagina tot een volledig klantportaal met AI. Mis je iets?
              Wij bouwen het op maat.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-16">
        <BentoFeatures />
      </section>

      {/* Filter en zoeken */}
      <section className="px-6 pb-10 lg:px-12">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter op soort">
            {CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                aria-pressed={activeFilter === cat}
                className={`min-h-11 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  activeFilter === cat
                    ? "bg-ink text-background"
                    : "border border-ink/15 text-ink-soft hover:border-ink/40 hover:text-ink"
                }`}
              >
                {cat}
                {cat !== "Alle" && (
                  <span
                    className={`ml-1.5 text-xs ${activeFilter === cat ? "opacity-60" : "opacity-40"}`}
                  >
                    {MOGELIJKHEDEN.filter((m) => m.cat === cat).length}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="w-full lg:max-w-sm">
            <label htmlFor="zoek-mogelijkheid" className="sr-only">
              Zoek een onderdeel
            </label>
            <input
              id="zoek-mogelijkheid"
              type="search"
              value={zoek}
              onChange={(e) => setZoek(e.target.value)}
              placeholder="Zoek een onderdeel, bijv. betalen"
              className="min-h-11 w-full rounded-full border border-ink/15 bg-background px-5 py-2 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft/70 focus:border-accent"
            />
          </div>
        </div>
        <div className="mx-auto mt-4 max-w-[1600px] text-sm text-ink-soft" aria-live="polite">
          {filtered.length} van {MOGELIJKHEDEN.length} onderdelen
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 pb-32 lg:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((m, i) => (
              <motion.div
                key={m.title}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6%" }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-2xl border border-ink/10 bg-surface/40 transition-colors hover:border-accent/40"
              >
                <SpotlightCard
                  tilt
                  className="flex flex-col p-6"
                  innerClassName="flex flex-1 flex-col"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl text-background [&_svg]:h-6 [&_svg]:w-6 ${IC_COLORS[i % IC_COLORS.length]}`}
                  >
                    {m.icon}
                  </div>
                  <div className="mt-4 text-xs uppercase tracking-[0.18em] text-accent">
                    {m.cat}
                  </div>
                  <h3 className="mt-1 font-display text-2xl text-ink">{m.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{m.desc}</p>
                  <div className="mt-4 rounded-xl border border-ink/10 bg-background p-3 text-sm text-ink-soft">
                    <span className="mb-0.5 block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent">
                      Voorbeeld
                    </span>
                    {m.ex}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
          {filtered.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-ink/20 p-10 text-center text-ink-soft">
              Niets gevonden voor “{zoek}”. Staat jouw wens er niet bij? Wij bouwen ook op maat,
              vraag het gerust.
            </div>
          )}
        </div>
      </section>

      <section className="bg-surface px-6 py-32 lg:px-12">
        <div className="mx-auto max-w-[1600px] text-center">
          <h2 className="font-display text-4xl text-ink md:text-6xl">Iets specifieks nodig?</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-soft">
            Vertel ons wat je bedrijf nodig heeft. Wij bouwen het — gewoon zeggen wat het moet doen.
          </p>
          <Link
            to="/offerte"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-sm text-background hover:bg-accent transition-colors"
          >
            Vraag een prijsindicatie aan →
          </Link>
        </div>
      </section>
    </article>
  );
}
