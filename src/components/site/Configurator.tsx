import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { I, MOGELIJKHEDEN, type Mog } from "@/lib/mogelijkheden-data";

/* Let op: styles.css dwingt de lettergrootte van main p/a/li/button/label af.
   De mockup gebruikt daarom alleen div/span, geschaald met cqw (container-eenheden). */

const START = ["Afspraakmodule", "Reviews tonen", "WhatsApp-knop"];
const ZWEVEND = new Set(["WhatsApp-knop", "Live chat", "AI chatbot"]);

function Kaart({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="h-full rounded-[2.2cqw] border border-black/[0.06] bg-white p-[2.4cqw] shadow-[0_1.2cqw_3cqw_-1.6cqw_rgba(60,30,10,0.25)]">
      <span className="mb-[1.4cqw] block text-[1.45cqw] font-semibold uppercase tracking-[0.14em] text-[#E94F37]">
        {label}
      </span>
      {children}
    </div>
  );
}

const Balk = ({ w, o = 0.12 }: { w: string; o?: number }) => (
  <span className="block h-[1.5cqw] rounded-full bg-black" style={{ width: w, opacity: o }} />
);

const MODULES: Record<string, () => ReactNode> = {
  Afspraakmodule: () => (
    <Kaart label="Afspraak">
      <span className="grid grid-cols-2 gap-[1.1cqw]">
        {["09:30", "10:15", "11:00", "14:30"].map((t, i) => (
          <span
            key={t}
            className={`rounded-[1cqw] py-[1.1cqw] text-center text-[1.8cqw] ${
              i === 1 ? "bg-[#1E1712] text-white" : "bg-black/[0.05]"
            }`}
          >
            {t}
          </span>
        ))}
      </span>
    </Kaart>
  ),
  "Online reserveringen": () => (
    <Kaart label="Reserveren">
      <span className="block text-[2cqw] font-semibold">Tafel voor 2 · vr 19:00</span>
      <span className="mt-[1.4cqw] block w-fit rounded-full bg-[#E94F37] px-[2.4cqw] py-[1cqw] text-[1.7cqw] text-white">
        Bevestigen
      </span>
    </Kaart>
  ),
  "Reviews tonen": () => (
    <Kaart label="Klanten over ons">
      <span className="block text-[2.6cqw] tracking-[0.15em] text-[#F2A33A]">★★★★★</span>
      <span className="mt-[1.2cqw] block space-y-[1cqw]">
        <Balk w="92%" />
        <Balk w="64%" />
      </span>
    </Kaart>
  ),
  "Google Maps": () => (
    <Kaart label="Vind ons">
      <span className="relative block h-[11cqw] overflow-hidden rounded-[1.2cqw] bg-[#E8EFE3] [background-image:linear-gradient(rgba(0,0,0,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.07)_1px,transparent_1px)] [background-size:3cqw_3cqw]">
        <span className="absolute left-[46%] top-[30%] h-[3.2cqw] w-[3.2cqw] rounded-full border-[0.7cqw] border-white bg-[#E94F37] shadow" />
      </span>
    </Kaart>
  ),
  Webshop: () => (
    <Kaart label="Webshop">
      <span className="grid grid-cols-2 gap-[1.4cqw]">
        {["€29", "€45"].map((p, i) => (
          <span key={p} className="block">
            <span
              className="block h-[8cqw] rounded-[1.1cqw]"
              style={{
                background: i
                  ? "linear-gradient(145deg,#2D6C9C,#12344D)"
                  : "linear-gradient(145deg,#F0C987,#D9822B)",
              }}
            />
            <span className="mt-[0.8cqw] flex items-center justify-between text-[1.7cqw]">
              <span className="font-semibold">{p}</span>
              <span className="text-[#E94F37]">+ mandje</span>
            </span>
          </span>
        ))}
      </span>
    </Kaart>
  ),
  "iDEAL & online betalen": () => (
    <Kaart label="Afrekenen">
      <span className="flex flex-wrap gap-[1.1cqw]">
        {["iDEAL", "Creditcard", "Wero"].map((x) => (
          <span
            key={x}
            className="rounded-full border border-black/15 px-[2cqw] py-[0.9cqw] text-[1.7cqw]"
          >
            {x}
          </span>
        ))}
      </span>
    </Kaart>
  ),
  Factuurmodule: () => (
    <Kaart label="Factuur">
      <span className="flex items-center justify-between text-[1.8cqw]">
        <span>Factuur 2026-014</span>
        <span className="rounded-full bg-[#DDF3E4] px-[1.6cqw] py-[0.5cqw] text-[1.5cqw] text-[#1F7A3E]">
          Betaald ✓
        </span>
      </span>
    </Kaart>
  ),
  "Geautomatiseerde e-mails": () => (
    <Kaart label="Automatisch">
      <span className="flex items-center gap-[1.4cqw] text-[1.9cqw]">
        <span className="text-[2.6cqw]">✉</span> Bevestiging verstuurd ✓
      </span>
    </Kaart>
  ),
  Analytics: () => (
    <Kaart label="Bezoekers">
      <span className="flex h-[9cqw] items-end gap-[1cqw]">
        {[30, 45, 38, 62, 55, 80, 94].map((h, i) => (
          <motion.span
            key={i}
            className="flex-1 rounded-t-[0.6cqw] bg-[#E94F37]"
            initial={{ height: 0 }}
            animate={{ height: `${h}%` }}
            transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
            style={{ opacity: 0.35 + i * 0.1 }}
          />
        ))}
      </span>
    </Kaart>
  ),
  Nieuwsbrief: () => (
    <Kaart label="Nieuwsbrief">
      <span className="flex gap-[1.2cqw]">
        <span className="flex-1 rounded-full border border-black/15 px-[2cqw] py-[1cqw] text-[1.6cqw] text-black/40">
          jouw@email.nl
        </span>
        <span className="rounded-full bg-[#1E1712] px-[2cqw] py-[1cqw] text-[1.6cqw] text-white">
          Aanmelden
        </span>
      </span>
    </Kaart>
  ),
  "AI-vindbaarheid (GEO)": () => (
    <Kaart label="Gevonden in AI">
      <span className="flex items-start gap-[1.2cqw]">
        <span className="text-[2.4cqw] text-[#7C5CE0]">✦</span>
        <span className="block flex-1 space-y-[1cqw]">
          <Balk w="100%" />
          <Balk w="78%" />
        </span>
      </span>
    </Kaart>
  ),
  "API koppelingen": () => (
    <Kaart label="Koppelingen">
      <span className="flex items-center justify-between text-[1.6cqw]">
        {["Website", "CRM", "Boekhouding"].map((x, i) => (
          <span key={x} className="flex items-center gap-[0.8cqw]">
            <span className="rounded-full bg-black/[0.06] px-[1.6cqw] py-[0.8cqw]">{x}</span>
            {i < 2 && <span className="text-[#E94F37]">⇄</span>}
          </span>
        ))}
      </span>
    </Kaart>
  ),
  "CMS — zelf aanpassen": () => (
    <Kaart label="Zelf aanpassen">
      <span className="flex items-center gap-[1cqw] text-[1.7cqw]">
        <span className="rounded bg-black/[0.07] px-[1.2cqw] py-[0.4cqw] font-bold">B</span>
        <span className="rounded bg-black/[0.07] px-[1.2cqw] py-[0.4cqw] italic">I</span>
        <span className="ml-[1cqw]">Nieuwe tekst</span>
        <motion.span
          className="h-[2.2cqw] w-[0.3cqw] bg-[#E94F37]"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      </span>
    </Kaart>
  ),
  "Blog & nieuws": () => (
    <Kaart label="Nieuws">
      {["12 mrt", "02 mrt"].map((d) => (
        <span key={d} className="mb-[1cqw] flex items-center gap-[1.6cqw] last:mb-0">
          <span className="text-[1.5cqw] text-black/45">{d}</span>
          <Balk w="60%" o={0.18} />
        </span>
      ))}
    </Kaart>
  ),
  Klantportaal: () => (
    <Kaart label="Mijn omgeving">
      {["Offerte.pdf", "Planning"].map((x) => (
        <span
          key={x}
          className="mb-[0.9cqw] flex items-center gap-[1.2cqw] text-[1.8cqw] last:mb-0"
        >
          <span className="h-[2.4cqw] w-[2.4cqw] rounded bg-[#E94F37]/20" /> {x}
        </span>
      ))}
    </Kaart>
  ),
  Loginomgeving: () => (
    <Kaart label="Inloggen">
      <span className="block space-y-[1cqw]">
        <span className="block rounded-[0.9cqw] border border-black/15 px-[1.6cqw] py-[1cqw] text-[1.5cqw] text-black/40">
          E-mail
        </span>
        <span className="block rounded-[0.9cqw] border border-black/15 px-[1.6cqw] py-[1cqw] text-[1.5cqw] text-black/40">
          Wachtwoord
        </span>
      </span>
    </Kaart>
  ),
  "Admin dashboard": () => (
    <Kaart label="Overzicht">
      <span className="grid grid-cols-3 gap-[1cqw] text-center">
        {[
          ["12", "nieuw"],
          ["48", "boekingen"],
          ["3", "open"],
        ].map(([n, l]) => (
          <span key={l} className="rounded-[1cqw] bg-black/[0.05] py-[1cqw]">
            <span className="block font-display text-[3cqw]">{n}</span>
            <span className="block text-[1.3cqw] text-black/50">{l}</span>
          </span>
        ))}
      </span>
    </Kaart>
  ),
  "Meertalige website": () => (
    <Kaart label="Talen">
      <span className="flex gap-[1.1cqw]">
        {["NL", "EN", "DE"].map((x, i) => (
          <span
            key={x}
            className={`rounded-full px-[2.2cqw] py-[0.9cqw] text-[1.7cqw] ${
              i === 0 ? "bg-[#1E1712] text-white" : "border border-black/15"
            }`}
          >
            {x}
          </span>
        ))}
      </span>
    </Kaart>
  ),
};

