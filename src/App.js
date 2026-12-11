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

// Hier kannst du beliebig viele weitere Fotos (z. B. 20 Stück) für den Reiter "Allgemein" eintragen,
// sobald du sie in den Ordner public/ hochgeladen hast:
const ALLGEMEINE_FOTOS = [
  // Beispiel: Einfach die '//' vorne entfernen und Dateinamen anpassen:
  // { id: 101, kategorie: 'Allgemein', titel: 'Einsatz vor Ort', ort: 'Zentralschweiz', bild: '/Bild10.jpeg' },
  // { id: 102, kategorie: 'Allgemein', titel: 'Markierungsarbeiten', ort: 'Zentralschweiz', bild: '/Bild11.jpeg' },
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

export default function App() {
  const [aktiveKategorie, setAktiveKategorie] = useState('Alle');
  const [lightboxBild, setLightboxBild] = useState(null);

  const gefilterteBilder =
    aktiveKategorie === 'Alle'
      ? GALERIE_BILDER
      : GALERIE_BILDER.filter((item) => item.kategorie === aktiveKategorie);

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F] font-sans antialiased selection:bg-amber-400 selection:text-black">
      {/* Glas-Navigation (Apple Style) */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3.5 font-semibold tracking-tight text-base sm:text-xl">
            <img
              src="/LogoSMQ.jpeg"
              alt="Strassenmarkierungen Qukani Logo"
              className="h-14 sm:h-16 w-auto object-contain"
            />
            <span>Strassenmarkierungen Qukani</span>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#1D1D1F]/80">
            <a href="#leistungen" className="hover:text-black transition-colors">Leistungen</a>
            <a href="#galerie" className="hover:text-black transition-colors">Galerie</a>
            <a href="#ueber-uns" className="hover:text-black transition-colors">Über uns</a>
            <a href="#kontakt" className="hover:text-black transition-colors">Kontakt & Zeiten</a>
          </nav>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white hover:bg-black/85 transition-all shrink-0"
          >
            WhatsApp Offerte
          </a>
        </div>
      </header>

      {/* Hero Sektion mit echtem Einsatzfoto */}
      <section className="relative overflow-hidden bg-[#111113] text-white">
        <div className="absolute inset-0">
          <img
            src="/Bild6.jpeg"
            alt="Strassenmarkierungen Qukani im Einsatz"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-28 md:py-40">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-white/10 backdrop-blur-md border border-white/15 text-amber-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
              Emmen LU • Zentralschweiz & Ganze Schweiz
            </span>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.08] mb-6">
              Präzision auf jedem Meter.
            </h1>
            <p className="text-lg sm:text-xl text-white/85 font-normal leading-relaxed mb-10">
              Professionelle Strassen-, Parkplatz-, Industrie- und Schulwegmarkierungen. Sauber ausgeführt, extrem langlebig und normgerecht.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="px-7 py-3.5 rounded-full font-medium text-sm bg-gradient-to-r from-amber-400 to-orange-500 text-black hover:brightness-105 transition-all shadow-lg shadow-orange-500/20"
              >
                Per WhatsApp anfragen
              </a>
              <a
                href="#galerie"
                className="px-7 py-3.5 rounded-full font-medium text-sm bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/15 transition-all"
              >
                Unsere Arbeiten
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Leistungen (Apple Bento-Grid) */}
      <section id="leistungen" className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold uppercase tracking-wider text-orange-600 mb-2">Leistungen</p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
            Klare Linien für jede Fläche.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Kachel 1 */}
          <div className="md:col-span-2 rounded-3xl bg-[#F5F5F7] p-8 sm:p-10 flex flex-col justify-between overflow-hidden group">
            <div className="max-w-md mb-8">
              <h3 className="text-2xl font-semibold tracking-tight mb-3">Industrie, Hallen & Tiefgaragen</h3>
              <p className="text-[#6E6E73] leading-relaxed">
                Staplerwege, Sicherheitszonen, Rampen- & Säulenmarkierungen sowie millimetergenaue Parkfelder und Anlieferungszonen.
              </p>
            </div>
            <div className="h-56 sm:h-64 rounded-2xl overflow-hidden">
              <img
                src="/Bild1.jpeg"
                alt="Industrie und Hallenmarkierung"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Kachel 2 */}
          <div className="rounded-3xl bg-[#F5F5F7] p-8 sm:p-10 flex flex-col justify-between group">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white mb-6 shadow-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight mb-3">Strassen & Parkplätze</h3>
              <p className="text-[#6E6E73] leading-relaxed">
                Leitlinien, Tempo-30-Zonen, Radstreifen, Kundenparkplätze und Piktogramme mit hochabriebfesten 2-Komponenten-Materialien.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-black/[0.06] text-sm font-medium text-[#1D1D1F]/80">
              <span>VSS-Normkonform</span>
            </div>
          </div>

          {/* Kachel 3 */}
          <div className="rounded-3xl bg-[#F5F5F7] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-[#1D1D1F] flex items-center justify-center text-amber-400 mb-6">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight mb-3">Schulwege & Pausenplätze</h3>
              <p className="text-[#6E6E73] leading-relaxed">
                Farbenfrohe Hüpfspiele, Schulweg-Warnungen und Begegnungszonen für maximale Sichtbarkeit und Sicherheit von Kindern.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-black/[0.06] text-sm font-medium text-[#1D1D1F]/80">
              <span>Individuelle Farben</span>
            </div>
          </div>

          {/* Kachel 4 */}
          <div className="md:col-span-2 rounded-3xl bg-[#1D1D1F] text-white p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
            <div className="max-w-md">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">28+ Jahre Erfahrung</span>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight mt-2 mb-3">
                Demarkierung & Sanierung
              </h3>
              <p className="text-white/70 leading-relaxed">
                Wir entfernen alte Markierungen schonend und erneuern verblasste Linien – termingerecht, auch an Wochenenden oder nachts ohne Betriebsunterbruch.
              </p>
            </div>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 px-6 py-3 rounded-full text-sm font-medium bg-gradient-to-r from-amber-400 to-orange-500 text-black hover:brightness-105 transition-all"
            >
              Beratung vereinbaren
            </a>
          </div>
        </div>
      </section>

      {/* Galerie-Reiter */}
      <section id="galerie" className="bg-[#F5F5F7] py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-orange-600 mb-2">Galerie</p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                Unsere Arbeiten vor Ort.
              </h2>
            </div>

            {/* Filter-Tabs inkl. Allgemein */}
            <div className="flex flex-wrap gap-2">
              {KATEGORIEN.map((kat) => (
                <button
                  key={kat}
                  onClick={() => setAktiveKategorie(kat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    aktiveKategorie === kat
                      ? 'bg-[#1D1D1F] text-white shadow-sm'
                      : 'bg-white text-[#1D1D1F]/70 hover:text-black hover:bg-white/80'
                  }`}
                >
                  {kat}
                </button>
              ))}
            </div>
          </div>

          {/* Foto-Grid */}
          {gefilterteBilder.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gefilterteBilder.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setLightboxBild(item)}
                  className="group cursor-pointer rounded-3xl bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-neutral-200">
                    <img
                      src={item.bild}
                      alt={item.titel}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-medium text-orange-600">{item.kategorie}</span>
                    <h3 className="text-lg font-semibold tracking-tight mt-1">{item.titel}</h3>
                    <p className="text-sm text-[#6E6E73] mt-0.5">{item.ort}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-white p-12 text-center border border-black/[0.06]">
              <p className="text-lg font-semibold mb-1">Weitere Projektfotos folgen in Kürze</p>
              <p className="text-sm text-[#6E6E73]">
                In dieser Kategorie werden bald weitere Eindrücke unserer Einsätze veröffentlicht.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Über uns */}
      <section id="ueber-uns" className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-600 mb-2">
              Über Strassenmarkierungen Qukani
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
              Familienbetrieb aus Emmen mit Leidenschaft für Präzision.
            </h2>
            <p className="text-[#6E6E73] text-lg leading-relaxed mb-6">
              Seit der Gründung 2016 verbindet Strassenmarkierungen Qukani über 28 Jahre Branchenerfahrung mit moderner Maschinentechnik. Ob einzelne Parkfelder, Pausenplätze oder grosse Industrieareale – wir arbeiten zuverlässig, sauber und termingerecht.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-black/[0.08]">
              <div>
                <div className="text-2xl sm:text-3xl font-semibold">28+</div>
                <div className="text-xs text-[#6E6E73] mt-1">Jahre Erfahrung</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-semibold">100%</div>
                <div className="text-xs text-[#6E6E73] mt-1">Schweizer Qualität</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-semibold">24/7</div>
                <div className="text-xs text-[#6E6E73] mt-1">Flexible Einsätze</div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-[#F5F5F7] p-8 sm:p-12">
            <blockquote className="text-xl sm:text-2xl font-medium tracking-tight leading-snug mb-6">
              „Eine saubere Markierung ist die Visitenkarte jedes Objekts und sorgt für Sicherheit ab der ersten Sekunde.“
            </blockquote>
            <div className="flex items-center gap-3">
              <img
                src="/LogoSMQ.jpeg"
                alt="Hasan Qukani"
                className="w-11 h-11 rounded-full object-cover border border-black/10"
              />
              <div>
                <div className="font-semibold text-sm">Hasan Qukani</div>
                <div className="text-xs text-[#6E6E73]">Geschäftsführer • Emmen LU</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kontakt, WhatsApp & Öffnungszeiten */}
      <footer id="kontakt" className="bg-[#1D1D1F] text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 items-start">
            {/* Linke Seite: Kontakt & Direkt-Buttons */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <img
                  src="/LogoSMQ.jpeg"
                  alt="Strassenmarkierungen Qukani Logo"
                  className="h-16 w-auto object-contain shrink-0"
                />
                <div>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-2">
                    Projekt geplant?
                  </h2>
                  <p className="text-white/70 max-w-md">
                    Kontaktieren Sie uns direkt per WhatsApp, Telefon oder E-Mail für eine unverbindliche Besichtigung und Offerte vor Ort.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium bg-[#25D366] text-black hover:brightness-105 transition-all"
                >
                  WhatsApp schreiben
                </a>
                <a
                  href="mailto:Qukani@hispeed.ch"
                  className="px-6 py-3.5 rounded-full text-sm font-medium bg-gradient-to-r from-amber-400 to-orange-500 text-black hover:brightness-105 transition-all"
                >
                  Qukani@hispeed.ch
                </a>
                <a
                  href="https://instagram.com/strassenmarkierungen_qukani"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-full text-sm font-medium bg-white/10 hover:bg-white/15 transition-all"
                >
                  Instagram @strassenmarkierungen_qukani
                </a>
              </div>

              <div className="text-base text-white/85 pt-1">
                Telefon :{' '}
                <a
                  href="tel:+41764886125"
                  className="font-semibold text-white hover:text-amber-400 transition-colors"
                >
                  076 488 61 25
                </a>
              </div>
            </div>

            {/* Rechte Seite: Öffnungszeiten-Karte */}
            <div className="lg:col-span-5 rounded-3xl bg-white/[0.05] border border-white/10 p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold tracking-tight">Arbeitszeiten</h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Emmen LU
                </span>
              </div>
              <div className="space-y-2 text-sm">
                {OEFFNUNGSZEITEN.map((eintrag) => (
                  <div
                    key={eintrag.tag}
                    className="flex items-center justify-between py-2 border-b border-white/[0.07] last:border-none"
                  >
                    <span className="text-white/70">{eintrag.tag}</span>
                    <span className="font-medium text-white">{eintrag.zeit}</span>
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

      {/* Lightbox für vergrösserte Galerie-Ansicht */}
      {lightboxBild && (
        <div
          onClick={() => setLightboxBild(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-[#1D1D1F] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
          >
            <img
              src={lightboxBild.bild}
              alt={lightboxBild.titel}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="p-6 flex items-center justify-between text-white">
              <div>
                <span className="text-xs text-amber-400 font-medium">{lightboxBild.kategorie}</span>
                <h3 className="text-lg font-semibold">{lightboxBild.titel}</h3>
                <p className="text-xs text-white/60">{lightboxBild.ort}</p>
              </div>
              <button
                onClick={() => setLightboxBild(null)}
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium"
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
