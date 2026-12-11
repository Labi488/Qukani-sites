import React, { useState } from 'react';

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

const BEREICHE = [
  {
    titel: 'Strassenmarkierung',
    beschreibung: 'Leitlinien, Tempo-30-Zonen, Randmarkierungen und normgerechte Verkehrsführung.',
    bild: '/Bild6.jpeg',
  },
  {
    titel: 'Tiefgaragen & Parkplätze',
    beschreibung: 'Parkfelder, Anlieferungszonen, Parkverbote und klare Personenleitsysteme.',
    bild: '/Bild3.jpeg',
  },
  {
    titel: 'Industrie & Hallen',
    beschreibung: 'Staplerwege, Sicherheitszonen sowie Rampen- und Säulenschutz.',
    bild: '/Bild1.jpeg',
  },
  {
    titel: 'Spezial & Schulwege',
    beschreibung: 'Farbige Begegnungszonen, Schulweg-Sicherung und Pausenplatz-Spiele.',
    bild: '/Bild5.jpeg',
  },
];

const ALLGEMEINE_FOTOS = [
  // { id: 101, kategorie: 'Allgemein', titel: 'Einsatz vor Ort', ort: 'Zentralschweiz', bild: '/Bild10.jpeg' },
];

const PROJEKTE = [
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

export default function App() {
  const [menuOffen, setMenuOffen] = useState(false);
  const [aktiverBereich, setAktiverBereich] = useState(0);
  const [aktiveKategorie, setAktiveKategorie] = useState('Alle');
  const [slideIndex, setSlideIndex] = useState(0);
  const [lightboxBild, setLightboxBild] = useState(null);

  const gefilterteBilder =
    aktiveKategorie === 'Alle'
      ? PROJEKTE
      : PROJEKTE.filter((item) => item.kategorie === aktiveKategorie);

  const aktivesProjekt = PROJEKTE[slideIndex];
  const vorherigesProjekt = () =>
    setSlideIndex((prev) => (prev === 0 ? PROJEKTE.length - 1 : prev - 1));
  const naechstesProjekt = () =>
    setSlideIndex((prev) => (prev === PROJEKTE.length - 1 ? 0 : prev + 1));

  return (
    <div className="min-h-screen bg-white text-[#1F1F1F] font-sans antialiased overflow-x-clip">
      {/* Fixierter Header mit Menü-Button */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#1F1F1F]/80 backdrop-blur-md border-b border-white/10 text-white">
        <div className="h-16 sm:h-20 flex items-stretch w-full">
          <button
            type="button"
            onClick={() => setMenuOffen((v) => !v)}
            aria-label="Menü umschalten"
            className="shrink-0 flex flex-col justify-center gap-1.5 px-5 sm:px-7 border-r border-white/10 hover:bg-white/5 transition-colors cursor-pointer"
          >
            <span className="w-6 h-0.5 bg-white" />
            <span className="w-6 h-0.5 bg-white" />
            <span className="w-6 h-0.5 bg-white" />
          </button>

          <div className="w-full flex items-center justify-between px-4 sm:px-8">
            <a href="#" className="flex items-center gap-3 font-semibold tracking-tight text-sm sm:text-lg">
              <img
                src="/LogoSMQ.jpeg"
                alt="Strassenmarkierungen Qukani Logo"
                className="h-10 sm:h-12 w-auto object-contain rounded"
              />
              <span>Strassenmarkierungen Qukani</span>
            </a>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-4 sm:px-5 py-2.5 rounded-md bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-medium transition-colors shrink-0"
            >
              Offerte anfragen
            </a>
          </div>
        </div>
      </header>

      {/* Vollbild-Navigation */}
      {menuOffen && (
        <div className="fixed inset-0 z-40 bg-orange-500 text-white grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-between p-8 sm:p-16 pt-28 sm:pt-32">
            <nav className="flex flex-col gap-5 text-3xl sm:text-4xl font-bold">
              <a href="#ueber-uns" onClick={() => setMenuOffen(false)} className="hover:opacity-80">
                Wer wir sind
              </a>
              <a href="#bereiche" onClick={() => setMenuOffen(false)} className="hover:opacity-80">
                Leistungsbereiche
              </a>
              <a href="#projekte" onClick={() => setMenuOffen(false)} className="hover:opacity-80">
                Unsere Arbeiten
              </a>
              <a href="#kontakt" onClick={() => setMenuOffen(false)} className="hover:opacity-80">
                Kontakt & Zeiten
              </a>
            </nav>

            <div className="space-y-1.5 text-sm sm:text-base text-white/90">
              <p>
                Telefon :{' '}
                <a href="tel:+41764886125" className="underline">
                  076 488 61 25
                </a>
              </p>
              <p>
                <a href="mailto:Qukani@hispeed.ch" className="underline">
                  Qukani@hispeed.ch
                </a>
              </p>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <img
              src="/Bild6.jpeg"
              alt="Strassenmarkierungen Qukani Einsatz"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/35" />
          </div>
        </div>
      )}

      {/* Hero-Sektion */}
      <section className="relative min-h-screen flex items-center bg-[#181818] text-white pt-20">
        <img
          src="/Bild6.jpeg"
          alt="Strassenmarkierungen Qukani im Einsatz"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />

        <div className="relative z-10 max-w-6xl mx-auto w-full px-6 py-24">
          <p className="text-sm font-medium text-orange-400 mb-4">
            Emmen LU • Über 28 Jahre Erfahrung
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] max-w-2xl mb-6">
            Klare Linien.
            <br />
            Sichere Wege.
            <br />
            Präzision auf jedem Meter.
          </h1>
          <p className="text-lg text-white/80 font-light max-w-xl mb-10">
            Strassen-, Parkplatz-, Industrie- und Schulwegmarkierungen in der Zentralschweiz und der ganzen Schweiz.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm transition-colors"
            >
              Per WhatsApp anfragen
            </a>
            <a
              href="#projekte"
              className="px-6 py-3.5 rounded-md border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              Unsere Arbeiten
            </a>
          </div>
        </div>
      </section>

      {/* Wer wir sind + Kennzahlen */}
      <section id="ueber-uns" className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
              Wer wir sind
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Familienbetrieb aus Emmen für präzise Markierungen
            </h2>
            <p className="text-[#525252] font-light leading-relaxed">
              Seit der Gründung 2016 verbindet Strassenmarkierungen Qukani über 28 Jahre Branchenerfahrung mit moderner Maschinentechnik. Ob einzelne Parkfelder, Pausenplätze oder grosse Industrieareale – wir arbeiten sauber, normgerecht und termingerecht.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-neutral-200">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-orange-500">28+</div>
                <div className="text-xs sm:text-sm text-[#525252] mt-1">Jahre Erfahrung</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-orange-500">2016</div>
                <div className="text-xs sm:text-sm text-[#525252] mt-1">Gegründet in Emmen</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-orange-500">CH</div>
                <div className="text-xs sm:text-sm text-[#525252] mt-1">Ganze Schweiz</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden aspect-[4/3] bg-neutral-100 shadow-md">
            <img
              src="/Bild1.jpeg"
              alt="Industrie- und Hallenmarkierung"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Dunkler Bereich mit interaktiven Leistungs-Pills */}
      <section id="bereiche" className="relative bg-[#1F1F1F] text-white py-20 lg:py-28 overflow-hidden">
        <img
          src={BEREICHE[aktiverBereich].bild}
          alt={BEREICHE[aktiverBereich].titel}
          className="absolute inset-0 w-full h-full object-cover opacity-25 transition-all duration-500"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <p className="text-sm font-medium text-orange-400 mb-3">Was wir realisieren</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-10">
            Markierungen für Strassen, Hallen und Schulwege
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {BEREICHE.map((bereich, idx) => (
              <button
                key={bereich.titel}
                type="button"
                onMouseEnter={() => setAktiverBereich(idx)}
                onClick={() => setAktiverBereich(idx)}
                className={`flex items-center gap-4 rounded-full p-2.5 pr-7 border transition-all cursor-pointer ${
                  aktiverBereich === idx
                    ? 'bg-orange-500 border-orange-400 text-white'
                    : 'bg-white/5 border-white/15 text-white hover:bg-white/10'
                }`}
              >
                <img
                  src={bereich.bild}
                  alt={bereich.titel}
                  className="w-12 h-12 rounded-full object-cover shrink-0"
                />
                <span className="text-base sm:text-lg font-medium">{bereich.titel}</span>
              </button>
            ))}
          </div>

          <p className="mt-8 text-white/80 max-w-xl mx-auto font-light">
            {BEREICHE[aktiverBereich].beschreibung}
          </p>
        </div>
      </section>

      {/* Projekt-Slider + Filterbare Galerie */}
      <section id="projekte" className="bg-[#1F1F1F] text-white py-20 lg:py-28 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-orange-400 mb-2">Referenzen</p>
            <h2 className="text-3xl sm:text-5xl font-bold">Unsere Arbeiten</h2>
          </div>

          {/* Highlight-Slider */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
            <div
              onClick={() => setLightboxBild(aktivesProjekt)}
              className="relative rounded-xl overflow-hidden aspect-[4/3] bg-black cursor-pointer"
            >
              <img
                src={aktivesProjekt.bild}
                alt={aktivesProjekt.titel}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-orange-500 text-xs font-bold">
                {aktivesProjekt.kategorie}
              </span>
            </div>

            <div className="space-y-5">
              <p className="text-sm text-neutral-400">{aktivesProjekt.ort}</p>
              <h3 className="text-2xl sm:text-4xl font-bold leading-tight">
                {aktivesProjekt.titel}
              </h3>
              <div className="flex items-center gap-4 pt-4">
                <button
                  type="button"
                  onClick={vorherigesProjekt}
                  aria-label="Vorheriges Projekt"
                  className="w-11 h-11 rounded-full bg-orange-500 hover:bg-orange-400 flex items-center justify-center font-bold cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={naechstesProjekt}
                  aria-label="Nächstes Projekt"
                  className="w-11 h-11 rounded-full bg-orange-500 hover:bg-orange-400 flex items-center justify-center font-bold cursor-pointer"
                >
                  →
                </button>
                <span className="text-sm text-neutral-400 pl-2">
                  {String(slideIndex + 1).padStart(2, '0')} / {String(PROJEKTE.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>

          {/* Kategorie-Filter & Übersicht */}
          <div className="flex flex-wrap gap-2 mb-8 pt-10 border-t border-white/10">
            {KATEGORIEN.map((kat) => (
              <button
                key={kat}
                type="button"
                onClick={() => setAktiveKategorie(kat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  aktiveKategorie === kat
                    ? 'bg-orange-500 text-white'
                    : 'bg-white/10 text-white/75 hover:bg-white/20'
                }`}
              >
                {kat}
              </button>
            ))}
          </div>

          {gefilterteBilder.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gefilterteBilder.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setLightboxBild(item)}
                  className="cursor-pointer rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-orange-500/60 transition-all"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-black">
                    <img
                      src={item.bild}
                      alt={item.titel}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-medium text-orange-400">{item.kategorie}</span>
                    <h4 className="font-semibold mt-1">{item.titel}</h4>
                    <p className="text-xs text-neutral-400 mt-0.5">{item.ort}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-white/5 border border-white/10 p-10 text-center">
              <p className="font-semibold">Weitere Projektfotos folgen in Kürze</p>
            </div>
          )}
        </div>
      </section>

      {/* Kontakt-Karten & Arbeitszeiten */}
      <section id="kontakt" className="bg-white text-[#1F1F1F] py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
              Kontakt
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Projekt geplant?</h2>
            <p className="text-[#525252] font-light">
              Kontaktieren Sie uns direkt per WhatsApp, Telefon oder E-Mail für eine unverbindliche Besichtigung und Offerte vor Ort.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-md bg-[#25D366] text-black text-sm font-medium hover:brightness-105 transition-all"
              >
                WhatsApp schreiben
              </a>
              <a
                href="mailto:Qukani@hispeed.ch"
                className="px-6 py-3.5 rounded-md bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-all"
              >
                Qukani@hispeed.ch
              </a>
              <a
                href="https://instagram.com/strassenmarkierungen_qukani"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-md bg-[#1F1F1F] text-white text-sm font-medium hover:bg-black transition-all"
              >
                @strassenmarkierungen_qukani
              </a>
            </div>

            <div className="text-base text-[#1F1F1F] pt-1">
              Telefon :{' '}
              <a
                href="tel:+41764886125"
                className="font-semibold hover:text-orange-500 transition-colors"
              >
                076 488 61 25
              </a>
            </div>
          </div>

          <div className="rounded-xl bg-[#F6F6F6] p-6 sm:p-8 border border-neutral-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Arbeitszeiten</h3>
              <span className="text-xs font-semibold text-orange-500">Emmen LU</span>
            </div>
            <div className="space-y-2 text-sm">
              {OEFFNUNGSZEITEN.map((eintrag) => (
                <div
                  key={eintrag.tag}
                  className="flex items-center justify-between py-2 border-b border-neutral-200 last:border-none"
                >
                  <span className="text-[#525252]">{eintrag.tag}</span>
                  <span className="font-medium text-[#1F1F1F]">{eintrag.zeit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer in Signal-Orange */}
      <footer className="bg-orange-500 text-white">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/LogoSMQ.jpeg"
              alt="Strassenmarkierungen Qukani Logo"
              className="h-12 w-auto object-contain rounded"
            />
            <div>
              <div className="font-bold text-lg">Strassenmarkierungen Qukani</div>
              <div className="text-sm text-white/85">Emmen, Luzern</div>
            </div>
          </div>
          <div className="text-sm text-white/90 space-y-1">
            <div>
              Telefon :{' '}
              <a href="tel:+41764886125" className="underline">
                076 488 61 25
              </a>
            </div>
            <div>
              <a href="mailto:Qukani@hispeed.ch" className="underline">
                Qukani@hispeed.ch
              </a>
            </div>
          </div>
        </div>
        <div className="bg-orange-600/80 py-4 px-6 text-center text-xs text-white/85">
          © {new Date().getFullYear()} Strassenmarkierungen Qukani • Emmen, Luzern
        </div>
      </footer>

      {/* Lightbox */}
      {lightboxBild && (
        <div
          onClick={() => setLightboxBild(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-[#1F1F1F] rounded-xl overflow-hidden border border-white/10"
          >
            <img
              src={lightboxBild.bild}
              alt={lightboxBild.titel}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="p-5 flex items-center justify-between text-white">
              <div>
                <span className="text-xs text-orange-400 font-medium">{lightboxBild.kategorie}</span>
                <h3 className="font-semibold">{lightboxBild.titel}</h3>
                <p className="text-xs text-neutral-400">{lightboxBild.ort}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxBild(null)}
                className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 text-xs font-medium cursor-pointer"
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
