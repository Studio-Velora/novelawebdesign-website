import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* Let op: styles.css dwingt de lettergrootte van main p/a/li/button/label en .text-xs/.text-sm af.
   De voorbeelden gebruiken daarom div/span met vaste px-maten. */

const Skel = ({ w }: { w: string }) => (
  <span className="block h-2 rounded-full bg-black/10" style={{ width: w }} />
);

const Andere = () => (
  <div className="space-y-2 opacity-60">
    <Skel w="38%" />
    <span className="block h-3 w-[62%] rounded-full bg-[#1a0dab]/25" />
    <Skel w="88%" />
  </div>
);

type Optie = { id: string; naam: string; uitleg: string };

const OPTIES: Optie[] = [
  { id: "titel", naam: "Duidelijke titel", uitleg: "Zo staat je bedrijf als kop in Google." },
  { id: "tekst", naam: "Korte beschrijving", uitleg: "Een zin die uitlegt wat je doet." },
  { id: "snel", naam: "Snelle website", uitleg: "Pagina's laden vlot, ook op je telefoon." },
  {
    id: "mobiel",
    naam: "Goed op je telefoon",
    uitleg: "Alles is prettig te lezen op een klein scherm.",
  },
  {
    id: "reviews",
    naam: "Beoordelingen",
    uitleg: "De sterren van tevreden klanten zie je meteen.",
  },
  {
    id: "profiel",
    naam: "Google Bedrijfsprofiel",
    uitleg: "Adres, openingstijden en route naast het resultaat.",
  },
];

