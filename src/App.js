import React, { useState, useEffect, useRef } from 'react';

const WHATSAPP_NUMMER = '41764886125';
const WHATSAPP_TEXT = encodeURIComponent(
  'Grüezi Herr Qukani, ich interessiere mich für eine unverbindliche Offerte für Strassen-/Parkplatzmarkierungen.'
);
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMMER}?text=${WHATSAPP_TEXT}`;

const OEFFNUNGSZEITEN = [
  { tag: 'Montag', zeit: '07:30 – 18:00 Uhr' },
  { tag: 'Dienstag', zeit: '07:30 – 18:00 Uhr' },
  { tag: 'Mittwoch', zeit: '07:30 – 18:00 Uhr' },
  { tag: 'Donnerstag', zeit: '07:30 – 18:00 Uhr' },
  { tag: 'Freitag', zeit: '07:30 – 18:00 Uhr' },
  { tag: 'Samstag', zeit: '07:30 – 12:00 Uhr' },
  { tag: 'Sonntag', zeit: 'Geschlossen' },
];

// Weitere Fotos für den Reiter "Allgemein" hier ergänzen, sobald sie im Ordner public/ liegen:
const ALLGEMEINE_FOTOS = [
  // { id: 101, kategorie: 'Allgemein', titel: 'Einsatz vor Ort', ort: 'Zentralschweiz', bild: '/Bild10.jpeg' },
];

const GALERIE_BILDER = [
  {
    id: 1,
    kategorie: 'Industrie',
    titel: 'Fahrspuren, Säulen- & Rampenschutz',
    ort: 'Logistik- & Industriehalle',
    bild: '/Bild1.jpeg',
  },
  {
    id: 2,
    kategorie: 'Spezial & Schulwege',
    titel: 'Farbige Begegnungs- & Akzentflächen',
    ort: 'Quartierstrasse',
    bild: '/Bild2.jpeg',
  },
  {
    id: 3,
    kategorie: 'Tiefgaragen',
    titel: 'Personenleitsystem & Sperrflächen',
    ort: 'Schiffstation Weggis, LU',
    bild: '/Bild3.jpeg',
  },
  {
    id: 4,
    kategorie: 'Strassenmarkierung',
    titel: 'Rote Sicherheits- & Randmarkierung',
    ort: 'Kantons- / Gemeindestrassen',
    bild: '/Bild4.jpeg',
  },
  {
    id: 5,
    kategorie: 'Spezial & Schulwege',
    titel: 'Pausenplatz-Spiele & Zahlenfelder',
    ort: 'Schulanlage',
    bild: '/Bild5.jpeg',
  },
  {
    id: 6,
    kategorie: 'Strassenmarkierung',
    titel: 'Tempo-30-Zone & Gelbe Leitlinien',
    ort: 'Zentralschweiz',
    bild: '/Bild6.jpeg',
  },
  {
    id: 7,
    kategorie: 'Spezial & Schulwege',
    titel: 'Schulweg-Sicherung & Piktogramm',
    ort: 'Schulzone',
    bild: '/Bild7.jpeg',
  },
  {
    id: 8,
    kategorie: 'Tiefgaragen',
    titel: 'Anlieferungszone & Parkverbot',
    ort: 'Tiefgarage / Einstellhalle',
    bild: '/Bild8.jpeg',
  },
  {
    id: 9,
    kategorie: 'Spezial & Schulwege',
    titel: 'Grossflächige Sicherheitszone (Grün)',
    ort: 'Quartier- & Verkehrsberuhigung',
    bild: '/Bild9.jpeg',
  },
  ...ALLGEMEINE_FOTOS,
];

const KATEGORIEN = [
  'Alle',
  'Strassenmarkierung',
  'Tiefgaragen',
  'Industrie',
  'Spezial & Schulwege',
  'Allgemein',
];

const LEISTUNGEN = [
  {
    tag: 'Strasse & Verkehr',
    titel: 'Strassen- & Parkplatzmarkierungen',
    text: 'Leitlinien, Tempo-30-Zonen, Radstreifen, Kundenparkplätze und Piktogramme mit hochabriebfesten 2-Komponenten-Materialien nach VSS-Norm.',
    bild: '/Bild6.jpeg',
  },
  {
    tag: 'Hallen & Logistik',
    titel: 'Industrie, Lager & Tiefgaragen',
    text: 'Millimetergenaue Staplerwege, Sicherheitszonen, Rampen- und Säulenschutz sowie übersichtliche Personenleitsysteme in Einstellhallen.',
    bild: '/Bild1.jpeg',
  },
  {
    tag: 'Sicherheit & Gestaltung',
    titel: 'Schulwege, Pausenplätze & Spezialflächen',
    text: 'Farbige Begegnungszonen, Schulweg-Warnungen und kreative Pausenplatz-Spiele für maximale Sichtbarkeit und Sicherheit.',
    bild: '/Bild5.jpeg',
  },
];

// Hilfskomponente für sanfte Scroll-Animationen
function ScrollReveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [sichtbar, setSichtbar] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSichtbar(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        sichtbar ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
}

// Animierter Zahlenzähler beim Scrollen
function AnimatedCounter({ ziel, suffix = '' }) {
  const ref = useRef(null);
  const [wert, setWert] = useState(0);
  const [gestartet, setGestartet] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !gestartet) {
          setGestartet(true);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [gestartet]);

  useEffect(() => {
    if (!gestartet) return;
    let frame;
    const dauer = 1300;
    const startZeit = performance.now();

    const tick = (jetzt) => {
      const fortschritt = Math.min((jetzt - startZeit) / dauer, 1);
      const eased = 1 - Math.pow(1 - fortschritt, 3);
      setWert(Math.round(eased * ziel));
      if (fortschritt < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [gestartet, ziel]);

  return (
    <span ref={ref}>
      {wert}
      {suffix}
    </span>
  );
}

// Detaillierte Vektor-Darstellung der CMC 60C-ST Kaltplastik-Markierungsmaschine (Blickrichtung nach rechts)
function CmcMachineSVG({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="CMC 60C-ST Kaltplastik-Markierungsmaschine"
    >
      {/* Bodenschatten */}
      <ellipse cx="185" cy="264" rx="135" ry="9" fill="#04151C" opacity="0.7" />

      {/* Hohe Signalstange mit blinkender Rundumleuchte (links/hinten auf der Maschine) */}
      <rect x="108" y="28" width="5" height="122" rx="2" fill="#D97742" />
      <rect x="103" y="22" width="15" height="6" rx="2" fill="#1F2937" />
      {/* Rundumleuchte */}
      <g className="animate-beacon">
        <path d="M104 22L106 9H115L117 22H104Z" fill="#FF9F1C" />
        <ellipse cx="110.5" cy="14" rx="11" ry="11" fill="#FBBF24" opacity="0.28" />
      </g>

      {/* Weisser Perlen-/Kaltplastik-Trichter oben */}
      <polygon points="122,64 166,64 153,108 135,108" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      <rect x="120" y="59" width="48" height="5" rx="2" fill="#E2E8F0" />
      <rect x="139" y="108" width="10" height="14" fill="#94A3B8" />

      {/* Lenker & Bedieneinheit (hinten links) */}
      <path d="M38 112L74 134" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
      <circle cx="36" cy="111" r="6" fill="#0F172A" />
      <rect x="52" y="96" width="22" height="18" rx="3" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.5" />
      <circle cx="62" cy="122" r="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />

      {/* Hinterer Tank / Aufbau (Orange #E2552A) */}
      <rect x="64" y="122" width="96" height="68" rx="5" fill="#E2552A" stroke="#B83D18" strokeWidth="2" />
      <rect x="60" y="116" width="104" height="8" rx="2" fill="#F0683E" />
      {/* Schutzbügel hinten */}
      <path d="M56 122V186H66" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />

      {/* Hoher vorderer Haupttank (Orange #E2552A) */}
      <rect x="186" y="88" width="88" height="122" rx="5" fill="#E2552A" stroke="#B83D18" strokeWidth="2" />
      <rect x="182" y="82" width="96" height="8" rx="2" fill="#F0683E" />
      <rect x="218" y="75" width="24" height="7" rx="2" fill="#1E293B" />
      {/* Seitliches Sichtfenster & Detail */}
      <rect x="246" y="115" width="18" height="32" rx="2" fill="#102530" />
      {/* Schutzbügel vorne */}
      <path d="M274 102H286V208H274" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" />

      {/* Motorblock & Rahmen in der Mitte */}
      <rect x="148" y="148" width="44" height="44" rx="4" fill="#1E293B" />
      <rect x="154" y="154" width="32" height="14" rx="2" fill="#334155" />
      {/* Hydraulikschläuche */}
      <path d="M74 148C105 168 135 165 165 154" stroke="#0F172A" strokeWidth="3.5" fill="none" />
      <path d="M78 156C112 176 142 172 172 162" stroke="#DC2626" strokeWidth="2.5" fill="none" />
      <path d="M82 163C115 182 145 178 176 168" stroke="#FACC15" strokeWidth="2.5" fill="none" />

      {/* Hauptchassis */}
      <rect x="68" y="190" width="212" height="22" rx="4" fill="#B83D18" />

      {/* Silbernes Saug-/Förderrohr mit blauer Kupplung */}
      <path
        d="M236 146L222 198L165 218"
        stroke="#CBD5E1"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M236 146L222 198L165 218"
        stroke="#94A3B8"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Blaue Flansch-Kupplung */}
      <rect
        x="216"
        y="168"
        width="20"
        height="9"
        rx="2"
        transform="rotate(16 216 168)"
        fill="#2563EB"
      />

      {/* Ziehkasten / Kaltplastik-Schuh unten (zieht die gelbe Linie!) */}
      <rect x="112" y="216" width="54" height="34" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
      <rect x="104" y="246" width="66" height="8" rx="2" fill="#94A3B8" />
      {/* Farbaustritt / Gelber Glanz direkt am Schuh */}
      <rect x="92" y="253" width="44" height="6" rx="3" fill="#FACC15" />

      {/* Kleines Stützrad hinten */}
      <g className="animate-wheel-roll">
        <circle cx="76" cy="244" r="14" fill="#111827" />
        <circle cx="76" cy="244" r="6" fill="#CBD5E1" />
        <line x1="76" y1="232" x2="76" y2="256" stroke="#374151" strokeWidth="2" />
      </g>

      {/* Grosses Hauptrad vorne */}
      <g className="animate-wheel-roll">
        <circle cx="232" cy="234" r="26" fill="#111827" />
        <circle cx="232" cy="234" r="21" fill="none" stroke="#374151" strokeWidth="3" strokeDasharray="5 4" />
        <circle cx="232" cy="234" r="11" fill="#E2E8F0" />
        <circle cx="232" cy="234" r="4" fill="#1E293B" />
        <line x1="232" y1="223" x2="232" y2="245" stroke="#64748B" strokeWidth="2" />
        <line x1="221" y1="234" x2="243" y2="234" stroke="#64748B" strokeWidth="2" />
      </g>
    </svg>
  );
}

export default function App() {
  const [aktiveKategorie, setAktiveKategorie] = useState('Alle');
  const [lightboxBild, setLightboxBild] = useState(null);
  const [introKey, setIntroKey] = useState(0);

  const gefilterteBilder =
    aktiveKategorie === 'Alle'
      ? GALERIE_BILDER
      : GALERIE_BILDER.filter((item) => item.kategorie === aktiveKategorie);

  return (
    <div className="min-h-screen bg-[#092B38] text-white font-sans antialiased selection:bg-[#E2552A] selection:text-white overflow-x-clip">
      {/* Glas-Navigation in Poseidonblau */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#092B38]/90 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3.5 font-semibold tracking-tight text-base sm:text-xl">
            <img
              src="/LogoSMQ.jpeg"
              alt="Strassenmarkierungen Qukani Logo"
              className="h-13 sm:h-15 w-auto object-contain rounded-lg bg-white p-0.5"
            />
            <span className="text-white">Strassenmarkierungen Qukani</span>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/80">
            <a href="#leistungen" className="hover:text-[#5AA9CF] transition-colors">
              Leistungen
            </a>
            <a href="#galerie" className="hover:text-[#5AA9CF] transition-colors">
              Galerie
            </a>
            <a href="#ueber-uns" className="hover:text-[#5AA9CF] transition-colors">
              Über uns
            </a>
            <a href="#kontakt" className="hover:text-[#5AA9CF] transition-colors">
              Kontakt & Zeiten
            </a>
          </nav>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full bg-[#E2552A] hover:bg-[#c9471f] text-white transition-all shadow-lg shadow-[#E2552A]/25 shrink-0"
          >
            WhatsApp Offerte
          </a>
        </div>
      </header>

      {/* HERO-SEKTION MIT CMC 60C-ST MARKIERUNGS-ANIMATION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#061E27] via-[#092B38] to-[#0B3444] border-b border-white/10">
        {/* Dezentes Asphalt-/Rastermuster im Hintergrund */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(#5AA9CF 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />

        <div className="relative max-w-6xl mx-auto px-6 pt-14 pb-20 md:pt-20 md:pb-28">
          {/* Standort-Badge in Fjordblau */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#5AA9CF]/15 border border-[#5AA9CF]/35 text-[#5AA9CF]">
              <span className="w-2 h-2 rounded-full bg-[#E2552A]" />
              Emmen LU • Zentralschweiz & Ganze Schweiz
            </span>

            <button
              type="button"
              onClick={() => setIntroKey((k) => k + 1)}
              className="text-xs text-white/60 hover:text-[#5AA9CF] transition-colors cursor-pointer"
            >
              ↻ Markierung erneut abspielen
            </button>
          </div>

          {/* Bühnen-Bereich: Gelbe Markierungslinie + Slogan links, CMC 60C-ST parkiert rechts */}
          <div
            key={introKey}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-end pt-2 pb-6"
          >
            {/* Linke Seite: Haupttitel über frisch gezogener gelber Linie */}
            <div className="lg:col-span-7 flex flex-col justify-end">
              <div className="animate-hero-title">
                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#5AA9CF] mb-3">
                  Strassen- & Industriemarkierungen
                </p>
                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.06] text-white mb-5">
                  Präzision auf jedem Meter.
                </h1>
              </div>

              {/* Gelber Markierungsstrich, der sich synchron zur Maschine zieht */}
              <div className="relative w-full py-2">
                <div className="h-3.5 sm:h-4 w-full rounded-sm bg-[#FACC15] shadow-[0_0_24px_rgba(250,204,21,0.45)] animate-yellow-line" />
              </div>

              <div className="animate-hero-title mt-6">
                <p className="text-base sm:text-lg text-white/80 font-normal leading-relaxed max-w-xl mb-8">
                  Professionelle Strassen-, Parkplatz-, Industrie- und Schulwegmarkierungen. Sauber ausgeführt, extrem langlebig und normgerecht.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="px-7 py-3.5 rounded-full font-semibold text-sm bg-[#E2552A] hover:bg-[#c9471f] text-white transition-all shadow-lg shadow-[#E2552A]/30"
                  >
                    Per WhatsApp anfragen
                  </a>
                  <a
                    href="#galerie"
                    className="px-7 py-3.5 rounded-full font-semibold text-sm bg-[#5AA9CF]/15 hover:bg-[#5AA9CF]/25 text-white border border-[#5AA9CF]/40 transition-all"
                  >
                    Unsere Arbeiten
                  </a>
                </div>
              </div>
            </div>

            {/* Rechte Seite: CMC 60C-ST fährt ein und parkiert rechts neben der Linie */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-end">
              <div className="w-full max-w-[340px] sm:max-w-[380px] animate-machine-drive">
                <CmcMachineSVG className="w-full h-auto" />
              </div>
              {/* Asphalt-Basislinie unter den Rädern */}
              <div className="w-full h-px bg-gradient-to-r from-transparent via-[#5AA9CF]/40 to-transparent -mt-2" />
            </div>
          </div>
        </div>
      </section>

      {/* LEISTUNGEN (Heller Kontrastbereich mit Poseidonblau- & Kürbispüree-Akzenten) */}
      <section id="leistungen" className="bg-[#F4F7F9] text-[#092B38] py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <div className="max-w-2xl mb-14">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#E2552A] mb-2">
                Leistungen
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
                Klare Linien für jede Fläche.
              </h2>
              <div className="h-1.5 w-24 bg-[#E2552A] rounded-full mt-4" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {LEISTUNGEN.map((item, idx) => (
              <ScrollReveal key={item.titel} delay={idx * 120}>
                <div className="h-full rounded-3xl bg-white border border-[#092B38]/10 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden bg-[#092B38]">
                    <img
                      src={item.bild}
                      alt={item.titel}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#5AA9CF]/15 text-[#092B38] mb-3">
                        {item.tag}
                      </span>
                      <h3 className="text-xl font-bold tracking-tight mb-3">{item.titel}</h3>
                      <p className="text-sm text-[#092B38]/75 leading-relaxed">{item.text}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#092B38]/10 flex items-center justify-between text-xs font-semibold text-[#E2552A]">
                      <span>VSS-Normkonform</span>
                      <span>→</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Banner Demarkierung & Sanierung in Poseidonblau */}
          <ScrollReveal delay={200} className="mt-8">
            <div className="rounded-3xl bg-[#092B38] text-white p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 border border-[#5AA9CF]/25">
              <div className="max-w-xl">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5AA9CF]">
                  28+ Jahre Erfahrung
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mt-2 mb-3">
                  Demarkierung & Sanierung
                </h3>
                <p className="text-white/75 leading-relaxed">
                  Wir entfernen alte Markierungen schonend und erneuern verblasste Linien – termingerecht, auch an Wochenenden oder nachts ohne Betriebsunterbruch.
                </p>
              </div>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 px-7 py-3.5 rounded-full text-sm font-semibold bg-[#E2552A] hover:bg-[#c9471f] text-white transition-all shadow-lg shadow-[#E2552A]/25"
              >
                Beratung vereinbaren
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* GALERIE-SEKTION IN POSEIDONBLAU */}
      <section id="galerie" className="bg-[#092B38] text-white py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#5AA9CF] mb-2">
                  Galerie
                </p>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
                  Unsere Arbeiten vor Ort.
                </h2>
              </div>

              {/* Filter-Tabs inkl. Allgemein */}
              <div className="flex flex-wrap gap-2">
                {KATEGORIEN.map((kat) => (
                  <button
                    key={kat}
                    type="button"
                    onClick={() => setAktiveKategorie(kat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      aktiveKategorie === kat
                        ? 'bg-[#E2552A] text-white shadow-md shadow-[#E2552A]/30'
                        : 'bg-white/10 text-white/75 hover:text-white hover:bg-white/15'
                    }`}
                  >
                    {kat}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {gefilterteBilder.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gefilterteBilder.map((item, idx) => (
                <ScrollReveal key={item.id} delay={(idx % 3) * 100}>
                  <div
                    onClick={() => setLightboxBild(item)}
                    className="group cursor-pointer rounded-3xl bg-[#0D394A] border border-white/10 overflow-hidden hover:border-[#5AA9CF]/60 transition-all duration-300"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#061E27]">
                      <img
                        src={item.bild}
                        alt={item.titel}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-xs font-semibold text-[#5AA9CF]">{item.kategorie}</span>
                      <h3 className="text-lg font-bold tracking-tight mt-1">{item.titel}</h3>
                      <p className="text-sm text-white/65 mt-0.5">{item.ort}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-[#0D394A] p-12 text-center border border-white/10">
              <p className="text-lg font-semibold mb-1">Weitere Projektfotos folgen in Kürze</p>
              <p className="text-sm text-white/70">
                In dieser Kategorie werden bald weitere Eindrücke unserer Einsätze veröffentlicht.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ÜBER UNS MIT ANIMIERTEN KENNZAHLEN */}
      <section id="ueber-uns" className="bg-white text-[#092B38] py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#E2552A] mb-2">
                Über Strassenmarkierungen Qukani
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
                Familienbetrieb aus Emmen mit Leidenschaft für Präzision.
              </h2>
              <p className="text-[#092B38]/75 text-lg leading-relaxed mb-8">
                Seit der Gründung 2016 verbindet Strassenmarkierungen Qukani über 28 Jahre Branchenerfahrung mit moderner Maschinentechnik. Ob einzelne Parkfelder, Pausenplätze oder grosse Industrieareale – wir arbeiten zuverlässig, sauber und termingerecht.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#092B38]/15">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#E2552A]">
                    <AnimatedCounter ziel={28} suffix="+" />
                  </div>
                  <div className="text-xs text-[#092B38]/70 mt-1">Jahre Erfahrung</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#092B38]">
                    <AnimatedCounter ziel={100} suffix="%" />
                  </div>
                  <div className="text-xs text-[#092B38]/70 mt-1">Schweizer Qualität</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#5AA9CF]">24/7</div>
                  <div className="text-xs text-[#092B38]/70 mt-1">Flexible Einsätze</div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="rounded-3xl bg-[#092B38] text-white p-8 sm:p-12 border border-[#5AA9CF]/30 shadow-xl">
              <blockquote className="text-xl sm:text-2xl font-medium tracking-tight leading-snug mb-6">
                „Eine saubere Markierung ist die Visitenkarte jedes Objekts und sorgt für Sicherheit ab der ersten Sekunde.“
              </blockquote>
              <div className="flex items-center gap-3.5">
                <img
                  src="/LogoSMQ.jpeg"
                  alt="Hasan Qukani"
                  className="w-12 h-12 rounded-full object-cover bg-white p-0.5"
                />
                <div>
                  <div className="font-bold text-sm">Hasan Qukani</div>
                  <div className="text-xs text-[#5AA9CF]">Geschäftsführer • Emmen LU</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* KONTAKT & ARBEITSZEITEN */}
      <footer id="kontakt" className="bg-[#061E27] text-white py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <img
                  src="/LogoSMQ.jpeg"
                  alt="Strassenmarkierungen Qukani Logo"
                  className="h-16 w-auto object-contain rounded-lg bg-white p-0.5 shrink-0"
                />
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
                    Projekt geplant?
                  </h2>
                  <p className="text-white/75 max-w-md">
                    Kontaktieren Sie uns direkt per WhatsApp, Telefon oder E-Mail für eine unverbindliche Besichtigung und Offerte vor Ort.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-[#25D366] text-black hover:brightness-105 transition-all"
                >
                  WhatsApp schreiben
                </a>
                <a
                  href="mailto:Qukani@hispeed.ch"
                  className="px-6 py-3.5 rounded-full text-sm font-semibold bg-[#E2552A] hover:bg-[#c9471f] text-white transition-all"
                >
                  Qukani@hispeed.ch
                </a>
                <a
                  href="https://instagram.com/strassenmarkierungen_qukani"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-full text-sm font-semibold bg-[#5AA9CF]/15 border border-[#5AA9CF]/35 text-[#5AA9CF] hover:bg-[#5AA9CF]/25 transition-all"
                >
                  Instagram @strassenmarkierungen_qukani
                </a>
              </div>

              <div className="text-base text-white/85 pt-1">
                Telefon :{' '}
                <a
                  href="tel:+41764886125"
                  className="font-bold text-white hover:text-[#5AA9CF] transition-colors"
                >
                  076 488 61 25
                </a>
              </div>
            </div>

            {/* Arbeitszeiten */}
            <div className="lg:col-span-5 rounded-3xl bg-[#092B38] border border-[#5AA9CF]/25 p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold tracking-tight">Arbeitszeiten</h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5AA9CF]">
                  <span className="w-2 h-2 rounded-full bg-[#E2552A]" />
                  Emmen LU
                </span>
              </div>
              <div className="space-y-2 text-sm">
                {OEFFNUNGSZEITEN.map((eintrag) => (
                  <div
                    key={eintrag.tag}
                    className="flex items-center justify-between py-2 border-b border-white/10 last:border-none"
                  >
                    <span className="text-white/70">{eintrag.tag}</span>
                    <span className="font-semibold text-white">{eintrag.zeit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/55">
            <div>© {new Date().getFullYear()} Strassenmarkierungen Qukani • Emmen, Luzern</div>
            <div>Präzision auf jedem Meter.</div>
          </div>
        </div>
      </footer>

      {/* Lightbox für Galerie-Bilder */}
      {lightboxBild && (
        <div
          onClick={() => setLightboxBild(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-[#092B38] rounded-3xl overflow-hidden shadow-2xl border border-[#5AA9CF]/30"
          >
            <img
              src={lightboxBild.bild}
              alt={lightboxBild.titel}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="p-6 flex items-center justify-between text-white">
              <div>
                <span className="text-xs text-[#5AA9CF] font-semibold">{lightboxBild.kategorie}</span>
                <h3 className="text-lg font-bold">{lightboxBild.titel}</h3>
                <p className="text-xs text-white/65">{lightboxBild.ort}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxBild(null)}
                className="px-4 py-2 rounded-full bg-[#E2552A] hover:bg-[#c9471f] text-xs font-semibold cursor-pointer"
              >
                Schliessen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
