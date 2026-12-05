import { useEffect } from 'react';
import { X } from 'lucide-react';
import { formatCLP } from '../utils/security';
import { PlanchaPrepIcon, PlazaPinIcon } from './BrandIcons';

export interface TicketIngredient {
  name: string;
  color: string;
}

export interface OrderTicketData {
  code: string;
  title: string;
  categoryLabel: string;
  prepTime: string;
  price: number;
  ingredients: TicketIngredient[];
}

export function mapIngredientsToTicket(rawIngredients: string[]): TicketIngredient[] {
  return rawIngredients.map((raw) => {
    const clean = raw.trim();
    const lower = clean.toLowerCase();

    let color = '#E5E5E5';
    if (lower.includes('palta') || lower.includes('menta') || lower.includes('limon') || lower.includes('limón') || lower.includes('verde') || lower.includes('ciboulette')) {
      color = '#7CB342';
    } else if (lower.includes('tomate')) {
      color = '#EF4444';
    } else if (lower.includes('mechada') || lower.includes('churrasco') || lower.includes('vacuno') || lower.includes('vienesa') || lower.includes('tocino')) {
      color = '#D92323';
    } else if (lower.includes('pan') || lower.includes('queso') || lower.includes('cheddar') || lower.includes('papa') || lower.includes('huevo') || lower.includes('cebolla')) {
      color = '#FBC02D';
    } else if (lower.includes('mayo')) {
      color = '#F5F5F5';
    }

    const formatted =
      clean.charAt(0).toUpperCase() + clean.slice(1);

    return { name: formatted, color };
  });
}

interface OrderTicketModalProps {
  ticket: OrderTicketData | null;
  onClose: () => void;
}

/**
 * Vista "Ticket de Comanda Visual" (Comanda de Plancha) para mostrar en ventanilla.
 * Borde dentado en CSS puro, tipografía JetBrains Mono + Bebas Neue, 0 carrito/WhatsApp.
 */
export function OrderTicketModal({ ticket, onClose }: OrderTicketModalProps) {
  useEffect(() => {
    if (!ticket) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [ticket, onClose]);

  if (!ticket) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md drop-shadow-[0_28px_60px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Borde dentado superior en CSS puro */}
        <div className="ticket-edge-top w-full" aria-hidden="true" />

        <div className="bg-[#141414] border-x border-[#262626] px-5 sm:px-6 py-5">
          {/* Cabecera técnica de comanda */}
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-dashed border-[#333333]">
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#D92323] uppercase">
                COMANDA DE PLANCHA · {ticket.code}
              </p>
              <p className="font-mono text-xs text-neutral-400 mt-0.5">
                {ticket.categoryLabel}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ticket de comanda"
              className="min-w-[40px] min-h-[40px] -mt-1 -mr-1 flex items-center justify-center rounded-lg text-neutral-400 hover:text-white hover:bg-[#222222] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Nombre del plato en gigante */}
          <div className="py-5 border-b border-dashed border-[#333333]">
            <h3
              id="ticket-title"
              className="font-display text-4xl sm:text-5xl font-bold text-white uppercase tracking-wide leading-[0.95] [text-wrap:balance]"
            >
              {ticket.title}
            </h3>

            <div className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-[#7CB342]">
              <PlanchaPrepIcon className="w-4 h-4 shrink-0" />
              <span>{ticket.prepTime}</span>
            </div>
          </div>

          {/* Lista de ingredientes con indicadores de color */}
          <div className="py-4 border-b border-dashed border-[#333333]">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-3">
              Detalle de ingredientes
            </p>
            <ul className="space-y-2">
              {ticket.ingredients.map((ing) => (
                <li
                  key={ing.name}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="flex items-center gap-2.5 text-neutral-100 font-medium">
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: ing.color }}
                    />
                    <span>{ing.name}</span>
                  </span>
                  <span className="font-mono text-[11px] text-neutral-500 uppercase">
                    INCLUIDO
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Precio final gigante */}
          <div className="py-5 flex items-baseline justify-between gap-4 border-b border-dashed border-[#333333]">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
              Total en ventanilla
            </span>
            <span className="font-display text-5xl font-bold text-[#FBC02D] tabular-nums leading-none">
              {formatCLP(ticket.price)}
            </span>
          </div>

          {/* Leyenda para ventanilla */}
          <div className="pt-4 text-center">
            <p className="font-mono text-xs text-neutral-200 tracking-wide">
              Muestra esta pantalla en ventanilla · Atención al paso
            </p>
            <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 font-mono text-[11px] text-neutral-500">
              <PlazaPinIcon className="w-3.5 h-3.5 text-[#D92323]" />
              <span>EL CARRO 10 · Plaza de San Nicolás</span>
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-4 w-full min-h-[44px] rounded-lg bg-[#D92323] hover:bg-[#b91c1c] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Listo, volver a la carta
            </button>
          </div>
        </div>

        {/* Borde dentado inferior en CSS puro */}
        <div className="ticket-edge-bottom w-full" aria-hidden="true" />
      </div>
    </div>
  );
}
