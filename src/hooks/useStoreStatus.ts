import { useEffect, useState } from 'react';

export interface StoreStatus {
  isOpen: boolean;
  fullLabel: string;
  shortLabel: string;
}

/**
 * Calcula en tiempo real si EL CARRO 10 está abierto según la hora oficial
 * de Chile (America/Santiago) y los horarios de la Plaza de San Nicolás.
 */
export function getChileStoreStatus(date: Date = new Date()): StoreStatus {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Santiago',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });

    const parts = formatter.formatToParts(date);
    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const hour = rawHour === 24 ? 0 : rawHour;
    const totalMinutes = hour * 60 + minute;

    const openAt = 18 * 60 + 30; // 18:30 hrs
    let isOpen = false;

    switch (weekday) {
      case 'Tue':
      case 'Wed':
      case 'Thu':
        isOpen = totalMinutes >= openAt;
        break;
      case 'Fri':
        isOpen = totalMinutes >= openAt;
        break;
      case 'Sat':
        isOpen = totalMinutes < 90 || totalMinutes >= openAt;
        break;
      case 'Sun':
        isOpen =
          totalMinutes < 90 ||
          (totalMinutes >= openAt && totalMinutes < 23 * 60 + 30);
        break;
      default:
        isOpen = false;
        break;
    }

    return isOpen
      ? {
          isOpen: true,
          fullLabel: 'Abierto ahora en la Plaza',
          shortLabel: 'Abierto',
        }
      : {
          isOpen: false,
          fullLabel: 'Cerrado · Abrimos 18:30 hrs',
          shortLabel: 'Cerrado',
        };
  } catch {
    return {
      isOpen: false,
      fullLabel: 'Cerrado · Abrimos 18:30 hrs',
      shortLabel: 'Cerrado',
    };
  }
}

export function useStoreStatus(): StoreStatus {
  const [status, setStatus] = useState<StoreStatus>(() =>
    getChileStoreStatus()
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setStatus(getChileStoreStatus());
    }, 30_000);

    return () => window.clearInterval(intervalId);
  }, []);

  return status;
}
