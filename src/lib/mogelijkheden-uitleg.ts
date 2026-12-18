// Begrijpelijke namen en uitleg per onderdeel, gebruikt op de mogelijkhedenpagina.
export const UITLEG: Record<string, { naam: string; uitleg: string }> = {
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
export const naamVan = (t: string) => UITLEG[t]?.naam ?? t;
