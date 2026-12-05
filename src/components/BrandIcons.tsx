interface IconProps {
  className?: string;
}

/**
 * Icono minimalista de cronómetro de precisión ("Al Paso")
 */
export function AlPasoIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition-colors duration-200 ${className}`}
    >
      <path d="M10 2h4" />
      <path d="M12 14l3-3" />
      <circle cx="12" cy="14" r="8" />
      <path d="M19 7l1.5-1.5" />
    </svg>
  );
}

/**
 * Icono geométrico abstracto de llama/corona ("Bajón Serio")
 */
export function BajonSerioIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition-colors duration-200 ${className}`}
    >
      <path d="M12 3c2.4 3.2 5.5 5.4 5.5 9.5a5.5 5.5 0 1 1-11 0c0-2.4 1.1-4.5 2.5-6.2.4 1.6 1.5 2.7 2.8 3.2-.3-2.3.1-4.5.2-6.5z" />
      <path d="M9.5 15.5a2.5 2.5 0 0 0 5 0c0-1.3-.8-2.3-2.5-3.5-1.7 1.2-2.5 2.2-2.5 3.5z" />
    </svg>
  );
}

/**
 * Icono geométrico minimalista de cono/porción doble ("Para Compartir")
 */
export function ParaCompartirIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition-colors duration-200 ${className}`}
    >
      <path d="M6.5 10.5L8.5 20.5h7l2-10" />
      <path d="M5.5 10.5c2.2 1.2 4.3 1.2 6.5 0 2.2 1.2 4.3 1.2 6.5 0" />
      <path d="M8.5 10.5V5.5" />
      <path d="M12 11V3.5" />
      <path d="M15.5 10.5V5" />
    </svg>
  );
}

/**
 * Icono minimalista de espátula de plancha y vapor ascendente ("Tiempo en plancha")
 */
export function PlanchaPrepIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition-colors duration-200 ${className}`}
    >
      <path d="M4 18h16" />
      <path d="M7 14c0-1.5 1.2-2 1.2-3.5S7 8.5 7 7" />
      <path d="M12 14c0-1.5 1.2-2 1.2-3.5S12 8.5 12 7" />
      <path d="M17 14c0-1.5 1.2-2 1.2-3.5S17 8.5 17 7" />
      <path d="M6 21h12" />
    </svg>
  );
}

/**
 * Pin geométrico minimalista de trazo fino ("Ubicación / Plaza")
 */
export function PlazaPinIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition-colors duration-200 ${className}`}
    >
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}
