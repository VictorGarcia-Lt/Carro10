import { useMemo, useState } from 'react';
import { ChevronDown, Search, X, Zap } from 'lucide-react';
import {
  CATEGORIES,
  EXTRAS_ITEMS,
  MENU_ITEMS,
  type MenuCategoryId,
} from '../data/menuData';
import { formatCLP, sanitizeText } from '../utils/security';
import { ReactiveMedia } from './ReactiveMedia';

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<MenuCategoryId>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [extrasOpen, setExtrasOpen] = useState(false);

  const filteredItems = useMemo(() => {
    const cleanQuery = normalizeSearch(sanitizeText(searchQuery, 60));

    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'todos' || item.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!cleanQuery) return true;

      const haystack = normalizeSearch(
        `${item.name} ${item.description} ${item.ingredients.join(' ')}`
      );
      return haystack.includes(cleanQuery);
    });
  }, [selectedCategory, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory('todos');
    setSearchQuery('');
  };

  return (
    <section
      id="carta"
      className="relative py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto border-t border-[#262626]"
    >
      {/* Cabecera + buscador ligero */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
        <div className="max-w-xl">
          <p className="text-xs sm:text-sm font-semibold text-[#FBC02D] mb-2">
            Carta Digital Oficial
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight">
            Nuestra Carta
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 mt-2">
            Explora nuestras preparaciones e ingredientes. Pide directamente en
            ventanilla en la Plaza de San Nicolás.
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

      {/* Barra sticky de filtros horizontales deslizables en móvil */}
      <div className="sticky top-14 md:top-16 z-30 bg-[#0D0D0D]/95 backdrop-blur-md border-b border-[#262626] -mx-4 px-4 sm:mx-0 sm:px-0 py-3 mb-8">
        <div
          role="tablist"
          aria-label="Categorías de la carta"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-[#D92323] border-[#D92323] text-white'
                    : 'bg-[#161616] border-[#262626] text-neutral-300 hover:text-white hover:border-white/20'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grilla de productos solo lectura */}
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className={`bg-[#161616] border border-[#262626] hover:border-amber-400/30 active:border-amber-400/30 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_-16px_rgba(251,192,45,0.16)] ${
                !item.available ? 'opacity-70' : ''
              }`}
            >
              {/* Fotografía o video reactivo 4:3 */}
              <div className="relative">
                <ReactiveMedia
                  imageSrc={item.image}
                  videoSrc={item.videoSrc}
                  alt={item.name}
                  className="aspect-[4/3] w-full"
                  imgClassName={!item.available ? 'grayscale' : ''}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#161616] to-transparent"
                />
              </div>

              {/* Contenido limpio sin botones de compra */}
              <div className="p-5 pt-3 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-neutral-400 mb-1.5">
                    <span>{item.categoryLabel}</span>
                    {!item.available ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-neutral-400">
                          Agotado
                        </span>
                      </>
                    ) : item.star ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#D92323]">
                          Estrella
                        </span>
                      </>
                    ) : null}
                  </div>

                  <h3 className="text-lg font-semibold text-white leading-snug mb-1.5">
                    {item.name}
                  </h3>

                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#262626] flex items-baseline justify-between gap-3">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-[#FBC02D] tabular-nums">
                    {formatCLP(item.price)}
                  </span>
                  <span className="text-xs text-neutral-500">
                    {item.available ? 'Disponible en local' : 'Sin stock hoy'}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Acordeón CSS: Extras y Agregados para tu Pedido */}
      <div className="mt-10 bg-[#161616] border border-[#262626] hover:border-amber-400/25 rounded-2xl overflow-hidden transition-colors">
        <button
          type="button"
          aria-expanded={extrasOpen}
          aria-controls="extras-panel"
          onClick={() => setExtrasOpen((prev) => !prev)}
          className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Zap
              className="w-5 h-5 text-[#FBC02D] shrink-0"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-display text-xl sm:text-2xl tracking-wide text-white uppercase">
                Extras y Agregados para tu Pedido
              </h3>
              <p className="text-xs text-neutral-400">
                Personaliza tu mechada, churrasco o papas al momento de pedir en
                ventanilla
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
            <ul className="border-t border-[#262626] divide-y divide-[#262626] px-5 sm:px-6">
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