export function ZoekDemo() {
  const [naam, setNaam] = useState("");
  const [zoek, setZoek] = useState("");
  const [aan, setAan] = useState<Set<string>>(new Set());
  const naamId = useId();
  const zoekId = useId();

  const getoond = naam.trim() || "Kapsalon Mila";
  const term = zoek.trim() || "kapper in de buurt";
  const slug =
    getoond
      .normalize("NFD")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "") || "kapsalonmila";
  const has = (id: string) => aan.has(id);

  function wissel(id: string) {
    setAan((cur) => {
      const n = new Set(cur);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div className="min-w-0">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={naamId} className="block text-base text-ink-soft">
              Jouw bedrijfsnaam
            </label>
            <input
              id={naamId}
              value={naam}
              maxLength={26}
              onChange={(e) => setNaam(e.target.value)}
              placeholder="Kapsalon Mila"
              autoComplete="organization"
              className="mt-2 min-h-12 w-full rounded-2xl border border-ink/15 bg-background px-4 py-3 text-ink outline-none transition-colors placeholder:text-ink-soft/60 focus:border-accent"
            />
          </div>
          <div>
            <label htmlFor={zoekId} className="block text-base text-ink-soft">
              Waar zoekt je klant naar?
            </label>
            <input
              id={zoekId}
              value={zoek}
              maxLength={40}
              onChange={(e) => setZoek(e.target.value)}
              placeholder="kapper in de buurt"
              className="mt-2 min-h-12 w-full rounded-2xl border border-ink/15 bg-background px-4 py-3 text-ink outline-none transition-colors placeholder:text-ink-soft/60 focus:border-accent"
            />
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-3">
          <h3 className="font-display text-2xl text-ink">Zet aan wat je wilt zien</h3>
          <button
            type="button"
            onClick={() =>
              setAan(aan.size === OPTIES.length ? new Set() : new Set(OPTIES.map((o) => o.id)))
            }
            className="min-h-11 shrink-0 rounded-full border border-ink/20 px-4 text-sm text-ink hover:bg-ink/5"
          >
            {aan.size === OPTIES.length ? "Alles uit" : "Alles aan"}
          </button>
        </div>
        <div className="mt-4 space-y-2.5">
          {OPTIES.map((o) => {
            const actief = has(o.id);
            return (
              <motion.button
                key={o.id}
                type="button"
                aria-pressed={actief}
                whileTap={{ scale: 0.99 }}
                onClick={() => wissel(o.id)}
                className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors ${
                  actief
                    ? "border-ink bg-ink text-background"
                    : "border-ink/15 bg-background hover:border-accent"
                }`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl leading-tight">{o.naam}</span>
                  <span
                    className={`mt-0.5 block text-[14px] leading-snug ${actief ? "text-background/75" : "text-ink-soft"}`}
                  >
                    {o.uitleg}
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
      </div>

      {/* zoekpagina */}
      <div className="min-w-0 lg:sticky lg:top-28">
        <div className="overflow-hidden rounded-[22px] border border-ink/10 bg-white text-[#202124] shadow-[0_50px_100px_-35px_rgba(60,20,10,0.5)]">
          <div className="border-b border-black/5 bg-[#F6F1EA] px-4 py-2.5">
            <div className="flex items-center gap-3 rounded-full border border-black/10 bg-white px-4 py-2 text-[14px] shadow-sm">
              <span className="text-black/40">⌕</span>
              <span className="truncate">{term}</span>
            </div>
          </div>

          <div className="grid gap-4 p-5 sm:grid-cols-[1fr_auto]">
            <div className="min-w-0 space-y-5">
              <Andere />
              {/* jouw resultaat */}
              <motion.div
                layout
                className="rounded-2xl border border-accent/40 bg-accent/[0.04] p-4"
                transition={{ type: "spring", stiffness: 320, damping: 30 }}
              >
                <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                  Jouw bedrijf
                </span>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#4d5156]">
                  <span className="max-w-full truncate">{slug}.nl</span>
                  <AnimatePresence>
                    {has("snel") && <Badge key="snel">Laadt snel</Badge>}
                    {has("mobiel") && <Badge key="mobiel">Mobielvriendelijk</Badge>}
                  </AnimatePresence>
                </div>
                <div
                  className={`mt-1 text-[19px] leading-snug ${
                    has("titel") ? "text-[#1a0dab]" : "text-black/45"
                  }`}
                >
                  {has("titel") ? `${getoond} | ${term}` : "Home"}
                </div>
                {has("reviews") && (
                  <div className="mt-1 flex items-center gap-2 text-[13px]">
                    <span className="tracking-[0.12em] text-[#F2A33A]">★★★★★</span>
                    <span className="text-[#4d5156]">Beoordelingen</span>
                  </div>
                )}
                <div
                  className={`mt-1 text-[14px] leading-snug ${has("tekst") ? "text-[#4d5156]" : "text-black/35"}`}
                >
                  {has("tekst")
                    ? `${getoond} in jouw buurt. Bekijk wat we doen en maak direct een afspraak.`
                    : "Geen beschrijving beschikbaar voor dit resultaat."}
                </div>
              </motion.div>
              <Andere />
            </div>

            <AnimatePresence>
              {has("profiel") && (
                <motion.div
                  key="profiel"
                  initial={{ opacity: 0, x: 20, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.95 }}
                  className="w-full self-start rounded-2xl border border-black/10 bg-white p-4 shadow-sm sm:w-[210px]"
                >
                  <div className="relative h-20 overflow-hidden rounded-xl bg-[#E8EFE3] [background-image:linear-gradient(rgba(0,0,0,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.07)_1px,transparent_1px)] [background-size:16px_16px]">
                    <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-[#E94F37] shadow" />
                  </div>
                  <div className="mt-2 truncate text-[15px] font-semibold">{getoond}</div>
                  <div className="text-[12px] text-[#4d5156]">Ma t/m za · open</div>
                  <div className="mt-2 inline-block rounded-full bg-[#1a73e8] px-3 py-1 text-[12px] text-white">
                    Route
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="mt-3 text-center text-[14px] text-ink-soft">
          Een voorbeeld ter illustratie. Wij beloven geen plek in de lijst.
        </div>
      </div>
    </div>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="rounded-full bg-[#DDF3E4] px-2 py-0.5 text-[11px] text-[#1F7A3E]"
    >
      {children}
    </motion.span>
  );
}

/* ───────── SEO, GEO en AEO in gewone taal ───────── */
const SOORTEN = [
  {
    id: "seo",
    kort: "Gevonden op Google",
    afk: "SEO",
    wat: "Je staat in de lijst als iemand op Google iets zoekt dat bij jou past.",
    voorbeeld: "Een klant zoekt “kapper in de buurt” en ziet jouw bedrijf.",
  },
  {
    id: "geo",
    kort: "Genoemd door AI",
    afk: "GEO",
    wat: "Steeds meer mensen vragen het aan ChatGPT of een andere AI. Wij zorgen dat jouw bedrijf in die antwoorden kan voorkomen.",
    voorbeeld: "Iemand vraagt een AI om een kapper en jouw naam valt.",
  },
  {
    id: "aeo",
    kort: "Direct het antwoord geven",
    afk: "AEO",
    wat: "Je site geeft zo duidelijk antwoord op vragen, dat Google het antwoord bovenaan kan laten zien.",
    voorbeeld: "Op de vraag “Wanneer ben je open?” staat jouw antwoord meteen op het scherm.",
  },
] as const;

export function SoortenUitleg() {
  const [actief, setActief] = useState<(typeof SOORTEN)[number]["id"]>("seo");
  const s = SOORTEN.find((x) => x.id === actief)!;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Soort vindbaarheid"
        className="flex w-full flex-wrap gap-2 rounded-3xl border border-ink/10 bg-background p-1.5 sm:w-fit sm:rounded-full"
      >
        {SOORTEN.map((x) => (
          <button
            key={x.id}
            role="tab"
            type="button"
            aria-selected={actief === x.id}
            onClick={() => setActief(x.id)}
            className={`min-h-11 flex-1 rounded-full px-5 text-sm font-semibold transition-colors sm:flex-none ${
              actief === x.id ? "bg-ink text-background" : "text-ink-soft hover:text-ink"
            }`}
          >
            {x.kort}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={s.id}
          role="tabpanel"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="mt-8 grid items-center gap-8 md:grid-cols-2 md:gap-14"
        >
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-ink-soft">Vakterm: {s.afk}</div>
            <h3 className="mt-2 font-display text-4xl leading-[1.05] text-ink md:text-5xl">
              {s.kort}
            </h3>
            <p className="mt-4 text-lg text-ink-soft">{s.wat}</p>
            <p className="mt-4 rounded-2xl border border-ink/10 bg-background p-4 text-ink">
              <span className="font-semibold text-accent">Zo merk je het: </span>
              {s.voorbeeld}
            </p>
          </div>

          <div className="rounded-[22px] border border-ink/10 bg-white p-5 text-[#202124] shadow-[0_40px_80px_-35px_rgba(60,20,10,0.45)]">
            {s.id === "seo" && (
              <div className="space-y-4">
                <div className="rounded-full border border-black/10 px-4 py-2 text-[14px]">
                  kapper in de buurt
                </div>
                <Andere />
                <div className="rounded-xl border border-accent/40 bg-accent/[0.05] p-3">
                  <div className="text-[12px] text-[#4d5156]">kapsalonmila.nl</div>
                  <div className="text-[18px] text-[#1a0dab]">
                    Kapsalon Mila | kapper in de buurt
                  </div>
                  <div className="text-[13px] text-[#4d5156]">Boek direct een afspraak.</div>
                </div>
                <Andere />
              </div>
            )}
            {s.id === "geo" && (
              <div className="space-y-3 text-[14px]">
                <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-[#1E1712] px-4 py-2.5 text-white">
                  Welke kapper in de buurt kun je aanraden?
                </div>
                <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-black/[0.06] px-4 py-2.5">
                  <span className="mr-1 text-[#7C5CE0]">✦</span>
                  Een goede keuze is <span className="font-semibold">Kapsalon Mila</span>: afspraak
                  maken kan online en de openingstijden staan duidelijk op de site.
                </div>
                <div className="text-center text-[12px] text-black/45">Verzonnen voorbeeld</div>
              </div>
            )}
            {s.id === "aeo" && (
              <div className="space-y-4">
                <div className="rounded-full border border-black/10 px-4 py-2 text-[14px]">
                  Wanneer is kapsalon mila open?
                </div>
                <div className="rounded-xl border border-black/10 bg-[#F8F9FA] p-4">
                  <div className="text-[22px] font-semibold">Dinsdag t/m zaterdag</div>
                  <div className="mt-1 text-[14px] text-[#4d5156]">09:00 – 17:30 uur</div>
                  <div className="mt-3 text-[12px] text-[#4d5156]">kapsalonmila.nl</div>
                </div>
                <Andere />
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
