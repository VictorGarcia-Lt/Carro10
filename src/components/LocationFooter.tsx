import { Clock, ExternalLink, Instagram, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';
import { useStoreStatus } from '../hooks/useStoreStatus';
import { getSafeExternalUrl } from '../utils/security';

export function LocationFooter() {
  const safeMapsUrl = getSafeExternalUrl(BUSINESS_INFO.mapsUrl);
  const safeInstagramUrl = getSafeExternalUrl(BUSINESS_INFO.instagramUrl);
  const status = useStoreStatus();

  return (
    <footer
      id="ubicacion"
      className="border-t border-[#262626] bg-[#0D0D0D] pt-16 sm:pt-20 pb-12"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-[#161616] border border-[#262626] rounded-2xl p-6 sm:p-8 lg:p-10">
          {/* Dirección exacta y enlaces externos */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#7CB342] mb-2">
                Atención presencial en punto fijo
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight mb-3">
                {BUSINESS_INFO.locationTitle}
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#D92323] shrink-0 mt-1"
                  aria-hidden="true"
                />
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
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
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

          {/* Horarios de atención + estado en tiempo real */}
          <div
            id="horarios"
            className="lg:col-span-6 border-t pt-6 lg:border-t-0 lg:pt-0 lg:border-l border-[#262626] lg:pl-10 flex flex-col justify-center"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#FBC02D]">
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Horarios de atención</span>
              </div>

              <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-200">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  {status.isOpen && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7CB342] opacity-75" />
                  )}
                  <span
                    className={`relative inline-flex rounded-full h-2 w-2 ${
                      status.isOpen ? 'bg-[#7CB342]' : 'bg-[#D92323]'
                    }`}
                  />
                </span>
                <span>{status.fullLabel}</span>
              </div>
            </div>

            <dl className="divide-y divide-[#262626] text-sm">
              {BUSINESS_INFO.hours.map((row) => (
                <div
                  key={row.days}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <dt className="text-neutral-200 font-medium">{row.days}</dt>
                  <dd className="text-neutral-400 tabular-nums">{row.time}</dd>
                </div>
              ))}
            </dl>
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
