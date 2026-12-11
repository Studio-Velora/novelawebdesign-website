import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { CONTACT } from "@/lib/site-content";
import { verstuurFormulier } from "@/lib/web3forms";

/** Toont live of we nu bereikbaar zijn (elke dag 09:00 tot 20:00, Nederlandse tijd). */
export function OpenStatus() {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const bepaal = () => {
      const uur = Number(
        new Intl.DateTimeFormat("nl-NL", {
          hour: "numeric",
          hour12: false,
          timeZone: "Europe/Amsterdam",
        }).format(new Date()),
      );
      setOpen(uur >= 9 && uur < 20);
    };
    bepaal();
    const id = setInterval(bepaal, 60_000);
    return () => clearInterval(id);
  }, []);

  if (open === null) return <div className="mt-8 h-11" aria-hidden />;

  return (
    <div
      className="mt-8 inline-flex min-h-11 items-center gap-3 rounded-full border border-ink/10 bg-background px-5 py-2"
      aria-live="polite"
    >
      <span className="relative flex h-2.5 w-2.5">
        {open && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
        )}
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full ${open ? "bg-emerald-500" : "bg-ink/30"}`}
        />
      </span>
      <span className="text-[15px] text-ink">
        {open ? (
          <>
            <strong>Nu bereikbaar.</strong> Bel of app gerust, {CONTACT.hours}.
          </>
        ) : (
          <>
            <strong>Nu even gesloten.</strong> Laat een bericht achter, we reageren{" "}
            {CONTACT.hours.replace("elke dag ", "vanaf ").split("–")[0]}.
          </>
        )}
      </span>
    </div>
  );
}

export function KopieerKnop({ tekst, label }: { tekst: string; label: string }) {
  const [klaar, setKlaar] = useState(false);
  return (
    <button
      type="button"
      onClick={async (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
          await navigator.clipboard.writeText(tekst);
          setKlaar(true);
          setTimeout(() => setKlaar(false), 2000);
        } catch {
          setKlaar(false);
        }
      }}
      aria-label={`Kopieer ${label}`}
      className="min-h-11 rounded-full border border-ink/15 px-4 text-[14px] text-ink-soft transition-colors hover:border-ink/40 hover:text-ink"
    >
      {klaar ? "Gekopieerd ✓" : "Kopieer"}
    </button>
  );
}

const WAT = ["Een vraag stellen", "Teruggebeld worden", "Een prijsindicatie"] as const;

export function ContactFormulier() {
  const [wat, setWat] = useState<(typeof WAT)[number]>("Een vraag stellen");
  const [naam, setNaam] = useState("");
  const [bereik, setBereik] = useState("");
  const [bericht, setBericht] = useState("");
  const [valstrik, setValstrik] = useState(false);
  const [fouten, setFouten] = useState<Record<string, string>>({});
  const [bezig, setBezig] = useState(false);
  const [klaar, setKlaar] = useState(false);
  const [mislukt, setMislukt] = useState(false);

  function controleer() {
    const f: Record<string, string> = {};
    if (naam.trim().length < 2) f.naam = "Vul je naam in.";
    const heeftMail = /^\S+@\S+\.\S+$/.test(bereik.trim());
    const cijfers = bereik.replace(/\D/g, "");
    if (!heeftMail && cijfers.length < 9) {
      f.bereik = "Vul een e-mailadres of telefoonnummer in waarop we je kunnen bereiken.";
    }
    if (wat === "Een vraag stellen" && bericht.trim().length < 5) {
      f.bericht = "Schrijf kort je vraag op.";
    }
    setFouten(f);
    return Object.keys(f).length === 0;
  }

  async function verstuur(e: FormEvent) {
    e.preventDefault();
    if (valstrik || !controleer()) return;
    setBezig(true);
    setMislukt(false);
    const ok = await verstuurFormulier({
      subject: `Contactformulier: ${wat}`,
      from_name: "Novela Webdesign website",
      Soort: wat,
      Naam: naam.trim(),
      Bereikbaar: bereik.trim(),
      Bericht: bericht.trim(),
    });
    setBezig(false);
    if (ok) setKlaar(true);
    else setMislukt(true);
  }

  const veld =
    "mt-2 min-h-12 w-full rounded-2xl border bg-background px-4 py-3 text-ink outline-none transition-colors placeholder:text-ink-soft/60 focus:border-accent";

  return (
    <div className="rounded-3xl border border-ink/10 bg-surface/40 p-6 md:p-10">
      <AnimatePresence mode="wait">
        {klaar ? (
          <motion.div
            key="klaar"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-10 text-center"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-2xl text-white">
              ✓
            </div>
            <h3 className="mt-5 font-display text-3xl text-ink md:text-4xl">
              Bedankt, {naam.trim()}.
            </h3>
            <p className="mx-auto mt-3 max-w-md text-ink-soft">
              We hebben je bericht ontvangen en nemen zo snel mogelijk contact met je op.
            </p>
            <Link
              to="/pakketten"
              className="mt-6 inline-flex min-h-11 items-center rounded-full border border-ink/20 px-6 text-sm text-ink hover:bg-ink/5"
            >
              Ondertussen de pakketten bekijken →
            </Link>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={verstuur}
            noValidate
            exit={{ opacity: 0 }}
            aria-label="Contactformulier"
          >
            <fieldset>
              <legend className="text-base text-ink-soft">Waar kunnen we je mee helpen?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {WAT.map((w) => (
                  <button
                    key={w}
                    type="button"
                    aria-pressed={wat === w}
                    onClick={() => setWat(w)}
                    className={`min-h-11 rounded-full border px-5 text-sm transition-colors ${
                      wat === w
                        ? "border-ink bg-ink text-background"
                        : "border-ink/15 bg-background text-ink hover:border-accent"
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="cf-naam" className="block text-base text-ink-soft">
                  Je naam
                </label>
                <input
                  id="cf-naam"
                  value={naam}
                  onChange={(e) => setNaam(e.target.value)}
                  autoComplete="name"
                  aria-invalid={!!fouten.naam}
                  aria-describedby={fouten.naam ? "cf-naam-fout" : undefined}
                  className={`${veld} ${fouten.naam ? "border-red-500" : "border-ink/15"}`}
                />
                {fouten.naam && (
                  <div id="cf-naam-fout" role="alert" className="mt-1.5 text-[14px] text-red-600">
                    {fouten.naam}
                  </div>
                )}
              </div>
              <div>
                <label htmlFor="cf-bereik" className="block text-base text-ink-soft">
                  E-mail of telefoon
                </label>
                <input
                  id="cf-bereik"
                  value={bereik}
                  onChange={(e) => setBereik(e.target.value)}
                  autoComplete="email"
                  aria-invalid={!!fouten.bereik}
                  aria-describedby={fouten.bereik ? "cf-bereik-fout" : undefined}
                  className={`${veld} ${fouten.bereik ? "border-red-500" : "border-ink/15"}`}
                />
                {fouten.bereik && (
                  <div id="cf-bereik-fout" role="alert" className="mt-1.5 text-[14px] text-red-600">
                    {fouten.bereik}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="cf-bericht" className="block text-base text-ink-soft">
                {wat === "Een vraag stellen"
                  ? "Je vraag"
                  : "Wil je er iets bij vertellen? (mag leeg)"}
              </label>
              <textarea
                id="cf-bericht"
                value={bericht}
                onChange={(e) => setBericht(e.target.value)}
                rows={5}
                aria-invalid={!!fouten.bericht}
                aria-describedby={fouten.bericht ? "cf-bericht-fout" : undefined}
                className={`${veld} resize-y ${fouten.bericht ? "border-red-500" : "border-ink/15"}`}
              />
              {fouten.bericht && (
                <div id="cf-bericht-fout" role="alert" className="mt-1.5 text-[14px] text-red-600">
                  {fouten.bericht}
                </div>
              )}
            </div>

            {/* valstrik voor spamrobots: mensen zien dit veld niet */}
            <input
              type="checkbox"
              tabIndex={-1}
              autoComplete="off"
              checked={valstrik}
              onChange={(e) => setValstrik(e.target.checked)}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
              aria-hidden
            />

            {mislukt && (
              <div
                role="alert"
                className="mt-5 rounded-2xl border border-red-300 bg-red-50 p-4 text-[15px] text-red-800"
              >
                Versturen is niet gelukt. Probeer het nog eens, of bel of app ons op {CONTACT.phone}
                .
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={bezig}
                className="inline-flex min-h-12 items-center rounded-full bg-ink px-8 text-sm font-semibold text-background transition-colors hover:bg-accent disabled:opacity-60"
              >
                {bezig ? "Bezig met versturen…" : "Verstuur bericht →"}
              </button>
              <span className="text-[14px] text-ink-soft">
                We gebruiken je gegevens alleen om je te antwoorden.{" "}
                <Link to="/privacybeleid" className="underline underline-offset-2">
                  Privacybeleid
                </Link>
              </span>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
