import React, { useState } from 'react';

const GALERIE_BILDER = [
  {
    id: 1,
    kategorie: 'Parkplätze',
    titel: 'Kundenparkplätze Einkaufszentrum',
    ort: 'Emmenbrücke, LU',
    bild: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 2,
    kategorie: 'Strassenmarkierung',
    titel: 'Fussgängerstreifen & Leitlinien',
    ort: 'Luzern Stadt',
    bild: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 3,
    kategorie: 'Tiefgaragen',
    titel: 'Einstellhalle Wohnüberbauung',
    ort: 'Kriens, LU',
    bild: 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 4,
    kategorie: 'Industrie',
    titel: 'Sicherheitszonen & Staplerwege',
    ort: 'Rotkreuz, ZG',
    bild: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 5,
    kategorie: 'Parkplätze',
    titel: 'Nummerierung & E-Ladestationen',
    ort: 'Zug, ZG',
    bild: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 6,
    kategorie: 'Tiefgaragen',
    titel: 'Richtungspfeile & Wandbeschriftung',
    ort: 'Horw, LU',
    bild: 'https://images.unsplash.com/photo-1545179605-1296651e9d43?auto=format&fit=crop&w=1200&q=85',
  },
];

const KATEGORIEN = ['Alle', 'Parkplätze', 'Tiefgaragen', 'Strassenmarkierung', 'Industrie'];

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
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 border-b border-black/[0.06]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight text-lg">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-xs shadow-sm">
              SM
            </span>
            <span>SM QUKANI</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#1D1D1F]/80">
            <a href="#leistungen" className="hover:text-black transition-colors">Leistungen</a>
            <a href="#galerie" className="hover:text-black transition-colors">Galerie</a>
            <a href="#ueber-uns" className="hover:text-black transition-colors">Über uns</a>
            <a href="#kontakt" className="hover:text-black transition-colors">Kontakt</a>
          </nav>

          <a
            href="#kontakt"
            className="text-xs sm:text-sm font-medium px-4 py-2 rounded-full bg-[#1D1D1F] text-white hover:bg-black/85 transition-all"
          >
            Offerte anfragen
          </a>
        </div>
      </header>

      {/* Hero Sektion */}
      <section className="relative overflow-hidden bg-[#111113] text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=2000&q=85"
            alt="Strassenmarkierung Schweiz"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-28 md:py-40">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-white/10 backdrop-blur-md border border-white/15 text-amber-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
              Zentralschweiz & Ganze Schweiz
            </span>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.08] mb-6">
              Präzision auf jedem Meter.
            </h1>
            <p className="text-lg sm:text-xl text-white/80 font-normal leading-relaxed mb-10">
              Professionelle Strassen-, Parkplatz- und Industriemarkierungen. Sauber ausgeführt, langlebig und normgerecht.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#kontakt"
                className="px-7 py-3.5 rounded-full font-medium text-sm bg-gradient-to-r from-amber-400 to-orange-500 text-black hover:brightness-105 transition-all shadow-lg shadow-orange-500/20"
              >
                Offerte anfragen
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
          {/* Kachel 1 (Breit) */}
          <div className="md:col-span-2 rounded-3xl bg-[#F5F5F7] p-8 sm:p-10 flex flex-col justify-between overflow-hidden group">
            <div className="max-w-md mb-8">
              <h3 className="text-2xl font-semibold tracking-tight mb-3">Parkplätze & Tiefgaragen</h3>
              <p className="text-[#6E6E73] leading-relaxed">
                Optimale Raumausnutzung durch millimetergenaue Parkfelder, Nummerierungen, Behindertenparkplätze und E-Mobilitäts-Zonen.
              </p>
            </div>
            <div className="h-56 sm:h-64 rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=1200&q=85"
                alt="Parkplätze und Tiefgaragen"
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
              <h3 className="text-2xl font-semibold tracking-tight mb-3">Strassenmarkierung</h3>
              <p className="text-[#6E6E73] leading-relaxed">
                Fussgängerstreifen, Leitlinien, Sperrflächen und Piktogramme mit hochabriebfesten 2-Komponenten-Materialien.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-black/[0.06] flex items-center justify-between text-sm font-medium">
              <span>VSS-Normkonform</span>
              <span className="text-orange-600">→</span>
            </div>
          </div>

          {/* Kachel 3 */}
          <div className="rounded-3xl bg-[#F5F5F7] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-[#1D1D1F] flex items-center justify-center text-amber-400 mb-6">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight mb-3">Industrie & Hallen</h3>
              <p className="text-[#6E6E73] leading-relaxed">
                Klare Fahrwege für Stapler, Lagerzonen und Fluchtwege für maximale Sicherheit im Betriebsalltag.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-black/[0.06] flex items-center justify-between text-sm font-medium">
              <span>Extrem belastbar</span>
              <span className="text-orange-600">→</span>
            </div>
          </div>

          {/* Kachel 4 (Breit) */}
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
              href="#kontakt"
              className="shrink-0 px-6 py-3 rounded-full text-sm font-medium bg-gradient-to-r from-amber-400 to-orange-500 text-black hover:brightness-105 transition-all"
            >
              Beratung vereinbaren
            </a>
          </div>
        </div>
      </section>

      {/* Galerie-Reiter (Interaktiv mit Filter & Lightbox) */}
      <section id="galerie" className="bg-[#F5F5F7] py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-orange-600 mb-2">Galerie</p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                Ausgewählte Projekte.
              </h2>
            </div>

            {/* Apple-Style Filter-Tabs */}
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
        </div>
      </section>

      {/* Über uns */}
      <section id="ueber-uns" className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-600 mb-2">Über SM Qukani</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
              Familienbetrieb aus Emmen mit Leidenschaft für Präzision.
            </h2>
            <p className="text-[#6E6E73] text-lg leading-relaxed mb-6">
              Seit der Gründung 2016 verbindet Strassenmarkierung Qukani über 28 Jahre Branchenerfahrung mit moderner Maschinentechnik. Ob einzelne Parkfelder oder grosse Industrieareale – wir arbeiten zuverlässig, sauber und termingerecht.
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
              „Eine saubere Markierung ist die Visitenkarte jedes Parkplatzes und sorgt für Sicherheit ab der ersten Sekunde.“
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-semibold text-sm">
                HQ
              </div>
              <div>
                <div className="font-semibold text-sm">Hasan Qukani</div>
                <div className="text-xs text-[#6E6E73]">Geschäftsführer, Emmen LU</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kontakt & Footer */}
      <footer id="kontakt" className="bg-[#1D1D1F] text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-16 border-b border-white/10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-3">
                Projekt geplant?
              </h2>
              <p className="text-white/70">
                Kontaktieren Sie uns für eine unverbindliche Besichtigung und Offerte vor Ort.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:info@sm-qukani.ch"
                className="px-6 py-3.5 rounded-full text-sm font-medium bg-gradient-to-r from-amber-400 to-orange-500 text-black hover:brightness-105 transition-all"
              >
                info@sm-qukani.ch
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
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/50">
            <div>© {new Date().getFullYear()} Strassenmarkierung Qukani • Emmen, Luzern</div>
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
              className="w-full max-h-[75vh] object-cover"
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