import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { Reveal, RevealWords } from "@/components/site/Reveal";
import { RepelText } from "@/components/site/RepelText";
import { SectionLabel } from "@/components/site/Section";
import { Configurator } from "@/components/site/Configurator";

const HeroWebGL = lazy(() =>
  import("@/components/site/HeroWebGL").then((m) => ({ default: m.HeroWebGL })),
);

export const Route = createFileRoute("/mogelijkheden-v2")({
  head: () => ({
    meta: [
      { title: "Mogelijkheden (versie 2) — Novela Webdesign" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: MogelijkhedenV2,
});

function MogelijkhedenV2() {
  return (
    <article>
      <section className="relative overflow-hidden px-6 pb-16 pt-36 lg:px-12 lg:pb-24 lg:pt-44">
        <div className="absolute inset-0">
          <Suspense fallback={null}>
            <HeroWebGL level={4} />
          </Suspense>
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="relative mx-auto max-w-[1600px]">
          <SectionLabel>Mogelijkheden</SectionLabel>
          <h1 className="mt-6 font-display text-6xl leading-[1.02] text-ink md:text-[7rem] xl:text-[8.5rem]">
            <RevealWords text="Stel je website samen." /> <br />
            <span className="italic">
              <RepelText text="Zie" className="text-accent" delay={0.5} />{" "}
              <RepelText text="meteen" className="text-accent" delay={0.65} />{" "}
              <RepelText text="wat" className="text-accent" delay={0.8} />{" "}
              <RepelText text="je" className="text-accent" delay={0.9} />{" "}
              <RepelText text="krijgt." className="text-accent" delay={1} />
            </span>
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-xl text-lg text-ink-soft">
              In een paar korte stappen kies je wat jouw website moet kunnen. Je ziet direct hoe
              jouw website eruitziet. Je kunt niets fout doen en niets is definitief.
            </p>
          </Reveal>
          <Reveal delay={0.45}>
            <ol className="mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
              {[
                ["1", "Kies je soort bedrijf", "Wij zetten handige onderdelen alvast aan."],
                ["2", "Pas het aan", "Zet aan wat je wilt, haal weg wat niet past."],
                ["3", "Vraag een prijsindicatie", "Je keuzes gaan automatisch mee."],
              ].map(([n, t, d]) => (
                <li key={n} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm text-background">
                    {n}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{t}</span>
                    <span className="block text-sm text-ink-soft">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <Configurator />

      <section className="bg-ink px-6 py-24 text-background md:py-32 lg:px-12">
        <div className="mx-auto max-w-[1600px] text-center">
          <h2 className="font-display text-4xl md:text-6xl">
            Staat jouw wens er niet bij?{" "}
            <span className="italic text-accent">Wij bouwen op maat.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-background/70">
            Vertel ons wat je bedrijf nodig heeft. Wij denken mee en geven je een prijsindicatie.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/offerte"
              className="rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white transition-transform hover:scale-105"
            >
              Vraag een prijsindicatie aan →
            </Link>
            <Link
              to="/mogelijkheden"
              className="rounded-full border border-background/30 px-8 py-4 text-sm font-semibold text-background hover:bg-background/10"
            >
              Bekijk de lijst
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
