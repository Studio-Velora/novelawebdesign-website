import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal, RevealWords } from "@/components/site/Reveal";
import { RepelText } from "@/components/site/RepelText";
import { SectionLabel } from "@/components/site/Section";
import { Magnetic } from "@/components/site/Magnetic";
import { SpotlightCard } from "@/components/site/Wow";
import { ContactFormulier, KopieerKnop, OpenStatus } from "@/components/site/ContactBlokken";
import { I } from "@/lib/mogelijkheden-data";
import { CONTACT } from "@/lib/site-content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Novela Webdesign" },
      {
        name: "description",
        content:
          "Bel, mail of WhatsApp ons. Wij denken vrijblijvend met je mee — zonder verkooppraatjes.",
      },
      { property: "og:title", content: "Contact — Novela Webdesign" },
      {
        property: "og:description",
        content: "Bereik Novela Webdesign via telefoon, WhatsApp of e-mail.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.novelawebdesign.nl/contact" }],
  }),
  component: Contact,
});

const TelefoonIcoon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);
const MailIcoon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

const WEGEN = [
  {
    icon: TelefoonIcoon,
    label: "Bellen",
    uitleg: "Praat meteen met degene die jouw website bouwt.",
    waarde: CONTACT.phone,
    href: CONTACT.phoneHref,
    knop: "Bel nu",
    extern: false,
    kopieer: true,
  },
  {
    icon: I.whatsapp,
    label: "WhatsApp",
    uitleg: "Stuur gewoon een appje. Meestal binnen het uur antwoord.",
    waarde: "Stuur ons een bericht",
    href: CONTACT.whatsapp,
    knop: "Open WhatsApp",
    extern: true,
    kopieer: false,
  },
  {
    icon: MailIcoon,
    label: "E-mail",
    uitleg: "Voor langere vragen of als je bijlagen wilt meesturen.",
    waarde: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    knop: "Open e-mail",
    extern: false,
    kopieer: true,
  },
];

function Contact() {
  return (
    <article>
      <section className="px-6 pb-12 pt-40 md:pb-16 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <SectionLabel>Contact</SectionLabel>
          <h1 className="mt-6 font-display text-6xl leading-[1.02] text-ink md:text-[8rem] xl:text-[9rem] 2xl:text-[10rem]">
            <RevealWords text="Liever even" /> <br />
            <span className="italic">
              <RepelText text="sparren?" className="text-accent" delay={0.5} />
            </span>
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-xl text-lg text-ink-soft">
              Geen idee wat het beste past? Bel of WhatsApp ons gerust. Wij denken vrijblijvend met
              je mee, zonder verkooppraatjes.
            </p>
          </Reveal>
          <OpenStatus />
        </div>
      </section>

      <section className="px-6 pb-16 lg:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-5 lg:grid-cols-3">
          {WEGEN.map((w, i) => (
            <motion.div
              key={w.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="overflow-hidden rounded-3xl border border-ink/10 bg-background transition-colors hover:border-accent/40"
            >
              <SpotlightCard
                tilt
                className="flex flex-col p-7"
                innerClassName="flex flex-1 flex-col"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-white [&_svg]:h-6 [&_svg]:w-6">
                  {w.icon}
                </span>
                <div className="mt-5 text-sm uppercase tracking-[0.2em] text-ink-soft">
                  {w.label}
                </div>
                <div className="mt-2 font-display text-2xl leading-tight text-ink [overflow-wrap:anywhere] xl:text-3xl">
                  {w.waarde.replace("@", "@​")}
                </div>
                <p className="mt-3 flex-1 text-sm text-ink-soft">{w.uitleg}</p>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <a
                    href={w.href}
                    {...(w.extern ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 text-sm font-semibold text-background transition-colors hover:bg-accent"
                  >
                    {w.knop} →
                  </a>
                  {w.kopieer && <KopieerKnop tekst={w.waarde} label={w.label.toLowerCase()} />}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-surface px-6 py-20 md:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionLabel>Bericht achterlaten</SectionLabel>
            <h2 className="mt-6 font-display text-4xl md:text-6xl xl:text-7xl leading-[1.05] text-ink">
              Liever <span className="italic text-accent">schrijven?</span>
            </h2>
            <p className="mt-5 max-w-md text-ink-soft">
              Laat je gegevens achter en we nemen contact met je op. Je kunt ook vragen om
              teruggebeld te worden.
            </p>
            <div className="mt-8 space-y-1 text-sm text-ink-soft">
              <div className="font-semibold text-ink">Novela Webdesign</div>
              <div>Ansemhoek 5, 5708 LZ Helmond</div>
              <div>KvK 93792816</div>
              <div>Bereikbaar {CONTACT.hours}</div>
            </div>
          </div>
          <ContactFormulier />
        </div>
      </section>

      <section className="px-6 py-20 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <Reveal>
            <div className="rounded-[2.5rem] bg-ink px-8 py-16 text-center text-background md:px-16 md:py-24">
              <h2 className="font-display text-4xl md:text-6xl xl:text-7xl leading-[1.05]">
                Weet je al wat je wilt?{" "}
                <span className="italic text-accent">Vraag direct een offerte aan.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-background/70">
                Drie korte stappen en je krijgt een persoonlijk plan op maat.
              </p>
              <Magnetic strength={20} className="mt-8 inline-block">
                <Link
                  to="/offerte"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-8 text-sm font-semibold text-white"
                >
                  Start je offerte →
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
