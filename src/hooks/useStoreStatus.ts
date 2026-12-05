import { useEffect, useState } from 'react';

export type DayKey = 'LUN' | 'MAR' | 'MIE' | 'JUE' | 'VIE' | 'SAB' | 'DOM';

export interface DaySchedule {
  key: DayKey;
  shortName: string;
  fullName: string;
  hoursLabel: string;
  openMin: number | null;
  closeMin: number | null; // Puede superar 1440 para cierres tras medianoche (ej: 1530 = 01:30 AM)
  isClosed: boolean;
}

export const WEEK_SCHEDULE: DaySchedule[] = [
  {
    key: 'LUN',
    shortName: 'LUN',
    fullName: 'Lunes',
    hoursLabel: 'Cerrado por descanso',
    openMin: null,
    closeMin: null,
    isClosed: true,
  },
  {
    key: 'MAR',
    shortName: 'MAR',
    fullName: 'Martes',
    hoursLabel: '18:30 – 00:00 hrs',
    openMin: 18 * 60 + 30,
    closeMin: 24 * 60,
    isClosed: false,
  },
  {
    key: 'MIE',
    shortName: 'MIÉ',
    fullName: 'Miércoles',
    hoursLabel: '18:30 – 00:00 hrs',
    openMin: 18 * 60 + 30,
    closeMin: 24 * 60,
    isClosed: false,
  },
  {
    key: 'JUE',
    shortName: 'JUE',
    fullName: 'Jueves',
    hoursLabel: '18:30 – 00:00 hrs',
    openMin: 18 * 60 + 30,
    closeMin: 24 * 60,
    isClosed: false,
  },
  {
    key: 'VIE',
    shortName: 'VIE',
    fullName: 'Viernes',
    hoursLabel: '18:30 – 01:30 hrs',
    openMin: 18 * 60 + 30,
    closeMin: 25 * 60 + 30,
    isClosed: false,
  },
  {
    key: 'SAB',
    shortName: 'SÁB',
    fullName: 'Sábado',
    hoursLabel: '18:30 – 01:30 hrs',
    openMin: 18 * 60 + 30,
    closeMin: 25 * 60 + 30,
    isClosed: false,
  },
  {
    key: 'DOM',
    shortName: 'DOM',
    fullName: 'Domingo',
    hoursLabel: '18:30 – 23:30 hrs',
    openMin: 18 * 60 + 30,
    closeMin: 23 * 60 + 30,
    isClosed: false,
  },
];

const EN_WEEKDAY_TO_INDEX: Record<string, number> = {
  Mon: 0,
  Tue: 1,
  Wed: 2,
  Thu: 3,
  Fri: 4,
  Sat: 5,
  Sun: 6,
};

export interface StoreStatus {
  isOpen: boolean;
  fullLabel: string;
  shortLabel: string;
  todayKey: DayKey;
  todayIndex: number;
  activeShiftIndex: number | null;
  timelinePct: number;
  timelineHeading: string;
  timelineDetail: string;
  currentTimeLabel: string;
}

function formatDuration(minutesTotal: number): string {
  const safe = Math.max(0, Math.round(minutesTotal));
  const hrs = Math.floor(safe / 60);
  const mins = safe % 60;
  if (hrs > 0 && mins > 0) return `${hrs}h ${mins}m`;
  if (hrs > 0) return `${hrs}h`;
  return `${mins} min`;
}

