import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface MediaImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Componente de imagen resiliente con política no-referrer y fallback visual
 * elegante si un archivo aún no existe o falla su carga.
 */
export function MediaImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  loading = 'lazy',
}: MediaImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setFailed(true);
  };

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1B1B1B] via-[#141414] to-[#0D0D0D] text-neutral-500 p-4 text-center ${className}`}
      >
        <Utensils className="w-7 h-7 mb-2 text-[#D92323]/70" aria-hidden="true" />
        <span className="text-xs font-medium text-neutral-400 max-w-[180px] line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}
