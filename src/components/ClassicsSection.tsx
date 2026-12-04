import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CLASSICS_SHOWCASE, type ClassicShowcaseItem } from '../data/menuData';
import { ReactiveMedia } from './ReactiveMedia';

function ClassicShowcaseBlock({ classic }: { classic: ClassicShowcaseItem }) {
  const [activeLayerId, setActiveLayerId] = useState<string>(
    classic.ingredientsBreakdown[0]?.id ?? ''
  );
  const blockRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = blockRef.current;
    if (!container) return;

    const items = Array.from(container.querySelectorAll('.reveal-item'));
    if (typeof IntersectionObserver === 'undefined') {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );

    items.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={blockRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      {/* Video / imagen reactiva con borde luminoso sutil y sombra cálida */}
      <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_24px_64px_-16px_rgba(217,35,35,0.22),0_12px_32px_-12px_rgba(251,192,45,0.12)]">
        <ReactiveMedia
          imageSrc={classic.posterImage}
          videoSrc={classic.videoSrc}
          alt="Mechada Italiana sobre pan frica tostado junto a papas crujientes y mayo casera"
          className="aspect-[16/10] w-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/70 via-transparent to-[#0D0D0D]/20"
        />
      </div>

      {/* Radiografía interactiva apilada estilo capas de sándwich */}
      <div className="lg:col-span-6 flex flex-col justify-center">
        <p className="reveal-item text-xs font-semibold text-[#FBC02D] mb-2">
          {classic.indexLabel}
        </p>
        <h3 className="reveal-item font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight mb-2">
          {classic.title}
        </h3>
        <p className="reveal-item text-xs sm:text-sm text-neutral-400 mb-5">
          {classic.subtitle}
        </p>

        <div
          role="list"
          aria-label="Capas de la Mechada Italiana"
          className="reveal-item space-y-2"
        >
          {classic.ingredientsBreakdown.map((layer, index) => {
            const isActive = layer.id === activeLayerId;

            return (
              <div
                key={layer.id}
                role="listitem"
                onMouseEnter={() => setActiveLayerId(layer.id)}
                className={`rounded-xl border transition-all duration-200 ${
                  isActive
                    ? 'bg-[#1C1C1C]'
                    : 'bg-[#161616] border-[#262626] hover:border-white/15'
                }`}
                style={
                  isActive
                    ? {
                        borderColor: `${layer.accentColor}66`,
                        boxShadow: `0 8px 24px -10px ${layer.accentColor}33`,
                      }
                    : undefined
                }
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActiveLayerId(layer.id)}
                  onFocus={() => setActiveLayerId(layer.id)}
                  className="w-full min-h-[44px] px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-[11px] font-mono tabular-nums text-neutral-500 shrink-0">
                      0{index + 1}
                    </span>
                    <span
                      className="text-sm sm:text-base font-semibold transition-colors truncate"
                      style={{
                        color: isActive ? layer.accentColor : '#F5F5F5',
                      }}
                    >
                      {layer.label}
                    </span>
                  </div>

                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 shrink-0 text-neutral-400 transition-transform duration-200 ${
                      isActive ? 'rotate-180 text-white' : ''
                    }`}
                  />
                </button>

                {/* Micro-descripción del toque casero (acordeón CSS puro) */}
                <div
                  className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                    isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-3.5 pl-11 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      {layer.detail}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}

export function ClassicsSection() {
  return (
    <section
      id="clasicos"
      className="relative py-12 sm:py-16 overflow-hidden bg-[#0D0D0D]"
    >
      <div
        aria-hidden="true"
        className="ambient-glow-classics absolute inset-0 pointer-events-none"
      />

      <div className="relative z-10 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="mb-8 sm:mb-10 max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold text-[#7CB342] mb-2">
            Macro-gastronomía al paso
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight [text-wrap:balance]">
            Nuestros Clásicos
          </h2>
        </div>

        <div className="space-y-10">
          {CLASSICS_SHOWCASE.map((classic) => (
            <ClassicShowcaseBlock key={classic.id} classic={classic} />
          ))}
        </div>
      </div>
    </section>
  );
}
