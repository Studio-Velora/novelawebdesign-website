import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";

/* Let op: styles.css dwingt de lettergrootte van main p/a/li/button af.
   De mockups gebruiken daarom alleen div/span, geschaald met cqw. */

function Browser({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[22px] border border-ink/10 bg-white shadow-[0_50px_100px_-35px_rgba(60,20,10,0.5)]">
      <div className="flex items-center gap-2 border-b border-black/5 bg-[#F6F1EA] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <div className="mx-auto w-[60%] truncate rounded-md bg-white px-3 py-1 text-center text-[11px] text-black/55">
          {url}
        </div>
      </div>
      <div className="relative aspect-[4/3] [container-type:inline-size] sm:aspect-[16/11]">
        {children}
      </div>
    </div>
  );
}

export function CountUp({ to, prefix = "" }: { to: number; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setN(to);
      return;
    }
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(v) });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {Math.round(n)}
    </span>
  );
}

/* ───────── Impressies van de opgeleverde sites ───────── */
export function InterieurSite() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#EFE8DF] text-[#2A211B]">
      <div className="flex items-center justify-between px-[4cqw] pt-[3cqw]">
        <span className="font-display text-[3.4cqw]">Yalcin Interieur</span>
        <span className="flex gap-[3cqw] text-[1.7cqw] opacity-60">
          <span>Projecten</span>
          <span>Over</span>
          <span>Contact</span>
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[1fr_1.35fr] gap-[3cqw] p-[4cqw]">
        <div className="flex flex-col justify-center">
          <span className="font-display text-[6.4cqw] leading-[1.02]">
            Rust in elke <span className="italic text-[#A4572F]">ruimte.</span>
          </span>
          <span className="mt-[2cqw] text-[1.9cqw] opacity-70">Interieurstylist in Den Haag.</span>
          <span className="mt-[3cqw] w-fit rounded-full bg-[#2A211B] px-[3cqw] py-[1.4cqw] text-[1.8cqw] text-white">
            Bekijk projecten →
          </span>
        </div>
        {/* kamer, getekend met vormen */}
        <div className="relative overflow-hidden rounded-[2cqw] bg-[#D9C6B0]">
          <div className="absolute left-[9%] top-[10%] h-[62%] w-[34%] rounded-t-full bg-[#F4ECDF]" />
          <div className="absolute inset-x-0 bottom-0 h-[28%] bg-[#9C7456]" />
          <div className="absolute bottom-[17%] right-[8%] h-[24%] w-[56%] rounded-[3cqw_3cqw_1cqw_1cqw] bg-[#A4572F]" />
          <div className="absolute bottom-[34%] right-[13%] h-[14%] w-[46%] rounded-[2cqw] bg-[#BC6E43]" />
          <motion.div
            className="absolute right-[34%] top-0 flex origin-top flex-col items-center"
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="h-[9cqw] w-px bg-[#2A211B]" />
            <span className="h-[4cqw] w-[9cqw] rounded-t-full bg-[#2A211B]" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function BarberSite() {
  const tijden = ["09:30", "10:15", "11:00", "13:45", "14:30", "16:00"];
  const [gekozen, setGekozen] = useState(1);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setGekozen((g) => (g + 2) % 6), 1800);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div className="absolute inset-0 flex flex-col bg-[#141210] text-[#F3EBDD]">
      <div className="flex items-center justify-between px-[4cqw] pt-[3cqw]">
        <span className="font-display text-[3.4cqw] italic">Appies Kniphof</span>
        <span className="rounded-full bg-[#D6A15B] px-[2.6cqw] py-[1cqw] text-[1.7cqw] font-semibold text-[#141210]">
          Boek nu
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[1.2fr_1fr] gap-[3cqw] p-[4cqw]">
        <div className="flex flex-col justify-center">
          <span className="font-display text-[7cqw] leading-[1]">
            Scherp geknipt <span className="italic text-[#D6A15B]">in Leiden.</span>
          </span>
          <span className="mt-[2cqw] text-[1.9cqw] opacity-60">Ma t/m za · 09:00 – 18:00</span>
          <span className="mt-[3cqw] h-[1.6cqw] w-[70%] rounded-full bg-[repeating-linear-gradient(115deg,#C8372D_0_1.6cqw,#F3EBDD_1.6cqw_3.2cqw,#2C4A7C_3.2cqw_4.8cqw,#F3EBDD_4.8cqw_6.4cqw)]" />
        </div>
        <div className="self-center rounded-[2cqw] bg-[#F3EBDD] p-[3cqw] text-[#141210]">
          <span className="block text-[2.2cqw] font-semibold">Kies je tijd</span>
          <span className="mt-[2cqw] grid grid-cols-2 gap-[1.2cqw]">
            {tijden.map((t, i) => (
              <span
                key={t}
                className={`rounded-[1cqw] py-[1.2cqw] text-center text-[1.9cqw] transition-colors duration-300 ${
                  i === gekozen ? "bg-[#141210] text-[#D6A15B]" : "bg-black/5"
                }`}
              >
                {t}
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ───────── Hoe het eerst ging ───────── */
export function VoorAppie() {
  const berichten: [string, boolean][] = [
    ["Heb je vrijdag nog plek?", false],
    ["En zaterdag dan?", false],
    ["Hallo? 👀", false],
    ["Sorry, was aan het knippen…", true],
    ["Laat maar, ben al ergens anders.", false],
  ];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-[1.8cqw] bg-[#E6DDD3] px-[6cqw]">
      {berichten.map(([t, eigen]) => (
        <span
          key={t}
          className={`w-fit rounded-[2cqw] px-[3cqw] py-[1.6cqw] text-[2.6cqw] text-black/80 shadow-sm ${
            eigen ? "self-end bg-[#D5F5C4]" : "bg-white"
          }`}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export function VoorYalcin() {
  return (
    <div className="absolute inset-0 bg-white px-[6cqw] py-[6cqw] text-black/75">
      <div className="rounded-full border border-black/15 px-[3cqw] py-[1.8cqw] text-[2.6cqw] shadow-sm">
        🔍 yalcin interieur den haag
      </div>
      {[70, 55, 62].map((w) => (
        <div key={w} className="mt-[5cqw] space-y-[1.4cqw] opacity-40">
          <div className="h-[2cqw] w-[35%] rounded bg-black/20" />
          <div className="h-[3cqw] rounded bg-[#1a0dab]/40" style={{ width: `${w}%` }} />
          <div className="h-[2cqw] w-[85%] rounded bg-black/15" />
        </div>
      ))}
      <div className="mt-[5cqw] text-center text-[2.6cqw] font-semibold">
        Alleen anderen. Geen eigen website.
      </div>
    </div>
  );
}

/* ───────── Sleepbare voor/na-vergelijking ───────── */
export function VoorNa({ url, voor, na }: { url: string; voor: ReactNode; na: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-25% 0px" });
  const reduce = useReducedMotion();
  const [pos, setPos] = useState(88);
  const aangeraakt = useRef(false);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setPos(45);
      return;
    }
    const c = animate(88, 32, {
      duration: 1.8,
      delay: 0.3,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => !aangeraakt.current && setPos(v),
    });
    return () => c.stop();
  }, [inView, reduce]);

  return (
    <div ref={ref}>
      <Browser url={url}>
        {na}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {voor}
        </div>
        <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1 text-xs font-semibold text-white">
          Voorheen
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
          Nu
        </span>
        <div
          className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-accent"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-white shadow-lg">
            ⇆
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => {
            aangeraakt.current = true;
            setPos(Number(e.target.value));
          }}
          aria-label="Schuif om voorheen en nu te vergelijken"
          className="peer absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
        <div className="pointer-events-none absolute inset-0 peer-focus-visible:ring-4 peer-focus-visible:ring-inset peer-focus-visible:ring-accent" />
      </Browser>
      <div className="mt-3 text-center text-sm text-ink-soft">
        Sleep om te vergelijken · impressie, geen schermafdruk
      </div>
    </div>
  );
}

/* ───────── "Jouw bedrijf hier" ───────── */
const STIJLEN = [
  { naam: "Warm", bg: "#FFF4E0", fg: "#3A2412", accent: "#D9822B" },
  { naam: "Strak", bg: "#EEF2F6", fg: "#10222E", accent: "#2D6C9C" },
  { naam: "Fris", bg: "#EAF4EC", fg: "#14261B", accent: "#2F8F5B" },
  { naam: "Donker", bg: "#15111F", fg: "#F4EFFA", accent: "#9B7CFF" },
];

export function JouwBedrijf() {
  const [naam, setNaam] = useState("");
  const [stijl, setStijl] = useState(0);
  const s = STIJLEN[stijl];
  const getoond = naam.trim() || "Jouw bedrijf";
  const slug =
    getoond
      .normalize("NFD")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "") || "jouwbedrijf";

  return (
    <section className="bg-ink px-6 py-24 text-background md:py-36 lg:px-12">
      <div className="mx-auto grid max-w-[1600px] items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <div className="text-sm uppercase tracking-[0.24em] text-background/60">
            Jouw project hierna?
          </div>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] md:text-7xl">
            Zie jezelf <span className="italic text-accent">alvast online.</span>
          </h2>
          <label htmlFor="bedrijfsnaam" className="mt-10 block text-base text-background/70">
            Typ de naam van je bedrijf
          </label>
          <input
            id="bedrijfsnaam"
            value={naam}
            maxLength={28}
            onChange={(e) => setNaam(e.target.value)}
            placeholder="Bijv. Kapsalon Mila"
            autoComplete="organization"
            className="mt-3 w-full max-w-md rounded-2xl border border-background/25 bg-background/10 px-5 py-4 text-background outline-none placeholder:text-background/35 focus:border-accent"
          />
          <div className="mt-5 flex flex-wrap gap-3" role="group" aria-label="Kies een stijl">
            {STIJLEN.map((x, i) => (
              <button
                key={x.naam}
                type="button"
                onClick={() => setStijl(i)}
                aria-pressed={i === stijl}
                className={`flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors ${
                  i === stijl
                    ? "border-background bg-background text-ink"
                    : "border-background/25 text-background"
                }`}
              >
                <span className="h-3 w-3 rounded-full" style={{ background: x.accent }} />
                {x.naam}
              </button>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/offerte"
              className="rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white transition-transform hover:scale-105"
            >
              Vraag een prijsindicatie aan →
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-background/30 px-8 py-4 text-sm font-semibold text-background hover:bg-background/10"
            >
              Even sparren
            </Link>
          </div>
        </div>

        <Browser url={`${slug}.nl`}>
          <div
            className="absolute inset-0 flex flex-col p-[5cqw] transition-colors duration-500"
            style={{ background: s.bg, color: s.fg }}
          >
            <div className="flex items-center gap-[1.5cqw] font-display text-[3.4cqw]">
              <span
                className="h-[2.4cqw] w-[2.4cqw] rounded-full"
                style={{ background: s.accent }}
              />
              {getoond}
            </div>
            <div className="my-auto">
              <div className="font-display text-[8cqw] leading-[1] [overflow-wrap:anywhere]">
                Welkom bij
                <br />
                <span className="italic" style={{ color: s.accent }}>
                  {getoond}.
                </span>
              </div>
              <div
                className="mt-[3cqw] w-fit rounded-full px-[3.5cqw] py-[1.6cqw] text-[2.2cqw] font-semibold text-white"
                style={{ background: s.accent }}
              >
                Neem contact op →
              </div>
            </div>
            <div className="grid h-[18cqw] grid-cols-3 gap-[2cqw]">
              {[1, 0.7, 0.45].map((o) => (
                <span
                  key={o}
                  className="rounded-[2cqw]"
                  style={{ background: s.accent, opacity: o }}
                />
              ))}
            </div>
          </div>
        </Browser>
      </div>
    </section>
  );
}
