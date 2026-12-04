import { useEffect, useRef, useState } from 'react';

/**
 * Hook ligero con IntersectionObserver para reproducir videos automáticamente
 * SOLO cuando entran en el viewport y pausarlos al salir.
 * Optimizado para redes móviles 4G y ahorro de batería.
 */
export function useVideoObserver(threshold = 0.35) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasVideoSource, setHasVideoSource] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !hasVideoSource) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const playPromise = videoEl.play();
            if (playPromise && typeof playPromise.then === 'function') {
              playPromise
                .then(() => setIsPlaying(true))
                .catch(() => setIsPlaying(false));
            }
          } else {
            videoEl.pause();
            setIsPlaying(false);
          }
        }
      },
      { threshold }
    );

    observer.observe(videoEl);

    return () => {
      observer.disconnect();
      videoEl.pause();
    };
  }, [hasVideoSource, threshold]);

  const handleVideoError = () => {
    setHasVideoSource(false);
    setIsPlaying(false);
  };

  return {
    videoRef,
    hasVideoSource,
    isPlaying,
    handleVideoError,
  };
}
