import { useMemo, useState } from 'react';
import { ChevronDown, Receipt, Search, X } from 'lucide-react';
import {
  BAJON_FILTERS,
  EXTRAS_ITEMS,
  MENU_ITEMS,
  type BajonLevelId,
  type MenuItem,
} from '../data/menuData';
import { formatCLP, sanitizeText } from '../utils/security';
import {
  AlPasoIcon,
  BajonSerioIcon,
  ParaCompartirIcon,
  PlanchaPrepIcon,
} from './BrandIcons';
import {
  mapIngredientsToTicket,
  type OrderTicketData,
} from './OrderTicketModal';
import { ReactiveMedia } from './ReactiveMedia';

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

interface MenuSectionProps {
  onOpenTicket: (ticket: OrderTicketData) => void;
}

export function MenuSection({ onOpenTicket }: MenuSectionProps) {
  const [selectedLevel, setSelectedLevel] = useState<BajonLevelId>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [extrasOpen, setExtrasOpen] = useState(false);

  const filteredItems = useMemo(() => {
    const cleanQuery = normalizeSearch(sanitizeText(searchQuery, 60));

    return MENU_ITEMS.filter((item) => {
      const matchesLevel =
        selectedLevel === 'todos' || item.bajonLevel === selectedLevel;

      if (!matchesLevel) return false;
      if (!cleanQuery) return true;

      const haystack = normalizeSearch(
        `${item.name} ${item.description} ${item.ingredients.join(' ')}`
      );
      return haystack.includes(cleanQuery);
    });
  }, [selectedLevel, searchQuery]);

  const handleResetFilters = () => {
    setSelectedLevel('todos');
    setSearchQuery('');
  };

  const handleSelectDish = (item: MenuItem) => {
    if (!item.available) return;

    const prepTime =
      item.bajonLevel === 'bajon-serio'
        ? '~8 min en plancha'
        : item.bajonLevel === 'para-compartir'
          ? '~7 min en freidora'
          : item.categoryLabel === 'Bebestibles'
            ? 'Entrega inmediata'
            : '~5 min en plancha';

    onOpenTicket({
      code: item.id.slice(0, 6).toUpperCase(),
      title: item.name,
      categoryLabel: item.categoryLabel.toUpperCase(),
      prepTime,
      price: item.price,
      ingredients: mapIngredientsToTicket(item.ingredients),
    });
  };

  return (
    <section
      id="carta"
      className="relative py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto border-t border-[#262626]"
    >
      {/* Cabecera + buscador */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6">
        <div className="max-w-xl">
          <p className="text-xs sm:text-sm font-semibold text-[#FBC02D] mb-1.5">
            Carta Digital Oficial
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight">
            Nuestra Carta
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 mt-1.5">
            Toca cualquier plato disponible para abrir su Ticket de Comanda y
            mostrarlo en ventanilla.
          </p>
        </div>

        {/* Buscador instantáneo */}
        <div className="relative w-full md:w-80">
          <label htmlFor="menu-search" className="sr-only">
            Buscar por nombre o ingrediente
          </label>
          <Search
            className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="menu-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar mechada, palta, cheddar..."
            maxLength={60}
            className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-lg bg-[#161616] border border-[#262626] focus:border-[#D92323] focus:outline-none text-sm text-white placeholder:text-neutral-500 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Filtro Rápido "Nivel de Bajón" con SVG minimalistas */}
      <div className="mb-7">
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Nivel de Bajón
          </span>
          <button
            type="button"
            onClick={() => setSelectedLevel('todos')}
            aria-pressed={selectedLevel === 'todos'}
            className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
              selectedLevel === 'todos'
                ? 'bg-white text-[#0D0D0D] border-white'
                : 'bg-[#161616] text-neutral-300 border-[#262626] hover:text-white hover:border-white/20'
            }`}
          >
            Ver Todo
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar por nivel de bajón"
          className="grid grid-cols-3 gap-2 sm:gap-3"
        >
          {BAJON_FILTERS.map((filter) => {
            const isActive = selectedLevel === filter.id;

            const iconColorClass =
              filter.id === 'al-paso'
                ? isActive
                  ? 'text-[#FBC02D]'
                  : 'text-[#FBC02D]/80 group-hover:text-[#FBC02D]'
                : filter.id === 'bajon-serio'
                  ? isActive
                    ? 'text-[#ff5252]'
                    : 'text-[#D92323] group-hover:text-[#ff5252]'
                  : isActive
                    ? 'text-[#9ccc65]'
                    : 'text-[#7CB342] group-hover:text-[#9ccc65]';

            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() =>
                  setSelectedLevel(isActive ? 'todos' : filter.id)
                }
                className={`group min-h-[64px] sm:min-h-[72px] px-2.5 sm:px-4 py-2.5 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-center ${
                  isActive
                    ? 'bg-[#D92323]/18 border-[#D92323] text-white shadow-[0_10px_24px_-10px_rgba(217,35,35,0.55)]'
                    : 'bg-[#161616] border-[#262626] text-neutral-200 hover:border-amber-400/30 hover:text-white'
                }`}
              >
                <span className="font-display text-xs sm:text-lg tracking-wide leading-tight flex items-center gap-1.5 sm:gap-2">
                  {filter.id === 'al-paso' && (
                    <AlPasoIcon
                      className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${iconColorClass}`}
                    />
                  )}
                  {filter.id === 'bajon-serio' && (
                    <BajonSerioIcon
                      className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${iconColorClass}`}
                    />
                  )}
                  {filter.id === 'para-compartir' && (
                    <ParaCompartirIcon
                      className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${iconColorClass}`}
                    />
                  )}
                  <span>{filter.title}</span>
                </span>
                <span className="hidden sm:block text-xs text-neutral-400 mt-1 truncate">
                  {filter.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grilla de productos interactivos (tocar para abrir Ticket de Comanda Visual) */}
      {filteredItems.length === 0 ? (
        <div className="bg-[#161616] border border-[#262626] rounded-xl p-10 text-center">
          <p className="text-base font-medium text-neutral-200 mb-2">
            No encontramos platos con ese ingrediente o nombre.
          </p>
          <p className="text-sm text-neutral-400 mb-6">
            Prueba buscando otra palabra o vuelve a ver toda la carta.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#D92323] hover:bg-[#b91c1c] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Ver toda la carta
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              onClick={() => handleSelectDish(item)}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && item.available) {
                  e.preventDefault();
                  handleSelectDish(item);
                }
              }}
              role={item.available ? 'button' : undefined}
              tabIndex={item.available ? 0 : undefined}
              aria-label={
                item.available
                  ? `Abrir ticket de comanda para ${item.name}, ${formatCLP(item.price)}`
                  : `${item.name}, agotado`
              }
              className={`bg-[#161616] border border-[#262626] rounded-xl overflow-hidden flex flex-row sm:flex-col items-stretch gap-3.5 sm:gap-0 p-3 sm:p-0 transition-all duration-200 ${
                item.available
                  ? 'cursor-pointer hover:border-amber-400/35 active:border-amber-400/35 sm:hover:-translate-y-0.5 hover:shadow-[0_18px_42px_-16px_rgba(251,192,45,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBC02D]'
                  : 'opacity-65 cursor-not-allowed'
              }`}
            >
              {/* Foto cuadrada en móvil / 4:3 en desktop */}
              <div className="relative w-24 h-24 sm:w-full sm:h-auto shrink-0 rounded-lg sm:rounded-none overflow-hidden">
                <ReactiveMedia
                  imageSrc={item.image}
                  videoSrc={item.videoSrc}
                  alt={item.name}
                  className="w-full h-full sm:aspect-[4/3]"
                  imgClassName={!item.available ? 'grayscale' : ''}
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#161616] to-transparent"
                />
              </div>

              {/* Nombre, ingredientes en 2 líneas y precio grande en #FBC02D */}
              <div className="flex-1 min-w-0 flex flex-col justify-between gap-2 sm:p-5 sm:pt-3 sm:gap-4">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-neutral-400 mb-0.5 sm:mb-1.5 truncate">
                    <span className="truncate">{item.categoryLabel}</span>
                    {!item.available ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-neutral-400 shrink-0">
                          Agotado
                        </span>
                      </>
                    ) : item.star ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#D92323] shrink-0">
                          Estrella
                        </span>
                      </>
                    ) : null}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white leading-tight truncate sm:whitespace-normal">
                    {item.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-400 leading-snug sm:leading-relaxed line-clamp-2 mt-1">
                    {item.description}
                  </p>
                </div>

                <div className="pt-1.5 sm:pt-4 border-t border-[#262626]/80 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] sm:text-[11px] text-neutral-400 truncate">
                    {item.available ? (
                      <>
                        <Receipt className="w-3 h-3 text-[#FBC02D] shrink-0" aria-hidden="true" />
                        <span>Ver comanda</span>
                      </>
                    ) : (
                      <span>Sin stock hoy</span>
                    )}
                  </span>
                  <span className="font-display text-2xl sm:text-3xl font-bold text-[#FBC02D] tabular-nums leading-none shrink-0">
                    {formatCLP(item.price)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Acordeón CSS: Extras y Agregados para tu Pedido */}
      <div className="mt-8 sm:mt-10 bg-[#161616] border border-[#262626] hover:border-amber-400/25 rounded-2xl overflow-hidden transition-colors">
        <button
          type="button"
          aria-expanded={extrasOpen}
          aria-controls="extras-panel"
          onClick={() => setExtrasOpen((prev) => !prev)}
          className="w-full min-h-[56px] px-4 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <PlanchaPrepIcon className="w-5 h-5 text-[#FBC02D] shrink-0" />
            <div>
              <h3 className="font-display text-xl sm:text-2xl tracking-wide text-white uppercase">
                Extras y Agregados para tu Pedido
              </h3>
              <p className="text-xs text-neutral-400">
                Personaliza tu mechada, churrasco o papas directo en ventanilla
              </p>
            </div>
          </div>

          <ChevronDown
            aria-hidden="true"
            className={`w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-200 ${
              extrasOpen ? 'rotate-180 text-[#FBC02D]' : ''
            }`}
          />
        </button>

        <div
          id="extras-panel"
          className={`grid transition-[grid-template-rows] duration-250 ease-out ${
            extrasOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          }`}
        >
          <div className="overflow-hidden">
            <ul className="border-t border-[#262626] divide-y divide-[#262626] px-4 sm:px-6">
              {EXTRAS_ITEMS.map((extra) => (
                <li
                  key={extra.id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      {extra.name}
                    </p>
                    <p className="text-xs text-neutral-400">{extra.detail}</p>
                  </div>

                  {extra.price !== null ? (
                    <span className="font-display text-xl font-bold text-[#FBC02D] tabular-nums shrink-0">
                      +{formatCLP(extra.price)}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-[#7CB342] shrink-0">
                      Cortesía
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
