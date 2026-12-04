import { useState } from 'react';
import { BUSINESS_INFO } from '../data/menuData';
import { useStoreStatus } from '../hooks/useStoreStatus';

function ChefHatMark() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="w-6 h-6 shrink-0 text-neutral-100"
    >
      <path
        d="M7.5 18.5V14.5C5.5 14 4 12.2 4 10C4 7.5 6 5.5 8.5 5.5C9.4 5.5 10.2 5.8 10.9 6.2C11.6 4.9 12.9 4 14.5 4C16.1 4 17.4 4.9 18.1 6.2C18.8 5.8 19.6 5.5 20.5 5.5C23 5.5 25 7.5 25 10C25 12.2 23.5 14 21.5 14.5V18.5H7.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 22H21.5"
        stroke="#D92323"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar() {
  const [logoLoaded, setLogoLoaded] = useState(true);
  const status = useStoreStatus();

  return (
    <header className="sticky top-0 z-40 h-14 md:h-16 bg-[#0D0D0D]/90 backdrop-blur-md border-b border-[#262626]">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3 md:gap-8">
        {/* Zona 1: Marca con espacio para logo oficial */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D92323]"
        >
          {logoLoaded ? (
            <img
              src={BUSINESS_INFO.logoSrc}
              alt={BUSINESS_INFO.brandName}
              referrerPolicy="no-referrer"
              onError={() => setLogoLoaded(false)}
              className="h-8 w-auto object-contain shrink-0"
            />
          ) : (
            <ChefHatMark />
          )}

          <span className="font-display text-xl sm:text-2xl font-bold tracking-wider text-white inline-flex items-center gap-1.5">
            <span>
              CARRO <span className="text-[#D92323]">10</span>
            </span>
            <span
              aria-hidden="true"
              className="text-[10px] tracking-[0.15em] text-[#D92323] leading-none -mt-0.5"
            >
              ★★★
            </span>
          </span>
        </a>

        {/* Zona 2: Navegación tipográfica limpia */}
        <nav
          aria-label="Secciones de la carta"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-neutral-300"
        >
          <a
            href="#clasicos"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Clásicos
          </a>
          <a
            href="#ubicacion"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Ubicación
          </a>
          <a
            href="#horarios"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Horarios
          </a>
        </nav>

        {/* Zona 3: Estado en tiempo real (hora de Chile) + Botón Ver Carta */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-2 text-xs text-neutral-300 whitespace-nowrap shrink-0"
          >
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
            <span className="hidden sm:inline font-medium">
              {status.fullLabel}
            </span>
            <span className="sm:hidden font-medium">{status.shortLabel}</span>
          </div>

          <a
            href="#carta"
            className="inline-flex items-center justify-center min-h-[40px] px-4 sm:px-5 py-2 rounded-full bg-[#D92323] hover:bg-[#b91c1c] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Ver Carta
          </a>
        </div>
      </div>
    </header>
  );
}