/**
 * Calcula estado en tiempo real, día actual y línea de tiempo de turno
 * según la hora oficial de Chile (America/Santiago).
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

    const todayIndex = EN_WEEKDAY_TO_INDEX[weekday] ?? 0;
    const prevIndex = (todayIndex + 6) % 7;
    const todaySchedule = WEEK_SCHEDULE[todayIndex];
    const prevSchedule = WEEK_SCHEDULE[prevIndex];

    const pad = (n: number) => String(n).padStart(2, '0');
    const currentTimeLabel = `${pad(hour)}:${pad(minute)} hrs`;

    // 1. Verificar turno extendido de madrugada heredado del día anterior
    if (
      prevSchedule.closeMin !== null &&
      prevSchedule.closeMin > 1440 &&
      totalMinutes < prevSchedule.closeMin - 1440 &&
      prevSchedule.openMin !== null
    ) {
      const elapsed = 1440 - prevSchedule.openMin + totalMinutes;
      const totalShift = prevSchedule.closeMin - prevSchedule.openMin;
      const remaining = prevSchedule.closeMin - (1440 + totalMinutes);
      const pct = Math.min(100, Math.max(0, (elapsed / totalShift) * 100));

      return {
        isOpen: true,
        fullLabel: 'Abierto ahora en la Plaza',
        shortLabel: 'Abierto',
        todayKey: todaySchedule.key,
        todayIndex,
        activeShiftIndex: prevIndex,
        timelinePct: pct,
        timelineHeading: `Turno ${prevSchedule.fullName} activo · Quedan ${formatDuration(remaining)}`,
        timelineDetail: prevSchedule.hoursLabel,
        currentTimeLabel,
      };
    }

    // 2. Verificar turno activo de hoy
    if (
      !todaySchedule.isClosed &&
      todaySchedule.openMin !== null &&
      todaySchedule.closeMin !== null &&
      totalMinutes >= todaySchedule.openMin &&
      totalMinutes < todaySchedule.closeMin
    ) {
      const elapsed = totalMinutes - todaySchedule.openMin;
      const totalShift = todaySchedule.closeMin - todaySchedule.openMin;
      const remaining = todaySchedule.closeMin - totalMinutes;
      const pct = Math.min(100, Math.max(0, (elapsed / totalShift) * 100));

      return {
        isOpen: true,
        fullLabel: 'Abierto ahora en la Plaza',
        shortLabel: 'Abierto',
        todayKey: todaySchedule.key,
        todayIndex,
        activeShiftIndex: todayIndex,
        timelinePct: pct,
        timelineHeading: `En servicio hoy · Quedan ${formatDuration(remaining)}`,
        timelineDetail: todaySchedule.hoursLabel,
        currentTimeLabel,
      };
    }

    // 3. Cerrado: calcular próxima apertura
    if (!todaySchedule.isClosed && todaySchedule.openMin !== null && totalMinutes < todaySchedule.openMin) {
      const minsUntilOpen = todaySchedule.openMin - totalMinutes;
      const daySpan = todaySchedule.openMin;
      const pct = Math.min(98, Math.max(4, (totalMinutes / daySpan) * 100));

      return {
        isOpen: false,
        fullLabel: 'Cerrado · Abrimos 18:30 hrs',
        shortLabel: 'Cerrado',
        todayKey: todaySchedule.key,
        todayIndex,
        activeShiftIndex: null,
        timelinePct: pct,
        timelineHeading: `Abrimos hoy en ${formatDuration(minsUntilOpen)}`,
        timelineDetail: 'Apertura 18:30 hrs',
        currentTimeLabel,
      };
    }

    // Buscar el próximo día abierto (ej. Lunes o después del cierre nocturno)
    let daysAhead = 1;
    while (daysAhead <= 7) {
      const candidate = WEEK_SCHEDULE[(todayIndex + daysAhead) % 7];
      if (!candidate.isClosed && candidate.openMin !== null) {
        const minsUntilTomorrow =
          (daysAhead * 1440 - totalMinutes) + candidate.openMin;
        const labelPrefix = daysAhead === 1 ? 'Mañana' : candidate.fullName;

        return {
          isOpen: false,
          fullLabel: 'Cerrado · Abrimos 18:30 hrs',
          shortLabel: 'Cerrado',
          todayKey: todaySchedule.key,
          todayIndex,
          activeShiftIndex: null,
          timelinePct: 100,
          timelineHeading: `Próxima apertura: ${labelPrefix} 18:30 hrs`,
          timelineDetail: `Faltan ${formatDuration(minsUntilTomorrow)}`,
          currentTimeLabel,
        };
      }
      daysAhead++;
    }

    return {
      isOpen: false,
      fullLabel: 'Cerrado · Abrimos 18:30 hrs',
      shortLabel: 'Cerrado',
      todayKey: todaySchedule.key,
      todayIndex,
      activeShiftIndex: null,
      timelinePct: 0,
      timelineHeading: 'Próxima apertura: 18:30 hrs',
      timelineDetail: 'Plaza de San Nicolás',
      currentTimeLabel,
    };
  } catch {
    return {
      isOpen: false,
      fullLabel: 'Cerrado · Abrimos 18:30 hrs',
      shortLabel: 'Cerrado',
      todayKey: 'LUN',
      todayIndex: 0,
      activeShiftIndex: null,
      timelinePct: 0,
      timelineHeading: 'Próxima apertura: 18:30 hrs',
      timelineDetail: 'Martes a Domingo',
      currentTimeLabel: '--:-- hrs',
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
