import { createFileRoute } from "@tanstack/react-router";
import { Reveal, RevealWords } from "@/components/site/Reveal";
import { RepelText } from "@/components/site/RepelText";
import {
  CountUp,
  JouwBedrijf,
  Schermafdruk,
  VoorAppie,
  VoorNa,
  VoorYalcin,
} from "@/components/site/Cases";
import yalcinShot from "@/assets/cases/yalcin-interieur.jpg";
import appiesShot from "@/assets/cases/appies-kniphof.jpg";
import { SectionLabel } from "@/components/site/Section";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Werk — Novela Webdesign" },
      {
        name: "description",
        content:
          "Een selectie van projecten die wij bouwden voor ondernemers — met branche, technieken, doorlooptijd, investering en resultaat.",
      },
      { property: "og:title", content: "Werk — Novela Webdesign" },
      { property: "og:description", content: "Cases en case studies van Novela Webdesign." },
    ],
    links: [{ rel: "canonical", href: "https://www.novelawebdesign.nl/portfolio" }],
  }),
  component: Portfolio,
});

type Study = {
  initials: string;
  name: string;
  sector: string;
  kpis: { to: number; prefix?: string; suffix?: string; label: string }[];
  url: string;
  voor: React.ReactNode;
  na: React.ReactNode;
  uitdaging: string;
  oplossing: string;
  tech: string[];
};

const STUDIES: Study[] = [
  {
    initials: "YI",
    name: "Yalcin Tapijt & Woninginrichting",
    sector: "Vloeren, gordijnen & tapijt · Den Haag",
    kpis: [
      { to: 9, label: "Dagen live" },
      { to: 3, prefix: "+", label: "Leads per week" },
      { to: 750, prefix: "€", label: "Investering" },
    ],
    url: "Yalcin Tapijt & Woninginrichting",
    voor: <VoorYalcin />,
    na: <Schermafdruk src={yalcinShot} alt="De nieuwe website van Yalcin" />,
    uitdaging:
      "Yalcin werkte puur via mond-tot-mondreclame. Geen website, geen online portfolio — en hij verloor opdrachten aan concurrenten die professioneler oogden op Google.",
    oplossing:
      "Een website met webshop, projectpagina's, een offerteformulier en een eigen beheerpagina, met grote foto's en duidelijke contactmogelijkheden.",
    tech: ["HTML5/CSS3", "JavaScript", "Webshop", "Offerteformulier", "Schema.org", "Google Maps"],
  },
  {
    initials: "AK",
    name: "Appies Kniphof",
    sector: "Dames- en herenkapsalon · Alphen aan den Rijn",
    kpis: [
      { to: 7, label: "Dagen live" },
      { to: 40, prefix: "+", suffix: "%", label: "Meer boekingen" },
      { to: 750, prefix: "€", label: "Investering" },
    ],
    url: "Appies Kniphof",
    voor: <VoorAppie />,
    na: <Schermafdruk src={appiesShot} alt="De nieuwe website van Appie's Kniphof" />,
    uitdaging:
      "Appie wilde stoppen met visitekaartjes en losse WhatsApp-boekingen. Klanten konden hem niet vinden op Google; Instagram trok bezoekers maar converteerde niet.",
    oplossing:
      "Een strakke één-pagina-site met een eigen afspraakmodule, openingstijden, het team, beoordelingen en een kaart. Zo boeken klanten in een paar tikken.",
    tech: ["HTML5/CSS3", "JavaScript", "Afspraakmodule", "Google Maps", "Schema.org"],
  },
];

function Portfolio() {
  return (
    <article>
      <section className="px-6 pt-40 pb-16 lg:px-12 md:pb-24">
        <div className="mx-auto max-w-[1600px]">
          <SectionLabel>Werk</SectionLabel>
          <h1 className="mt-6 font-display text-6xl leading-[1.02] text-ink md:text-[8rem] xl:text-[9rem] 2xl:text-[10rem]">
            <RevealWords text="Websites die" /> <br />
            <span className="italic">
              <RepelText text="resultaat" className="text-accent" delay={0.45} />
            </span>{" "}
            <RevealWords text="leveren." />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-xl text-lg text-ink-soft">
              Elk project begint met een goed gesprek en eindigt met een website die echt werkt. Per
              ondernemer: wat wij bouwden, hoe lang het duurde, wat het kostte en wat het opleverde.
            </p>
          </Reveal>
        </div>
      </section>

      {STUDIES.map((s, i) => (
        <section
          key={s.name}
          className={`px-6 py-20 md:py-32 lg:px-12 ${i % 2 ? "bg-background" : "bg-surface"}`}
        >
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <div className="text-sm uppercase tracking-[0.2em] text-ink-soft">{s.sector}</div>
              <h2 className="mt-3 font-display text-4xl md:text-6xl xl:text-7xl leading-[1.02] text-ink">
                {s.name}
              </h2>
            </Reveal>

            <div
              className={`mt-10 grid items-start gap-12 md:mt-16 lg:gap-16 ${
                i % 2 ? "lg:grid-cols-[1fr_1.45fr]" : "lg:grid-cols-[1.45fr_1fr]"
              }`}
            >
              <div className={`min-w-0 ${i % 2 ? "lg:order-2" : ""}`}>
                <VoorNa url={s.url} voor={s.voor} na={s.na} />
              </div>

              <div className="min-w-0">
                <div className="grid grid-cols-3 gap-4 border-b border-ink/10 pb-8">
                  {s.kpis.map((k) => (
                    <div key={k.label}>
                      <div className="font-display text-4xl text-accent md:text-6xl">
                        <CountUp to={k.to} prefix={k.prefix} suffix={k.suffix} />
                      </div>
                      <div className="mt-1 text-xs uppercase tracking-[0.2em] text-ink-soft">
                        {k.label}
                      </div>
                    </div>
                  ))}
                </div>
                <Reveal className="mt-8">
                  <h3 className="font-display text-2xl text-ink">De uitdaging</h3>
                  <p className="mt-2 text-ink-soft">{s.uitdaging}</p>
                </Reveal>
                <Reveal className="mt-8" delay={0.1}>
                  <h3 className="font-display text-2xl text-ink">De oplossing</h3>
                  <p className="mt-2 text-ink-soft">{s.oplossing}</p>
                </Reveal>
                <div className="mt-8 flex flex-wrap gap-2">
                  {s.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-ink/15 bg-background px-3 py-1.5 text-xs text-ink"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <JouwBedrijf />
    </article>
  );
}
