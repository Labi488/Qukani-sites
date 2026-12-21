import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const WHATSAPP_NUMMER = '41764886125';
const WHATSAPP_TEXT = encodeURIComponent(
  'Grüezi Herr Qukani, ich interessiere mich für eine unverbindliche Offerte für Strassen-/Parkplatzmarkierungen.'
);
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMMER}?text=${WHATSAPP_TEXT}`;

const LOGO_URL = '/Bild%2021.12.26%20um%2019.37-Photoroom.png';

const OEFFNUNGSZEITEN = [
  { tag: 'Montag', zeit: '07:30 – 18:00 Uhr' },
  { tag: 'Dienstag', zeit: '07:30 – 18:00 Uhr' },
  { tag: 'Mittwoch', zeit: '07:30 – 18:00 Uhr' },
  { tag: 'Donnerstag', zeit: '07:30 – 18:00 Uhr' },
  { tag: 'Freitag', zeit: '07:30 – 18:00 Uhr' },
  { tag: 'Samstag', zeit: '07:30 – 12:00 Uhr' },
  { tag: 'Sonntag', zeit: 'Geschlossen' },
];

// Hier kannst du die nächsten Maschinen deines Vaters eintragen, sobald die .glb-Dateien in public/ liegen!
const MASCHINEN_PARK = [
  {
    id: 'cmc-60c-st',
    kategorie: 'Kaltplastik-Technik',
    name: 'CMC 60C-ST',
    untertitel: 'Kompakte Hochleistungs-Kaltplastikmaschine',
    beschreibung:
      'Ideal für präzise Leitlinien, Parkfelder, Piktogramme und strukturierte Kaltplastik-Markierungen auf Strassen, in Tiefgaragen und auf Industriearealen.',
    merkmale: ['Exakte Linienführung', '2-Komponenten / Kaltplastik', 'Wendig & kompakt'],
    glbDatei: '/cmc60.glb',
    verfuegbar: true,
  },
  {
    id: 'maschine-2',
    kategorie: 'Airless / Farbspritztechnik',
    name: 'Weitere Maschine #2',
    untertitel: '3D-Modell folgt in Kürze',
    beschreibung:
      'Hier wird die nächste Markierungsmaschine aus unserem Fuhrpark inklusive 360°-Ansicht und technischen Einsatzbereichen vorgestellt.',
    merkmale: ['Grossflächen & Fahrbahnen', 'Hohe Flächenleistung', 'VSS-Normkonform'],
    glbDatei: '/maschine2.glb',
    verfuegbar: false,
  },
  {
    id: 'maschine-3',
    kategorie: 'Demarkierung & Spezialtechnik',
    name: 'Weitere Maschine #3',
    untertitel: '3D-Modell folgt in Kürze',
    beschreibung:
      'Spezialausrüstung für schonende Demarkierung, Vorbehandlung und präzise Detailarbeiten auf Asphalt- und Betonböden.',
    merkmale: ['Untergrundschonend', 'Saubere Kanten', 'Flexible Einsätze'],
    glbDatei: '/maschine3.glb',
    verfuegbar: false,
  },
];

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

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(node);
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`transition-all duration-1000 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.3 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let raf;
    const start = performance.now();
    const duration = 1400;
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(Math.round(eased * to));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [started, to]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

