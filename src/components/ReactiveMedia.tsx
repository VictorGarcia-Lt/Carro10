import { useVideoObserver } from '../hooks/useVideoObserver';
import { MediaImage } from './MediaImage';

interface ReactiveMediaProps {
  imageSrc: string;
  videoSrc?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Contenedor multimedia compatible con fotos (.webp/.jpg) y videos cortos (.mp4)
 * de Google Flow con reproducción automática reactiva al scroll (IntersectionObserver).
 * Mantiene proporciones fijas sin deformación ni saltos de layout.
 */
export function ReactiveMedia({
  imageSrc,
  videoSrc,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: ReactiveMediaProps) {
  const { videoRef, hasVideoSource, handleVideoError } = useVideoObserver(0.35);

  return (
    <div className={`relative overflow-hidden bg-[#0D0D0D] ${className}`}>
      <MediaImage
        src={imageSrc}
        alt={alt}
        loading={loading}
        className={`w-full h-full object-cover ${imgClassName}`}
      />

      {videoSrc && hasVideoSource && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={imageSrc}
          onError={handleVideoError}
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${imgClassName}`}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
