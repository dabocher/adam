/**
 * Constantes globales de la aplicación.
 */

export const TIMEZONE = 'Europe/Madrid' as const;

export const DAYS_OF_WEEK = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
] as const;

export const DAYS_OF_WEEK_SHORT = [
  'Dom',
  'Lun',
  'Mar',
  'Mié',
  'Jue',
  'Vie',
  'Sáb',
] as const;

export const SLOTS = {
  morning: {
    key: 'morning' as const,
    label: 'Mañana',
    start: '09:00',
    end: '11:00',
  },
  evening: {
    key: 'evening' as const,
    label: 'Tarde',
    start: '18:00',
    end: '20:00',
  },
} as const;

export const SLOT_KEYS = ['morning', 'evening'] as const;

export type SlotKey = (typeof SLOT_KEYS)[number];

export const SLOTS_PER_DAY = 2;
export const DAYS_PER_WEEK = 7;

// Umbrales de semanas para generar turnos
export const SHIFT_GENERATION_WEEKS_AHEAD = 4;