// Geometrisch-eckige Präzisionskarte mit feinen Ecken-Markierungen und Spotlight
function PrecisionCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const [pos, setPos] = useState({ x: -300, y: -300 });

  const handleMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: -300, y: -300 })}
      className={`relative overflow-hidden rounded-none border border-white/15 obsidian-card transition-all duration-300 hover:border-[#FACC15]/50 ${className}`}
    >
      {/* Dezente technische Ecken-Akzente */}
      <span className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#FACC15]/70 z-20" />
      <span className="pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#F97316]/70 z-20" />

      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(249, 115, 22, 0.14), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default function App() {
  const [aktiveKategorie, setAktiveKategorie] = useState('Alle');
  const [lightboxBild, setLightboxBild] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrollY(top);
      setScrollProgress(height > 0 ? Math.min((top / height) * 100, 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const gefilterteBilder =
    aktiveKategorie === 'Alle'
      ? GALERIE_BILDER
      : GALERIE_BILDER.filter((item) => item.kategorie === aktiveKategorie);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white font-sans antialiased overflow-x-clip">
      {/* Gelb-Oranger Scroll-Fortschrittsstrich oben */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#FACC15] via-[#F97316] to-white transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Glas-Header (ohne kleines Logo oben links) */}
      <header className="sticky top-0 z-40 w-full obsidian-glass border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 min-w-0">
            <span className="w-1.5 h-8 bg-gradient-to-b from-[#FACC15] to-[#F97316] shrink-0" />
            <div className="truncate">
              <div className="font-bold tracking-tight text-sm sm:text-lg text-white truncate">
                Strassenmarkierungen Qukani
              </div>
              <div className="text-[11px] text-[#FACC15] font-medium uppercase tracking-wider hidden sm:block">
                Emmen LU • Zentralschweiz
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/75">
            <a href="#leistungen" className="hover:text-[#FACC15] transition-colors">
              Leistungen
            </a>
            <a href="#maschinenpark" className="hover:text-[#FACC15] transition-colors">
              Maschinenpark 3D
            </a>
            <a href="#galerie" className="hover:text-[#FACC15] transition-colors">
              Referenzen
            </a>
            <a href="#ueber-uns" className="hover:text-[#FACC15] transition-colors">
              Über uns
            </a>
            <a href="#kontakt" className="hover:text-[#FACC15] transition-colors">
              Kontakt & Zeiten
            </a>
          </nav>

          {/* Klickbarer Action-Button -> rundlich */}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#F97316] hover:bg-[#ea580c] text-white shadow-lg shadow-[#F97316]/25 shrink-0"
          >
            WhatsApp Offerte
          </a>
        </div>
      </header>

      {/* HERO-SEKTION MIT SICHTBAREM HINTERGRUNDBILD & FREIGESTELLTEM LOGO RECHTS NEBEN DEM TITEL */}
      <section className="relative min-h-[86vh] flex items-center overflow-hidden bg-[#0A0A0B]">
        {/* Deutlich sichtbares Hintergrundbild mit Parallax */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ transform: `translateY(${scrollY * 0.18}px)` }}
        >
          <img
            src="/Bild6.jpeg"
            alt="Strassenmarkierung Tempo-30-Zone"
            className="w-full h-full object-cover opacity-55 scale-105 contrast-105"
          />
          {/* Links dunkler für perfekte Textlesbarkeit, rechts offen damit das Einsatzfoto stark sichtbar bleibt */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/95 via-[#0A0A0B]/72 to-[#0A0A0B]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-[#0A0A0B]/45" />
        </div>

        {/* Dezentes geometrisches Vermessungs-Raster */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-20 md:py-28 hero-enter">
          {/* Eckiges Status-Label */}
          <div className="mb-8">
            <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-none text-xs font-semibold uppercase tracking-widest bg-black/60 backdrop-blur-md border border-[#FACC15]/60 text-[#FACC15]">
              <span className="w-2 h-2 bg-[#F97316]" />
              28+ Jahre Erfahrung • Ganze Schweiz
            </span>
          </div>

          {/* 2-Spalten-Hero: Links Text, rechts auf der freien Seite das freigestellte Logo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Linke Spalte (7 Spalten) */}
            <div className="lg:col-span-7 border-l-2 border-[#FACC15] pl-6 sm:pl-10">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-[#F97316] mb-4">
                Strassen • Tiefgaragen • Industrie • Schulwege
              </p>

              <h1 className="text-5xl sm:text-7xl xl:text-8xl font-extrabold tracking-tight leading-[1.02] text-white mb-6">
                Präzision auf
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FACC15] via-[#F97316] to-white">
                  jedem Meter.
                </span>
              </h1>

              {/* Klare eckige Markierungslinie */}
              <div className="w-48 h-1.5 bg-gradient-to-r from-[#FACC15] to-[#F97316] mb-8" />

              <p className="text-base sm:text-xl text-white/90 font-light leading-relaxed max-w-2xl mb-10 drop-shadow">
                Normgerechte Strassen-, Parkplatz- und Industriemarkierungen mit moderner Kaltplastik- und 2-Komponenten-Technik. Sauber, hochabriebfest und termingerecht.
              </p>

              {/* Klickbare Buttons mit Funktion -> rundlich */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 py-4 rounded-full font-semibold text-sm bg-[#F97316] hover:bg-[#ea580c] text-white shadow-xl shadow-[#F97316]/30"
                >
                  Unverbindliche Offerte anfragen
                </a>
                <a
                  href="#maschinenpark"
                  className="px-8 py-4 rounded-full font-semibold text-sm bg-black/55 hover:bg-black/75 text-white border border-white/25 backdrop-blur-md"
                >
                  Maschinenpark in 3D
                </a>
              </div>
            </div>

            {/* Rechte Spalte (5 Spalten): Freigestelltes Logo ohne weissen Kasten */}
            <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
              <div className="w-full max-w-md lg:max-w-lg p-4 flex items-center justify-center">
                <img
                  src={LOGO_URL}
                  alt="Strassenmarkierung Qukani Logo"
                  style={{
                    filter:
                      'drop-shadow(0 0 18px rgba(255, 255, 255, 0.55)) drop-shadow(0 12px 28px rgba(0, 0, 0, 0.75))',
                  }}
                  className="w-full h-auto max-h-60 sm:max-h-72 object-contain select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEISTUNGSSPEKTRUM (GEOMETRISCHES BENTO-RASTER) */}
      <section id="leistungen" className="relative py-28 md:py-36 bg-[#111114] border-t border-white/15">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="max-w-3xl mb-16">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FACC15] mb-3">
                Leistungsspektrum
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-white">
                Klare Linien. Maximale Sicherheit.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Grosse Hauptkarte (7 Spalten) */}
            <Reveal className="lg:col-span-7">
              <PrecisionCard className="h-full flex flex-col justify-between group">
                <div className="p-8 sm:p-10">
                  <span className="inline-block px-3 py-1 rounded-none text-xs font-semibold uppercase tracking-wider bg-[#F97316]/15 text-[#F97316] border border-[#F97316]/40 mb-4">
                    Industrie & Tiefgaragen
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                    Logistikhallen, Staplerwege & Einstellhallen
                  </h3>
                  <p className="text-white/75 leading-relaxed max-w-xl">
                    Millimetergenaue Fahrspuren, Sicherheitszonen, Rampen- und Säulenschutz sowie übersichtliche Parkfelder und Personenleitsysteme für reibungslose Abläufe.
                  </p>
                </div>
                <div className="px-6 pb-6">
                  <div className="h-64 sm:h-72 rounded-none overflow-hidden border border-white/15">
                    <img
                      src="/Bild1.jpeg"
                      alt="Industrie und Hallenmarkierung"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </PrecisionCard>
            </Reveal>

            {/* Rechte Spalte (5 Spalten) */}
            <Reveal delay={120} className="lg:col-span-5">
              <PrecisionCard className="h-full flex flex-col justify-between group">
                <div className="p-8 sm:p-10">
                  <span className="inline-block px-3 py-1 rounded-none text-xs font-semibold uppercase tracking-wider bg-[#FACC15]/15 text-[#FACC15] border border-[#FACC15]/40 mb-4">
                    Strasse & Verkehr
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                    Strassen, Tempo-30 & Parkplätze
                  </h3>
                  <p className="text-white/75 leading-relaxed">
                    Leitlinien, Radstreifen, Kundenparkplätze und Piktogramme mit hochabriebfester 2-Komponenten- und Kaltplastiktechnik nach VSS-Norm.
                  </p>
                </div>
                <div className="px-6 pb-6">
                  <div className="h-64 sm:h-72 rounded-none overflow-hidden border border-white/15">
                    <img
                      src="/Bild6.jpeg"
                      alt="Tempo-30-Zone und Strassenmarkierung"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </PrecisionCard>
            </Reveal>

            {/* Untere Reihe: Links Schulwege (5 Spalten) */}
            <Reveal delay={180} className="lg:col-span-5">
              <PrecisionCard className="h-full flex flex-col justify-between group">
                <div className="p-8 sm:p-10">
                  <span className="inline-block px-3 py-1 rounded-none text-xs font-semibold uppercase tracking-wider bg-white/10 text-white border border-white/25 mb-4">
                    Spezial & Schulwege
                  </span>
                  <h3 className="text-2xl font-bold tracking-tight mb-3">
                    Schulwegsicherung & Pausenplätze
                  </h3>
                  <p className="text-white/75 leading-relaxed">
                    Farbenfrohe Hüpfspiele, Zahlenfelder und gut sichtbare Begegnungszonen für maximale Sicherheit rund um Schulanlagen.
                  </p>
                </div>
                <div className="px-6 pb-6">
                  <div className="h-56 rounded-none overflow-hidden border border-white/15">
                    <img
                      src="/Bild5.jpeg"
                      alt="Pausenplatz und Schulwegmarkierung"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </PrecisionCard>
            </Reveal>

            {/* Untere Reihe: Rechts Demarkierung & Sanierung (7 Spalten) */}
            <Reveal delay={240} className="lg:col-span-7">
              <PrecisionCard className="h-full p-8 sm:p-12 flex flex-col justify-between bg-gradient-to-br from-[#1C1C21] to-[#0A0A0B]">
                <div>
                  <span className="inline-block px-3 py-1 rounded-none text-xs font-semibold uppercase tracking-wider bg-[#F97316] text-white mb-5">
                    Flexible Einsätze • 24/7
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-bold tracking-tight mb-4">
                    Demarkierung & Sanierung ohne Betriebsunterbruch
                  </h3>
                  <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-xl">
                    Wir entfernen bestehende Markierungen schonend und erneuern verblasste Linien – auf Wunsch auch nachts oder am Wochenende, damit Ihr Betrieb ungestört weiterläuft.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-sm text-[#FACC15] font-medium">
                    Kostenlose Besichtigung vor Ort in der ganzen Schweiz
                  </div>
                  {/* Button mit Funktion -> rundlich */}
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-full text-sm font-semibold bg-[#F97316] hover:bg-[#ea580c] text-white shadow-lg shadow-[#F97316]/25"
                  >
                    Termin vereinbaren →
                  </a>
                </div>
              </PrecisionCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MASCHINENPARK IN 3D (NEBENEINANDER MIT ERKLÄRUNG) */}
      <section id="maschinenpark" className="py-28 md:py-36 bg-[#0A0A0B] border-t border-white/15">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
                  Technik & Ausrüstung
                </p>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-white">
                  Unser Maschinenpark in 3D.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-white/70 max-w-md border-l border-[#FACC15]/50 pl-4">
                Modernste Markierungsmaschinen für jedes Einsatzgebiet – drehen Sie unsere Maschinen interaktiv in 360°.
              </p>
            </div>
          </Reveal>

          {/* 3er-Grid nebeneinander für alle Maschinen */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {MASCHINEN_PARK.map((maschine, idx) => (
              <Reveal key={maschine.id} delay={idx * 120}>
                <PrecisionCard className="h-full flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-block px-3 py-1 rounded-none text-[11px] font-bold uppercase tracking-wider bg-[#FACC15]/15 text-[#FACC15] border border-[#FACC15]/40">
                        {maschine.kategorie}
                      </span>
                      {maschine.verfuegbar && (
                        <span className="inline-block px-2.5 py-0.5 rounded-none text-[10px] font-semibold uppercase tracking-wider bg-white/10 text-white/80 border border-white/15">
                          360° 3D
                        </span>
                      )}
                    </div>

                    {/* Eckige 3D-Bühne der Maschine */}
                    <div className="relative rounded-none bg-gradient-to-b from-white/[0.04] to-black/70 border border-white/15 mb-6 overflow-hidden flex items-center justify-center">
                      {maschine.verfuegbar ? (
                        <div className="w-full">
                          <model-viewer
                            src={maschine.glbDatei}
                            alt={`${maschine.name} in 3D`}
                            camera-controls
                            auto-rotate
                            auto-rotate-delay="1000"
                            rotation-per-second="18deg"
                            disable-zoom
                            shadow-intensity="1.4"
                            shadow-softness="0.8"
                            exposure="1.15"
                            environment-image="neutral"
                            camera-orbit="-32deg 76deg 38%"
                            field-of-view="11deg"
                            interaction-prompt="none"
                            className="machine-3d"
                          />
                          <div className="pb-3 text-center">
                            <span className="inline-block px-3 py-1 rounded-none text-[11px] font-medium text-white/65 bg-black/75 border border-white/15">
                              ↻ Mit Maus oder Finger drehen
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="h-[320px] sm:h-[360px] w-full flex flex-col items-center justify-center p-6 text-center">
                          <div className="w-12 h-12 rounded-none border border-[#F97316]/50 bg-[#F97316]/10 flex items-center justify-center text-[#F97316] font-bold text-lg mb-4">
                            3D
                          </div>
                          <p className="text-sm font-semibold text-white/85 mb-1">
                            3D-Modell wird ergänzt
                          </p>
                          <p className="text-xs text-white/50 max-w-[220px]">
                            Hier erscheint das nächste .glb-Modell aus unserem Fuhrpark.
                          </p>
                        </div>
                      )}
                    </div>

                    <h3 className="text-2xl font-bold tracking-tight text-white mb-1">
                      {maschine.name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316] mb-3">
                      {maschine.untertitel}
                    </p>
                    <p className="text-sm text-white/75 leading-relaxed mb-6">
                      {maschine.beschreibung}
                    </p>
                  </div>

                  {/* Technische Stichpunkte -> ECKIGE Tags */}
                  <div className="pt-4 border-t border-white/15 flex flex-wrap gap-2">
                    {maschine.merkmale.map((punkt) => (
                      <span
                        key={punkt}
                        className="px-2.5 py-1 rounded-none text-[11px] font-medium bg-white/5 text-white/80 border border-white/15"
                      >
                        {punkt}
                      </span>
                    ))}
                  </div>
                </PrecisionCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REFERENZEN / GALERIE */}
      <section id="galerie" className="py-28 md:py-36 bg-[#111114] border-t border-white/15">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FACC15] mb-3">
                  Referenzen
                </p>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
                  Unsere Arbeiten vor Ort.
                </h2>
              </div>

              {/* Filter-Buttons haben eine Funktion -> rundlich */}
              <div className="flex flex-wrap gap-2">
                {KATEGORIEN.map((kat) => (
                  <button
                    key={kat}
                    type="button"
                    onClick={() => setAktiveKategorie(kat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      aktiveKategorie === kat
                        ? 'bg-[#F97316] text-white shadow-lg shadow-[#F97316]/30'
                        : 'bg-white/5 text-white/75 border border-white/15 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {kat}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {gefilterteBilder.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {gefilterteBilder.map((item, idx) => (
                <Reveal key={item.id} delay={(idx % 3) * 100}>
                  <div
                    onClick={() => setLightboxBild(item)}
                    className="group cursor-pointer rounded-none overflow-hidden border border-white/15 obsidian-card hover:border-[#FACC15]/60 transition-all duration-300"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-black border-b border-white/10">
                      <img
                        src={item.bild}
                        alt={item.titel}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-none text-[11px] font-semibold uppercase tracking-wider bg-black/85 backdrop-blur-md text-[#FACC15] border border-[#FACC15]/40">
                        {item.kategorie}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold tracking-tight group-hover:text-[#FACC15] transition-colors">
                        {item.titel}
                      </h3>
                      <p className="text-sm text-white/60 mt-1">{item.ort}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-none obsidian-card border border-white/15 p-14 text-center">
              <p className="text-lg font-semibold mb-1">Weitere Projektfotos folgen in Kürze</p>
              <p className="text-sm text-white/65">
                In dieser Kategorie werden bald weitere Eindrücke unserer Einsätze veröffentlicht.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ÜBER UNS & KENNZAHLEN */}
      <section id="ueber-uns" className="py-28 md:py-36 bg-[#0A0A0B] border-t border-white/15">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
                Über Strassenmarkierungen Qukani
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight mb-6">
                Familienbetrieb aus Emmen mit über 28 Jahren Erfahrung.
              </h2>
              <p className="text-white/75 text-lg leading-relaxed mb-10 max-w-2xl">
                Seit der Gründung 2016 verbindet Strassenmarkierungen Qukani jahrzehntelange Praxiserfahrung mit moderner Kaltplastik- und Maschinentechnik. Ob einzelne Parkfelder, Schulwege oder grosse Industrieareale – wir stehen für saubere Ausführung und Handschlagqualität.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/15">
                <div className="border-l-2 border-[#F97316] pl-4">
                  <div className="text-3xl sm:text-5xl font-extrabold text-[#F97316]">
                    <Counter to={28} suffix="+" />
                  </div>
                  <div className="text-xs sm:text-sm text-white/65 mt-2">Jahre Erfahrung</div>
                </div>
                <div className="border-l-2 border-white pl-4">
                  <div className="text-3xl sm:text-5xl font-extrabold text-white">
                    <Counter to={100} suffix="%" />
                  </div>
                  <div className="text-xs sm:text-sm text-white/65 mt-2">Schweizer Qualität</div>
                </div>
                <div className="border-l-2 border-[#FACC15] pl-4">
                  <div className="text-3xl sm:text-5xl font-extrabold text-[#FACC15]">24/7</div>
                  <div className="text-xs sm:text-sm text-white/65 mt-2">Flexible Einsätze</div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-5">
            <PrecisionCard className="p-8 sm:p-12">
              <blockquote className="text-xl sm:text-2xl font-medium tracking-tight leading-relaxed text-white mb-8">
                „Eine saubere Markierung ist die Visitenkarte jedes Objekts und sorgt für Sicherheit ab der ersten Sekunde.“
              </blockquote>
              <div className="flex items-center justify-between gap-4 pt-6 border-t border-white/15">
                <div>
                  <div className="font-bold text-base">Hasan Qukani</div>
                  <div className="text-xs text-[#FACC15] uppercase tracking-wider">
                    Geschäftsführer • Emmen LU
                  </div>
                </div>
                <img
                  src={LOGO_URL}
                  alt="Strassenmarkierung Qukani"
                  style={{ filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.45))' }}
                  className="h-12 w-auto object-contain"
                />
              </div>
            </PrecisionCard>
          </Reveal>
        </div>
      </section>

      {/* KONTAKT & ARBEITSZEITEN */}
      <footer id="kontakt" className="bg-[#111114] text-white py-24 border-t border-white/15">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15 items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Projekt geplant?
                </h2>
                <p className="text-sm text-[#FACC15] font-medium mt-1">
                  Unverbindliche Besichtigung & Offerte vor Ort
                </p>
              </div>

              <p className="text-white/75 max-w-lg leading-relaxed">
                Kontaktieren Sie uns direkt per WhatsApp, Telefon oder E-Mail. Wir beraten Sie persönlich und erstellen Ihnen rasch eine transparente Offerte.
              </p>

              {/* Buttons mit Funktion -> rundlich */}
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-full text-sm font-semibold bg-[#25D366] text-black hover:brightness-105"
                >
                  WhatsApp schreiben
                </a>
                <a
                  href="mailto:Qukani@hispeed.ch"
                  className="px-6 py-3.5 rounded-full text-sm font-semibold bg-[#F97316] hover:bg-[#ea580c] text-white"
                >
                  Qukani@hispeed.ch
                </a>
                <a
                  href="https://instagram.com/strassenmarkierungen_qukani"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-full text-sm font-semibold bg-white/10 border border-white/20 text-white hover:bg-white/15"
                >
                  Instagram @strassenmarkierungen_qukani
                </a>
              </div>

              <div className="text-base text-white/85 pt-1">
                Telefon :{' '}
                <a
                  href="tel:+41764886125"
                  className="font-bold text-white hover:text-[#FACC15]"
                >
                  076 488 61 25
                </a>
              </div>
            </div>

            {/* Eckige Arbeitszeiten-Box */}
            <div className="lg:col-span-5 rounded-none obsidian-card border border-white/15 p-7 sm:p-8">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold tracking-tight">Arbeitszeiten</h3>
                <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-none text-xs font-semibold uppercase tracking-wider bg-[#FACC15]/10 border border-[#FACC15]/30 text-[#FACC15]">
                  <span className="w-2 h-2 bg-[#F97316]" />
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

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/50">
            <div>© {new Date().getFullYear()} Strassenmarkierungen Qukani • Emmen, Luzern</div>
            <div>Präzision auf jedem Meter.</div>
          </div>
        </div>
      </footer>

      {/* Eckige Lightbox */}
      {lightboxBild && (
        <div
          onClick={() => setLightboxBild(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full rounded-none overflow-hidden shadow-2xl border border-[#FACC15]/40 obsidian-card"
          >
            <img
              src={lightboxBild.bild}
              alt={lightboxBild.titel}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="p-6 flex items-center justify-between text-white border-t border-white/15">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-none text-xs uppercase tracking-wider bg-[#FACC15]/15 text-[#FACC15] border border-[#FACC15]/30 font-semibold mb-1">
                  {lightboxBild.kategorie}
                </span>
                <h3 className="text-lg font-bold">{lightboxBild.titel}</h3>
                <p className="text-xs text-white/65">{lightboxBild.ort}</p>
              </div>
              {/* Button mit Funktion -> rundlich */}
              <button
                type="button"
                onClick={() => setLightboxBild(null)}
                className="px-5 py-2.5 rounded-full bg-[#F97316] hover:bg-[#ea580c] text-xs font-semibold cursor-pointer"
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
