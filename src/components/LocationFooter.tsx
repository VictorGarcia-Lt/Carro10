import { useState } from 'react';
import { Clock, ExternalLink, Instagram } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';
import { useStoreStatus, WEEK_SCHEDULE } from '../hooks/useStoreStatus';
import { getSafeExternalUrl } from '../utils/security';
import { PlazaPinIcon } from './BrandIcons';

export function LocationFooter() {
  const safeMapsUrl = getSafeExternalUrl(BUSINESS_INFO.mapsUrl);
  const safeInstagramUrl = getSafeExternalUrl(BUSINESS_INFO.instagramUrl);
  const status = useStoreStatus();
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(
    status.todayIndex
  );

  const inspectedDay = WEEK_SCHEDULE[selectedDayIndex] ?? WEEK_SCHEDULE[0];
  const isInspectedToday = selectedDayIndex === status.todayIndex;

  return (
    <footer
      id="ubicacion"
      className="border-t border-[#262626] bg-[#0D0D0D] pt-14 sm:pt-20 pb-12"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 bg-[#161616] border border-[#262626] rounded-2xl p-5 sm:p-8 lg:p-10">
          {/* Bloque izquierdo: Ubicación y coordenadas exactas */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7CB342] mb-2">
                36°30&apos;02&quot;S · 72°12&apos;48&quot;W · PUNTO FIJO
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight mb-3">
                {BUSINESS_INFO.locationTitle}
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 flex items-start gap-2.5 leading-relaxed">
                <PlazaPinIcon className="w-4 h-4 text-[#D92323] shrink-0 mt-1" />
                <span>
                  {BUSINESS_INFO.locationRegion} —{' '}
                  {BUSINESS_INFO.locationReference}
                </span>
              </p>
            </div>

            <div className="pt-4 border-t border-[#262626] flex flex-wrap items-center gap-3">
              <a
                href={safeMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#D92323] hover:bg-[#b91c1c] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <PlazaPinIcon className="w-4 h-4 text-white shrink-0" />
                <span>Cómo llegar</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={safeInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0D0D0D] hover:bg-[#222222] border border-[#262626] text-neutral-100 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Instagram
                  className="w-4 h-4 text-[#FBC02D] shrink-0"
                  aria-hidden="true"
                />
                <span>{BUSINESS_INFO.handle}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Bloque derecho: Tablero Visual de Turnos en Vivo (LUN a DOM) */}
          <div
            id="horarios"
            className="lg:col-span-7 border-t pt-6 lg:border-t-0 lg:pt-0 lg:border-l border-[#262626] lg:pl-10 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#FBC02D] uppercase tracking-wider">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Tablero de Turnos en Vivo</span>
                </div>

                <span className="font-mono text-[11px] text-neutral-400 tabular-nums">
                  HORA CHILE · {status.currentTimeLabel}
                </span>
              </div>

              {/* 7 cápsulas interactivas horizontales LUN a DOM */}
              <div
                role="tablist"
                aria-label="Turnos semanales de atención"
                className="grid grid-cols-7 gap-1.5 sm:gap-2"
              >
                {WEEK_SCHEDULE.map((day, idx) => {
                  const isToday = idx === status.todayIndex;
                  const isSelected = idx === selectedDayIndex;

                  return (
                    <button
                      key={day.key}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedDayIndex(idx)}
                      className={`min-h-[60px] rounded-xl px-1 py-2 flex flex-col items-center justify-center gap-1 border transition-all cursor-pointer ${
                        isToday
                          ? 'bg-[#D92323]/15 border-[#D92323] text-white shadow-[0_0_20px_-4px_rgba(217,35,35,0.45)]'
                          : isSelected
                            ? 'bg-[#222222] border-white/30 text-white'
                            : day.isClosed
                              ? 'bg-[#0D0D0D] border-[#262626] text-neutral-500 hover:border-white/15'
                              : 'bg-[#0D0D0D] border-[#262626] text-neutral-300 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      <span className="font-mono text-[11px] sm:text-xs font-semibold">
                        {day.shortName}
                      </span>
                      {isToday ? (
                        <span className="font-mono text-[9px] tracking-wider text-[#FBC02D] font-semibold">
                          HOY
                        </span>
                      ) : (
                        <span
                          className={`font-mono text-[9px] ${
                            day.isClosed ? 'text-neutral-600' : 'text-neutral-500'
                          }`}
                        >
                          {day.isClosed ? 'OFF' : '18:30'}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Detalle del día seleccionado */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#0D0D0D] border border-[#262626]">
                <span className="text-xs sm:text-sm font-medium text-neutral-200">
                  {inspectedDay.fullName}
                  {isInspectedToday ? ' (Hoy)' : ''}
                </span>
                <span
                  className={`font-mono text-xs sm:text-sm tabular-nums ${
                    inspectedDay.isClosed ? 'text-neutral-500' : 'text-[#FBC02D]'
                  }`}
                >
                  {inspectedDay.hoursLabel}
                </span>
              </div>
            </div>

            {/* Línea de tiempo visual en tiempo real */}
            <div className="pt-4 border-t border-[#262626]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white">
                  <span
                    className="relative flex h-2 w-2 shrink-0"
                    aria-hidden="true"
                  >
                    {status.isOpen && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7CB342] opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex rounded-full h-2 w-2 ${
                        status.isOpen ? 'bg-[#7CB342]' : 'bg-[#D92323]'
                      }`}
                    />
                  </span>
                  <span>{status.timelineHeading}</span>
                </div>

                <span className="font-mono text-[11px] text-neutral-400 tabular-nums">
                  {status.timelineDetail}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="h-2 w-full rounded-full bg-[#0D0D0D] border border-[#262626] overflow-hidden"
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    status.isOpen ? 'bg-[#7CB342]' : 'bg-[#D92323]'
                  }`}
                  style={{ width: `${Math.round(status.timelinePct)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Pie legal mínimo */}
        <div className="mt-10 pt-6 border-t border-[#262626] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.brandName} · Plaza de
            San Nicolás, Región de Ñuble.
          </p>
          <p>Carta digital informativa · Precios en Pesos Chilenos (CLP).</p>
        </div>
      </div>
    </footer>
  );
}