function LiveSite({
  naam,
  gekozen,
  laatste,
}: {
  naam: string;
  gekozen: Set<string>;
  laatste: string | null;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const getoond = naam.trim() || "Jouw bedrijf";
  const slug =
    getoond
      .normalize("NFD")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "") || "jouwbedrijf";
  const has = (t: string) => gekozen.has(t);

  const cta = has("Afspraakmodule")
    ? "Afspraak maken →"
    : has("Online reserveringen")
      ? "Reserveer een tafel →"
      : has("Webshop")
        ? "Bekijk de winkel →"
        : "Neem contact op →";

  const modules = MOGELIJKHEDEN.filter(
    (m) => gekozen.has(m.title) && !ZWEVEND.has(m.title) && MODULES[m.title],
  );
  const zwevend = MOGELIJKHEDEN.filter((m) => gekozen.has(m.title) && ZWEVEND.has(m.title));

  // scroll mee naar het nieuwste onderdeel
  const aantal = useRef(modules.length);
  useEffect(() => {
    if (modules.length > aantal.current) {
      scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
    }
    aantal.current = modules.length;
  }, [modules.length]);

  return (
    <div className="overflow-hidden rounded-[22px] border border-ink/10 bg-white shadow-[0_50px_100px_-35px_rgba(60,20,10,0.5)]">
      <div className="flex items-center gap-2 border-b border-black/5 bg-[#F6F1EA] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <div className="mx-auto w-[58%] truncate rounded-md bg-white px-3 py-1 text-center text-[11px] text-black/55">
          {slug}.nl
        </div>
        <span className="rounded bg-black/5 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-black/55">
          Voorbeeld
        </span>
      </div>

      <div className="relative aspect-[16/11] bg-[#FBF7F1] lg:aspect-[5/4] text-[#1E1712] [container-type:inline-size] ">
        <div
          ref={scroller}
          data-lenis-prevent
          className="absolute inset-0 overflow-y-auto overscroll-contain"
        >
          {/* kop */}
          <div className="flex items-center justify-between px-[4cqw] pt-[3cqw]">
            <span className="flex items-center gap-[1.4cqw] font-display text-[3.4cqw]">
              <span className="h-[2.4cqw] w-[2.4cqw] rounded-full bg-[#E94F37]" />
              <span className="max-w-[40cqw] truncate">{getoond}</span>
            </span>
            <span className="flex items-center gap-[2.4cqw] text-[1.7cqw] text-black/60">
              <span>Home</span>
              {has("Webshop") && <span>Shop</span>}
              {has("Blog & nieuws") && <span>Blog</span>}
              <span>Contact</span>
              {has("Meertalige website") && (
                <span className="rounded-full border border-black/20 px-[1.4cqw] py-[0.3cqw]">
                  NL ▾
                </span>
              )}
              {(has("Loginomgeving") || has("Klantportaal")) && (
                <span className="rounded-full bg-[#1E1712] px-[1.8cqw] py-[0.6cqw] text-white">
                  Inloggen
                </span>
              )}
            </span>
          </div>

          {/* hero */}
          <div className="px-[4cqw] pb-[3cqw] pt-[5cqw]">
            <div className="font-display text-[7.4cqw] leading-[1.02] [overflow-wrap:anywhere]">
              Welkom bij <span className="italic text-[#E94F37]">{getoond}.</span>
            </div>
            <motion.span
              key={cta}
              initial={{ scale: 0.9, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-[3cqw] block w-fit rounded-full bg-[#E94F37] px-[3.4cqw] py-[1.5cqw] text-[2cqw] font-semibold text-white"
            >
              {cta}
            </motion.span>
          </div>

          {/* onderdelen */}
          <div className="grid grid-cols-2 gap-[2cqw] px-[4cqw] pb-[14cqw]">
            <AnimatePresence mode="popLayout">
              {modules.map((m) => (
                <motion.div
                  key={m.title}
                  layout
                  initial={{ opacity: 0, scale: 0.82, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className={`min-w-0 rounded-[2.2cqw] transition-shadow duration-500 ${
                    laatste === m.title ? "shadow-[0_0_0_0.5cqw_rgba(233,79,55,0.75)]" : ""
                  }`}
                >
                  {MODULES[m.title]()}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {modules.length === 0 && (
            <div className="px-[4cqw] pb-[10cqw] text-[2cqw] text-black/45">
              Kies links een onderdeel en zie het hier verschijnen.
            </div>
          )}
        </div>

        {/* zwevende knoppen */}
        <div className="pointer-events-none absolute bottom-[3cqw] right-[3cqw] flex flex-col items-end gap-[1.6cqw]">
          <AnimatePresence>
            {zwevend
              .filter((m) => m.title !== "WhatsApp-knop")
              .map((m) => (
                <motion.span
                  key={m.title}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className={`block rounded-[2cqw] px-[2.4cqw] py-[1.4cqw] text-[1.7cqw] shadow-[0_1.4cqw_3cqw_-1cqw_rgba(0,0,0,0.4)] ${
                    m.title === "AI chatbot" ? "bg-[#1E1712] text-white" : "bg-white"
                  }`}
                >
                  {m.title === "AI chatbot"
                    ? "✦ Vraag het onze assistent"
                    : "● Hoi! Kan ik helpen?"}
                </motion.span>
              ))}
            {has("WhatsApp-knop") && (
              <motion.span
                key="wa"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{ type: "spring", stiffness: 380, damping: 18 }}
                className="flex h-[8cqw] w-[8cqw] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_1.4cqw_3cqw_-1cqw_rgba(0,0,0,0.45)] [&_svg]:h-[4.4cqw] [&_svg]:w-[4.4cqw]"
              >
                {I.whatsapp}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

const UITLEG: Record<string, { naam: string; uitleg: string }> = {
  Afspraakmodule: {
    naam: "Online afspraken",
    uitleg: "Klanten kiezen zelf een tijdstip. Jij hoeft niet meer te bellen.",
  },
  "Online reserveringen": {
    naam: "Reserveren",
    uitleg: "Gasten reserveren online een tafel of plek.",
  },
  "WhatsApp-knop": { naam: "WhatsApp-knop", uitleg: "Eén tik en een klant stuurt je een appje." },
  "Live chat": {
    naam: "Chatten met bezoekers",
    uitleg: "Je beantwoordt vragen terwijl iemand op je site zit.",
  },
  "AI chatbot": {
    naam: "Slimme assistent",
    uitleg: "Beantwoordt veelgestelde vragen, ook 's nachts.",
  },
  "Reviews tonen": {
    naam: "Beoordelingen laten zien",
    uitleg: "Je beste Google-reviews staan vanzelf op je site.",
  },
  "Google Maps": {
    naam: "Kaart met route",
    uitleg: "Klanten vinden je adres en plannen zo de route.",
  },
  Webshop: {
    naam: "Producten online verkopen",
    uitleg: "Een winkel op je site, met winkelmandje.",
  },
  "iDEAL & online betalen": {
    naam: "Online betalen",
    uitleg: "Klanten betalen direct, bijvoorbeeld met iDEAL.",
  },
  Factuurmodule: {
    naam: "Automatische facturen",
    uitleg: "Na een betaling krijgt je klant meteen een factuur.",
  },
  "Geautomatiseerde e-mails": {
    naam: "Automatische mailtjes",
    uitleg: "Bevestigingen en herinneringen gaan vanzelf de deur uit.",
  },
  Analytics: {
    naam: "Zien wie je site bezoekt",
    uitleg: "Je ziet hoeveel mensen komen en wat ze bekijken.",
  },
  Nieuwsbrief: {
    naam: "Nieuwsbrief",
    uitleg: "Bezoekers laten hun e-mail achter, zodat jij ze kunt mailen.",
  },
  "AI-vindbaarheid (GEO)": {
    naam: "Gevonden worden in ChatGPT",
    uitleg: "Zodat ook mensen die aan AI vragen stellen jou tegenkomen.",
  },
  "API koppelingen": {
    naam: "Koppelen met andere programma's",
    uitleg: "Je site praat met bijvoorbeeld je boekhouding of kassa.",
  },
  "CMS — zelf aanpassen": {
    naam: "Zelf teksten aanpassen",
    uitleg: "Je wijzigt zelf teksten en foto's, zonder te programmeren.",
  },
  "Blog & nieuws": {
    naam: "Nieuwsberichten plaatsen",
    uitleg: "Deel nieuws en tips. Goed voor je vindbaarheid.",
  },
  Klantportaal: {
    naam: "Persoonlijke klantomgeving",
    uitleg: "Klanten zien hun eigen documenten en afspraken.",
  },
  Loginomgeving: {
    naam: "Inloggen voor klanten",
    uitleg: "Een beveiligd deel van je site voor ingelogde mensen.",
  },
  "Admin dashboard": {
    naam: "Beheerpaneel",
    uitleg: "Eén overzicht waar je alles van je site beheert.",
  },
  "Meertalige website": {
    naam: "Meerdere talen",
    uitleg: "Je site in bijvoorbeeld Nederlands en Engels.",
  },
};
const naamVan = (t: string) => UITLEG[t]?.naam ?? t;

const PRESETS: { naam: string; uitleg: string; keuzes: string[] }[] = [
  {
    naam: "Kapper of salon",
    uitleg: "Afspraken, reviews en je adres.",
    keuzes: [
      "Afspraakmodule",
      "WhatsApp-knop",
      "Reviews tonen",
      "Google Maps",
      "Geautomatiseerde e-mails",
    ],
  },
  {
    naam: "Restaurant of horeca",
    uitleg: "Reserveren, route en beoordelingen.",
    keuzes: ["Online reserveringen", "Google Maps", "Reviews tonen", "WhatsApp-knop"],
  },
  {
    naam: "Webshop",
    uitleg: "Verkopen, betalen en facturen.",
    keuzes: [
      "Webshop",
      "iDEAL & online betalen",
      "Factuurmodule",
      "Geautomatiseerde e-mails",
      "Reviews tonen",
    ],
  },
  {
    naam: "Aannemer of dienstverlener",
    uitleg: "Gevonden worden en contact leggen.",
    keuzes: [
      "WhatsApp-knop",
      "Reviews tonen",
      "Google Maps",
      "Blog & nieuws",
      "CMS — zelf aanpassen",
    ],
  },
  { naam: "Ik begin liever zelf", uitleg: "Je kiest alles zelf, stap voor stap.", keuzes: [] },
];

const STAPPEN: { kort: string; vraag: string; hulp: string; cat: Mog["cat"] }[] = [
  {
    kort: "Contact",
    vraag: "Hoe nemen klanten contact met je op?",
    hulp: "Kies wat bij jouw bedrijf past. Niets is verplicht.",
    cat: "Klantcontact",
  },
  {
    kort: "Verkopen",
    vraag: "Wil je online iets verkopen of laten betalen?",
    hulp: "Heb je geen winkel? Dan sla je deze stap gewoon over.",
    cat: "Verkoop & betalen",
  },
  {
    kort: "Automatisch",
    vraag: "Wat mag je website voor je regelen?",
    hulp: "Dit scheelt je later tijd. Kies wat je handig lijkt.",
    cat: "Automatisering",
  },
  {
    kort: "Beheer",
    vraag: "Wat wil je zelf kunnen doen op je site?",
    hulp: "Bijvoorbeeld een tekst aanpassen of nieuws plaatsen.",
    cat: "Beheer & content",
  },
];
const TOTAAL = STAPPEN.length + 2; // start + 4 vragen + overzicht

export function Configurator() {
  const [gekozen, setGekozen] = useState<Set<string>>(() => new Set(PRESETS[0].keuzes));
  const [naam, setNaam] = useState("");
  const [stap, setStap] = useState(0);
  const [laatste, setLaatste] = useState<string | null>(null);
  const kaartRef = useRef<HTMLDivElement>(null);
  const eerste = useRef(true);

  useEffect(() => {
    if (eerste.current) {
      eerste.current = false;
      return;
    }
    const el = kaartRef.current;
    if (!el) return;
    const offset = window.innerWidth < 1024 ? 395 : 130;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - offset,
      behavior: "smooth",
    });
  }, [stap]);

  const lijst = MOGELIJKHEDEN.filter((m) => gekozen.has(m.title));

  function wissel(t: string) {
    setGekozen((cur) => {
      const n = new Set(cur);
      if (n.has(t)) n.delete(t);
      else n.add(t);
      return n;
    });
    setLaatste(t);
  }

  function kiesPreset(keuzes: string[]) {
    setGekozen(new Set(keuzes));
    setLaatste(null);
    setStap(1);
  }

  const gewenst = lijst.map((m) => m.title).join(",");
  const groep = stap >= 1 && stap <= STAPPEN.length ? STAPPEN[stap - 1] : null;
  const items = groep ? MOGELIJKHEDEN.filter((m) => m.cat === groep.cat) : [];

  return (
    <section className="px-6 pb-28 pt-6 lg:px-12">
      <div className="mx-auto grid max-w-[1600px] gap-8 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        {/* live voorbeeld: op de telefoon bovenaan en blijft staan */}
        <div className="sticky top-[4.6rem] z-30 order-1 -mx-2 self-start bg-background px-2 pb-3 lg:top-28 lg:order-2 lg:mx-0 lg:bg-transparent lg:px-0 lg:pb-0">
          <LiveSite naam={naam} gekozen={gekozen} laatste={laatste} />
          <div className="mt-3 min-h-[1.6rem] text-center text-sm text-ink-soft" aria-live="polite">
            {laatste && gekozen.has(laatste) ? (
              <>
                Net toegevoegd: <span className="font-semibold text-ink">{naamVan(laatste)}</span>
              </>
            ) : laatste ? (
              <>
                Weggehaald: <span className="font-semibold text-ink">{naamVan(laatste)}</span>
              </>
            ) : (
              "Dit is een eerste indruk van jouw website."
            )}
          </div>
        </div>

        <div ref={kaartRef} className="order-2 min-w-0 lg:order-1">
          {/* voortgang */}
          <div className="flex items-center justify-between gap-4 text-sm text-ink-soft">
            <span className="font-semibold uppercase tracking-[0.16em]">
              {stap === TOTAAL - 1 ? "Overzicht" : `Stap ${stap + 1} van ${TOTAAL - 1}`}
            </span>
            <span className="tabular-nums">
              {lijst.length} {lijst.length === 1 ? "onderdeel" : "onderdelen"} gekozen
            </span>
          </div>
          <div className="mt-3 flex gap-1.5" aria-hidden>
            {Array.from({ length: TOTAAL }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
                  i <= stap ? "bg-accent" : "bg-ink/10"
                }`}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={stap}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-8"
            >
              {stap === 0 && (
                <>
                  <h2 className="font-display text-4xl leading-[1.05] text-ink md:text-5xl">
                    Wat voor bedrijf heb je?
                  </h2>
                  <p className="mt-3 max-w-lg text-ink-soft">
                    Kies het dichtstbijzijnde. Wij zetten alvast een paar handige onderdelen aan. Je
                    past alles daarna zelf aan.
                  </p>
                  <label htmlFor="cfg-naam" className="mt-7 block text-base text-ink-soft">
                    Hoe heet je bedrijf? (mag leeg)
                  </label>
                  <input
                    id="cfg-naam"
                    value={naam}
                    maxLength={26}
                    onChange={(e) => setNaam(e.target.value)}
                    placeholder="Bijv. Kapsalon Mila"
                    autoComplete="organization"
                    className="mt-2 min-h-12 w-full max-w-md rounded-2xl border border-ink/15 bg-background px-5 py-3 text-ink outline-none transition-colors placeholder:text-ink-soft/60 focus:border-accent"
                  />
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {PRESETS.map((p) => (
                      <motion.button
                        key={p.naam}
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => kiesPreset(p.keuzes)}
                        className="rounded-2xl border border-ink/15 bg-background p-5 text-left transition-colors hover:border-accent hover:bg-accent/5"
                      >
                        <span className="block font-display text-2xl text-ink">{p.naam}</span>
                        <span className="mt-1 block text-sm text-ink-soft">{p.uitleg}</span>
                      </motion.button>
                    ))}
                  </div>
                </>
              )}

              {groep && (
                <>
                  <h2 className="font-display text-4xl leading-[1.05] text-ink md:text-5xl">
                    {groep.vraag}
                  </h2>
                  <p className="mt-3 max-w-lg text-ink-soft">{groep.hulp}</p>
                  <div className="mt-7 space-y-3">
                    {items.map((m) => {
                      const actief = gekozen.has(m.title);
                      const u = UITLEG[m.title];
                      return (
                        <motion.button
                          key={m.title}
                          type="button"
                          aria-pressed={actief}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => wissel(m.title)}
                          className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors ${
                            actief
                              ? "border-ink bg-ink text-background"
                              : "border-ink/15 bg-background hover:border-accent"
                          }`}
                        >
                          <span
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl [&_svg]:h-6 [&_svg]:w-6 ${
                              actief ? "bg-accent text-white" : "bg-ink/5 text-ink"
                            }`}
                          >
                            {m.icon}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-xl leading-tight">
                              {u?.naam ?? m.title}
                            </span>
                            <span
                              className={`mt-0.5 block text-sm leading-snug ${
                                actief ? "text-background/75" : "text-ink-soft"
                              }`}
                            >
                              {u?.uitleg ?? m.desc}
                            </span>
                          </span>
                          <span
                            aria-hidden
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm ${
                              actief ? "border-accent bg-accent text-white" : "border-ink/25"
                            }`}
                          >
                            {actief ? "✓" : ""}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </>
              )}

              {stap === TOTAAL - 1 && (
                <>
                  <h2 className="font-display text-4xl leading-[1.05] text-ink md:text-5xl">
                    {lijst.length > 0 ? "Dit komt op jouw website." : "Je hebt nog niets gekozen."}
                  </h2>
                  <p className="mt-3 max-w-lg text-ink-soft">
                    {lijst.length > 0
                      ? "Dit is een eerste idee, niets staat vast. In een vrijblijvend gesprek bespreken we wat je echt nodig hebt, en je krijgt een prijsindicatie."
                      : "Ga een stap terug en kies wat bij je past, of vraag gewoon een gesprek aan."}
                  </p>
                  {lijst.length > 0 && (
                    <ul className="mt-6 space-y-2.5">
                      {lijst.map((m) => (
                        <li key={m.title} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs text-white">
                            ✓
                          </span>
                          <span>
                            <span className="font-semibold text-ink">{naamVan(m.title)}</span>
                            <span className="block text-sm text-ink-soft">
                              {UITLEG[m.title]?.uitleg}
                            </span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      to="/offerte"
                      search={{ wensen: gewenst || undefined }}
                      className="inline-flex min-h-12 items-center rounded-full bg-ink px-8 text-sm font-semibold text-background transition-colors hover:bg-accent"
                    >
                      Vraag een prijsindicatie aan →
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setGekozen(new Set());
                        setLaatste(null);
                        setStap(0);
                      }}
                      className="min-h-12 rounded-full border border-ink/20 px-6 text-sm text-ink hover:bg-ink/5"
                    >
                      Opnieuw beginnen
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* navigatie */}
          {stap > 0 && (
            <div className="mt-8 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStap((s) => Math.max(0, s - 1))}
                className="min-h-12 rounded-full border border-ink/20 px-6 text-sm text-ink hover:bg-ink/5"
              >
                ← Terug
              </button>
              {stap < TOTAAL - 1 && (
                <button
                  type="button"
                  onClick={() => setStap((s) => s + 1)}
                  className="min-h-12 rounded-full bg-ink px-8 text-sm font-semibold text-background transition-colors hover:bg-accent"
                >
                  {stap === STAPPEN.length ? "Bekijk mijn overzicht →" : "Volgende →"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
