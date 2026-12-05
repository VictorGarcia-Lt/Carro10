import { useState } from 'react';
import { Receipt, RotateCcw } from 'lucide-react';
import {
  CRAVING_BASES,
  CRAVING_COMBINATIONS,
  CRAVING_STYLES,
  type CravingBaseId,
  type CravingStyleId,
} from '../data/menuData';
import { formatCLP } from '../utils/security';
import { PlanchaPrepIcon } from './BrandIcons';
import {
  mapIngredientsToTicket,
  type OrderTicketData,
} from './OrderTicketModal';

interface CravingBuilderProps {
  onOpenTicket: (ticket: OrderTicketData) => void;
}

export function CravingBuilder({ onOpenTicket }: CravingBuilderProps) {
  const [selectedBase, setSelectedBase] = useState<CravingBaseId | null>(
    'mechada'
  );
  const [selectedStyle, setSelectedStyle] = useState<CravingStyleId | null>(
    'italiano'
  );

  const result =
    selectedBase && selectedStyle
      ? CRAVING_COMBINATIONS[selectedBase][selectedStyle]
      : null;

  const handleReset = () => {
    setSelectedBase(null);
    setSelectedStyle(null);
  };

  const handleGenerateTicket = () => {
    if (!result || !selectedBase || !selectedStyle) return;

    const rawParts = result.ingredients
      .replace(/\.$/, '')
      .split(/,| y /i)
      .map((s) => s.trim())
      .filter(Boolean);

    onOpenTicket({
      code: `${selectedBase.slice(0, 3).toUpperCase()}-${selectedStyle.slice(0, 3).toUpperCase()}`,
      title: result.officialName,
      categoryLabel: 'ARMA TU ANTOJO · PERSONALIZADO',
      prepTime: result.prepTime,
      price: result.price,
      ingredients: mapIngredientsToTicket(rawParts),
    });
  };

  return (
    <section
      id="arma-tu-antojo"
      aria-labelledby="craving-heading"
      className="relative py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto border-t border-[#262626]"
    >
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs sm:text-sm font-semibold text-[#FBC02D] mb-1.5">
            Simulador de pedido en ventanilla
          </p>
          <h2
            id="craving-heading"
            className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight"
          >
            Arma tu Antojo en 3 Toques
          </h2>
        </div>

        {(selectedBase || selectedStyle) && (
          <button
            type="button"
            onClick={handleReset}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-[#161616] hover:bg-[#1E1E1E] border border-[#262626] text-xs font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Reiniciar selección</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Pasos 1 y 2 */}
        <div className="lg:col-span-7 space-y-5 bg-[#161616] border border-[#262626] rounded-2xl p-4 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-3">
              1. Elige tu Proteína o Base
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {CRAVING_BASES.map((base) => {
                const isActive = selectedBase === base.id;
                return (
                  <button
                    key={base.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedBase(base.id)}
                    className={`min-h-[56px] px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-center ${
                      isActive
                        ? 'bg-[#D92323]/15 border-[#D92323] text-white shadow-[0_8px_20px_-8px_rgba(217,35,35,0.45)]'
                        : 'bg-[#0D0D0D] border-[#262626] text-neutral-300 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <span className="text-sm font-semibold leading-tight">
                      {base.label}
                    </span>
                    <span className="text-[11px] text-neutral-400 mt-0.5 truncate">
                      {base.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-[#262626]">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-3">
              2. Elige el Estilo
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {CRAVING_STYLES.map((style) => {
                const isActive = selectedStyle === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`min-h-[56px] px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-center ${
                      isActive
                        ? 'bg-[#7CB342]/15 border-[#7CB342] text-white shadow-[0_8px_20px_-8px_rgba(124,179,66,0.4)]'
                        : 'bg-[#0D0D0D] border-[#262626] text-neutral-300 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <span className="text-sm font-semibold leading-tight">
                      {style.label}
                    </span>
                    <span className="text-[11px] text-neutral-400 mt-0.5 truncate">
                      {style.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Paso 3: Tarjeta iluminada + botón Ticket de Comanda Visual */}
        <div className="lg:col-span-5 flex">
          {result ? (
            <div
              aria-live="polite"
              className="w-full rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-[#1C1712] via-[#161616] to-[#1A1010] border border-amber-400/35 shadow-[0_20px_50px_-15px_rgba(251,192,45,0.22)] flex flex-col justify-between gap-5 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#FBC02D]">
                    3. Comanda lista
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7CB342] whitespace-nowrap">
                    <PlanchaPrepIcon className="w-4 h-4 shrink-0" />
                    <span>{result.prepTime}</span>
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight leading-none mb-3">
                  {result.officialName}
                </h3>

                <p className="text-sm text-neutral-300 leading-relaxed">
                  {result.ingredients}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-neutral-400">
                    Valor en local
                  </span>
                  <span className="font-display text-4xl sm:text-5xl font-bold text-[#FBC02D] tabular-nums leading-none">
                    {formatCLP(result.price)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleGenerateTicket}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#D92323] hover:bg-[#b91c1c] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Receipt className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ver Ticket Comanda</span>
                </button>
              </div>
            </div>
          ) : (
            <div
              aria-live="polite"
              className="w-full rounded-2xl p-6 bg-[#161616] border border-dashed border-[#333333] flex flex-col items-center justify-center text-center min-h-[200px]"
            >
              <p className="font-display text-2xl text-neutral-200 uppercase mb-1">
                {selectedBase
                  ? 'Ahora elige el estilo'
                  : selectedStyle
                    ? 'Ahora elige la proteína o base'
                    : 'Elige una base y un estilo'}
              </p>
              <p className="text-sm text-neutral-400 max-w-xs">
                Combina tu antojo con dos toques para abrir tu Ticket de Comanda
                y mostrarlo directo en ventanilla.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
