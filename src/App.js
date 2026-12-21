import React, { useState, useEffect, useRef } from 'react';
import './App.css';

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
        visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-[0.98]'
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

function SpotlightCard({ children, className = '' }) {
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
      className={`relative overflow-hidden rounded-3xl border border-white/10 apple-card-dark transition-transform duration-500 hover:-translate-y-1 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(90, 169, 207, 0.16), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default function App() {
  const [aktiveKategorie, setAktiveKategorie] = useState('Alle');
  const [lightboxBild, setLightboxBild] = useState(null);
  const [introKey, setIntroKey] = useState(0);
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
    <div className="min-h-screen bg-[#061E27] text-white font-sans antialiased overflow-x-clip">
      {/* Gelb-Oranger Scroll-Fortschrittsstrich oben */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#FACC15] via-[#E2552A] to-[#5AA9CF] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Schwebender Glas-Header */}
      <header className="sticky top-0 z-40 w-full apple-glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3.5 min-w-0">
            <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 shadow-md overflow-hidden">
              <img
                src="/LogoSMQ.jpeg"
                alt="Strassenmarkierungen Qukani Logo"
                style={{ maxHeight: '40px', width: 'auto' }}
                className="object-contain"
              />
            </div>
            <div className="truncate">
              <div className="font-bold tracking-tight text-sm sm:text-lg text-white truncate">
                Strassenmarkierungen Qukani
              </div>
              <div className="text-[11px] text-[#5AA9CF] font-medium hidden sm:block">
                Emmen LU • Zentralschweiz
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/75">
            <a href="#leistungen" className="hover:text-white transition-colors">
              Leistungen
            </a>
            <a href="#galerie" className="hover:text-white transition-colors">
              Referenzen
            </a>
            <a href="#ueber-uns" className="hover:text-white transition-colors">
              Über uns
            </a>
            <a href="#kontakt" className="hover:text-white transition-colors">
              Kontakt & Zeiten
            </a>
          </nav>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#E2552A] hover:bg-[#c9471f] text-white shadow-lg shadow-[#E2552A]/30 shrink-0"
          >
            WhatsApp Offerte
          </a>
        </div>
      </header>

      {/* HERO-BÜHNE NACH SKIZZE: MASCHINE GRÖSSER BEI X, LINIE + TEXT DARAUF, REST VERSCHIEBT SICH DARUNTER */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#061E27]">
        {/* Hintergrundbild mit Parallax */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ transform: `translateY(${scrollY * 0.22}px)` }}
        >
          <img
            src="/Bild6.jpeg"
            alt="Strassenmarkierung Tempo-30-Zone"
            className="w-full h-full object-cover opacity-28 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061E27] via-[#092B38]/92 to-[#092B38]/72" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061E27] via-transparent to-[#061E27]/60" />
        </div>

        {/* Ambiente-Lichtakzente */}
        <div className="pointer-events-none absolute -top-24 right-1/4 w-[500px] h-[500px] rounded-full bg-[#5AA9CF]/15 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 left-10 w-[380px] h-[380px] rounded-full bg-[#E2552A]/12 blur-[120px]" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-12 md:py-16">
          {/* Obere Leiste: Badge + Replay */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-[#5AA9CF]/30 text-[#5AA9CF] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#E2552A] animate-pulse" />
              28+ Jahre Erfahrung • Ganze Schweiz
            </span>

            <button
              type="button"
              onClick={() => setIntroKey((k) => k + 1)}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10 text-white/75 hover:text-white cursor-pointer"
            >
              ↻ Animation wiederholen
            </button>
          </div>

          {/* HAUPT-CHOREOGRAFIE (key={introKey} für sauberes Wiederholen) */}
          <div key={introKey} className="flex flex-col">
            {/* OBERE BÜHNE: Links die gezogene gelbe Markierungsbahn + Text darauf, rechts bei X die grosse 3D-Maschine */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
              {/* LINKE SEITE (7 Spalten): Gelber Markierungsstreifen + Slogan darauf */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="hero-slogan-reveal mb-3">
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-[#5AA9CF]">
                    Strassen • Tiefgaragen • Industrie • Schulwege
                  </p>
                </div>

                {/* Gelbe Fahrbahn-Markierung, auf der der Haupttext erscheint */}
                <div className="relative w-full rounded-2xl overflow-hidden py-6 sm:py-8 px-6 sm:px-8 hero-line-paint bg-gradient-to-r from-[#EAB308] via-[#FACC15] to-[#FDE047] shadow-[0_12px_45px_rgba(250,204,21,0.38)] border-y-2 border-white/50">
                  {/* Feine Asphalt-/Kaltplastik-Textur auf der gelben Linie */}
                  <div
                    className="absolute inset-0 opacity-15 pointer-events-none"
                    style={{
                      backgroundImage: 'radial-gradient(#061E27 1px, transparent 1px)',
                      backgroundSize: '10px 10px',
                    }}
                  />

                  <h1 className="relative z-10 hero-slogan-reveal text-3xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.05] text-[#061E27]">
                    Präzision auf jedem Meter.
                  </h1>
                </div>
              </div>

              {/* RECHTE SEITE (5 Spalten, Position X): Grosse 3D CMC 60C-ST fährt ein & parkiert hier */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
                <div className="pointer-events-none absolute top-6 w-36 h-36 rounded-full bg-[#FF9F1C]/25 blur-3xl hero-beacon-ambient" />

                <div className="w-full hero-machine-enter">
                  <model-viewer
                    src="/cmc60.glb"
                    alt="CMC 60C-ST Kaltplastik-Markierungsmaschine in 3D"
                    camera-controls
                    disable-zoom
                    shadow-intensity="1.5"
                    shadow-softness="0.8"
                    exposure="1.15"
                    environment-image="neutral"
                    camera-orbit="-32deg 76deg 82%"
                    field-of-view="24deg"
                    interaction-prompt="none"
                    className="cmc-viewer"
                  />
                </div>

                {/* Standlinie & 360°-Hinweis unter der Maschine */}
                <div className="w-full h-[2px] bg-gradient-to-r from-[#FACC15] via-[#5AA9CF]/50 to-transparent -mt-4" />
                <div className="mt-3 inline-flex items-center gap-2 text-[11px] font-medium text-[#5AA9CF] bg-white/5 px-3.5 py-1 rounded-full border border-white/10">
                  <span>↻ 3D-Modell CMC 60C-ST: Ziehen zum Drehen</span>
                </div>
              </div>
            </div>

            {/* UNTERER BEREICH: Beschreibung & Buttons verschieben sich sauber unter die Markierung */}
            <div className="hero-subcontent-reveal mt-8 lg:mt-4 max-w-2xl">
              <p className="text-base sm:text-xl text-white/85 font-light leading-relaxed mb-8">
                Normgerechte Strassen-, Parkplatz- und Industriemarkierungen mit moderner Kaltplastik- und 2-Komponenten-Technik. Sauber, hochabriebfest und termingerecht.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 py-4 rounded-full font-semibold text-sm bg-[#E2552A] hover:bg-[#c9471f] text-white shadow-xl shadow-[#E2552A]/30 hover:scale-[1.02]"
                >
                  Unverbindliche Offerte anfragen
                </a>
                <a
                  href="#galerie"
                  className="px-8 py-4 rounded-full font-semibold text-sm bg-white/10 hover:bg-white/15 text-white border border-white/15 backdrop-blur-md"
                >
                  Projekte ansehen
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APPLE-STYLE BENTO-SHOWCASE DER LEISTUNGEN */}
      <section id="leistungen" className="relative py-28 md:py-36 bg-[#092B38] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="max-w-3xl mb-16">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#5AA9CF] mb-3">
                Leistungsspektrum
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                Klare Linien. Maximale Sicherheit.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Grosse Hauptkarte (7 Spalten) */}
            <Reveal className="lg:col-span-7">
              <SpotlightCard className="h-full flex flex-col justify-between group">
                <div className="p-8 sm:p-10">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#E2552A]/20 text-[#FF8A65] border border-[#E2552A]/30 mb-4">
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
                  <div className="h-64 sm:h-72 rounded-2xl overflow-hidden border border-white/10">
                    <img
                      src="/Bild1.jpeg"
                      alt="Industrie und Hallenmarkierung"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Rechte Spalte (5 Spalten) */}
            <Reveal delay={120} className="lg:col-span-5">
              <SpotlightCard className="h-full flex flex-col justify-between group">
                <div className="p-8 sm:p-10">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#5AA9CF]/20 text-[#5AA9CF] border border-[#5AA9CF]/30 mb-4">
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
                  <div className="h-64 sm:h-72 rounded-2xl overflow-hidden border border-white/10">
                    <img
                      src="/Bild6.jpeg"
                      alt="Tempo-30-Zone und Strassenmarkierung"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Untere Reihe: Links Schulwege (5 Spalten) */}
            <Reveal delay={180} className="lg:col-span-5">
              <SpotlightCard className="h-full flex flex-col justify-between group">
                <div className="p-8 sm:p-10">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#FACC15]/15 text-[#FACC15] border border-[#FACC15]/30 mb-4">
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
                  <div className="h-56 rounded-2xl overflow-hidden border border-white/10">
                    <img
                      src="/Bild5.jpeg"
                      alt="Pausenplatz und Schulwegmarkierung"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Untere Reihe: Rechts Demarkierung & Sanierung (7 Spalten) */}
            <Reveal delay={240} className="lg:col-span-7">
              <SpotlightCard className="h-full p-8 sm:p-12 flex flex-col justify-between bg-gradient-to-br from-[#0F4357] to-[#061E27]">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#E2552A] text-white mb-5">
                    Flexible Einsätze • 24/7
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-bold tracking-tight mb-4">
                    Demarkierung & Sanierung ohne Betriebsunterbruch
                  </h3>
                  <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-xl">
                    Wir entfernen bestehende Markierungen schonend und erneuern verblasste Linien – auf Wunsch auch nachts oder am Wochenende, damit Ihr Betrieb ungestört weiterläuft.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-sm text-[#5AA9CF] font-medium">
                    Kostenlose Besichtigung vor Ort in der ganzen Schweiz
                  </div>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-full text-sm font-semibold bg-[#E2552A] hover:bg-[#c9471f] text-white shadow-lg shadow-[#E2552A]/25"
                  >
                    Termin vereinbaren →
                  </a>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* REFERENZEN / GALERIE */}
      <section id="galerie" className="py-28 md:py-36 bg-[#061E27] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#5AA9CF] mb-3">
                  Referenzen
                </p>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
                  Unsere Arbeiten vor Ort.
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {KATEGORIEN.map((kat) => (
                  <button
                    key={kat}
                    type="button"
                    onClick={() => setAktiveKategorie(kat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      aktiveKategorie === kat
                        ? 'bg-[#E2552A] text-white shadow-lg shadow-[#E2552A]/30'
                        : 'bg-white/5 text-white/75 border border-white/10 hover:bg-white/10 hover:text-white'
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
                    className="group cursor-pointer rounded-3xl overflow-hidden border border-white/10 apple-card-dark hover:border-[#5AA9CF]/50 transition-all duration-500"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-black">
                      <img
                        src={item.bild}
                        alt={item.titel}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#061E27]/80 backdrop-blur-md text-[#5AA9CF] border border-white/10">
                        {item.kategorie}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold tracking-tight group-hover:text-[#5AA9CF] transition-colors">
                        {item.titel}
                      </h3>
                      <p className="text-sm text-white/60 mt-1">{item.ort}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl apple-card-dark border border-white/10 p-14 text-center">
              <p className="text-lg font-semibold mb-1">Weitere Projektfotos folgen in Kürze</p>
              <p className="text-sm text-white/65">
                In dieser Kategorie werden bald weitere Eindrücke unserer Einsätze veröffentlicht.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ÜBER UNS & KENNZAHLEN */}
      <section id="ueber-uns" className="py-28 md:py-36 bg-[#092B38] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#5AA9CF] mb-3">
                Über Strassenmarkierungen Qukani
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight mb-6">
                Familienbetrieb aus Emmen mit über 28 Jahren Erfahrung.
              </h2>
              <p className="text-white/75 text-lg leading-relaxed mb-10 max-w-2xl">
                Seit der Gründung 2016 verbindet Strassenmarkierungen Qukani jahrzehntelange Praxiserfahrung mit moderner Kaltplastik- und Maschinentechnik. Ob einzelne Parkfelder, Schulwege oder grosse Industrieareale – wir stehen für saubere Ausführung und Handschlagqualität.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
                <div>
                  <div className="text-3xl sm:text-5xl font-extrabold text-[#E2552A]">
                    <Counter to={28} suffix="+" />
                  </div>
                  <div className="text-xs sm:text-sm text-white/65 mt-2">Jahre Erfahrung</div>
                </div>
                <div>
                  <div className="text-3xl sm:text-5xl font-extrabold text-white">
                    <Counter to={100} suffix="%" />
                  </div>
                  <div className="text-xs sm:text-sm text-white/65 mt-2">Schweizer Qualität</div>
                </div>
                <div>
                  <div className="text-3xl sm:text-5xl font-extrabold text-[#5AA9CF]">24/7</div>
                  <div className="text-xs sm:text-sm text-white/65 mt-2">Flexible Einsätze</div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-5">
            <SpotlightCard className="p-8 sm:p-12">
              <blockquote className="text-xl sm:text-2xl font-medium tracking-tight leading-relaxed text-white mb-8">
                „Eine saubere Markierung ist die Visitenkarte jedes Objekts und sorgt für Sicherheit ab der ersten Sekunde.“
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src="/LogoSMQ.jpeg"
                    alt="Hasan Qukani"
                    style={{ maxHeight: '36px', width: 'auto' }}
                    className="object-contain"
                  />
                </div>
                <div>
                  <div className="font-bold text-base">Hasan Qukani</div>
                  <div className="text-xs text-[#5AA9CF]">Geschäftsführer • Emmen LU</div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* KONTAKT & ARBEITSZEITEN */}
      <footer id="kontakt" className="bg-[#061E27] text-white py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-white p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src="/LogoSMQ.jpeg"
                    alt="Strassenmarkierungen Qukani Logo"
                    style={{ maxHeight: '44px', width: 'auto' }}
                    className="object-contain"
                  />
                </div>
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                    Projekt geplant?
                  </h2>
                  <p className="text-sm text-[#5AA9CF] font-medium mt-0.5">
                    Unverbindliche Besichtigung & Offerte vor Ort
                  </p>
                </div>
              </div>

              <p className="text-white/75 max-w-lg leading-relaxed">
                Kontaktieren Sie uns direkt per WhatsApp, Telefon oder E-Mail. Wir beraten Sie persönlich und erstellen Ihnen rasch eine transparente Offerte.
              </p>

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
                  className="px-6 py-3.5 rounded-full text-sm font-semibold bg-[#E2552A] hover:bg-[#c9471f] text-white"
                >
                  Qukani@hispeed.ch
                </a>
                <a
                  href="https://instagram.com/strassenmarkierungen_qukani"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-full text-sm font-semibold bg-[#5AA9CF]/15 border border-[#5AA9CF]/35 text-[#5AA9CF] hover:bg-[#5AA9CF]/25"
                >
                  Instagram @strassenmarkierungen_qukani
                </a>
              </div>

              <div className="text-base text-white/85 pt-1">
                Telefon :{' '}
                <a
                  href="tel:+41764886125"
                  className="font-bold text-white hover:text-[#5AA9CF]"
                >
                  076 488 61 25
                </a>
              </div>
            </div>

            {/* Arbeitszeiten */}
            <div className="lg:col-span-5 rounded-3xl apple-card-dark border border-white/10 p-7 sm:p-8">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold tracking-tight">Arbeitszeiten</h3>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#5AA9CF]">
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

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/50">
            <div>© {new Date().getFullYear()} Strassenmarkierungen Qukani • Emmen, Luzern</div>
            <div>Präzision auf jedem Meter.</div>
          </div>
        </div>
      </footer>

      {/* Lightbox */}
      {lightboxBild && (
        <div
          onClick={() => setLightboxBild(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl border border-[#5AA9CF]/30 apple-card-dark"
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
                className="px-5 py-2.5 rounded-full bg-[#E2552A] hover:bg-[#c9471f] text-xs font-semibold cursor-pointer"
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
