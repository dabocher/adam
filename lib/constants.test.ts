import { describe, expect, it } from 'vitest';
import {
  TIMEZONE,
  DAYS_OF_WEEK,
  DAYS_OF_WEEK_SHORT,
  SLOTS,
  SLOT_KEYS,
  SLOTS_PER_DAY,
  DAYS_PER_WEEK,
  SHIFT_GENERATION_WEEKS_AHEAD,
} from '../lib/constants';

describe('TIMEZONE', () => {
  it('is set to Europe/Madrid', () => {
    expect(TIMEZONE).toBe('Europe/Madrid');
  });
});

describe('DAYS_OF_WEEK', () => {
  it('has 7 days', () => {
    expect(DAYS_OF_WEEK).toHaveLength(7);
  });

  it('starts with Domingo (index 0)', () => {
    expect(DAYS_OF_WEEK[0]).toBe('Domingo');
  });

  it('contains all Spanish day names', () => {
    expect(DAYS_OF_WEEK).toEqual([
      'Domingo',
      'Lunes',
      'Martes',
      'Miércoles',
      'Jueves',
      'Viernes',
      'Sábado',
    ]);
  });
});

describe('DAYS_OF_WEEK_SHORT', () => {
  it('has 7 short names', () => {
    expect(DAYS_OF_WEEK_SHORT).toHaveLength(7);
  });

  it('contains abbreviated Spanish day names', () => {
    expect(DAYS_OF_WEEK_SHORT).toEqual([
      'Dom',
      'Lun',
      'Mar',
      'Mié',
      'Jue',
      'Vie',
      'Sáb',
    ]);
  });
});

describe('SLOTS', () => {
  it('has morning and evening slots', () => {
    expect(SLOTS.morning).toBeDefined();
    expect(SLOTS.evening).toBeDefined();
  });

  it('morning slot has correct label and times', () => {
    expect(SLOTS.morning.label).toBe('Mañana');
    expect(SLOTS.morning.start).toBe('09:00');
    expect(SLOTS.morning.end).toBe('11:00');
  });

  it('evening slot has correct label and times', () => {
    expect(SLOTS.evening.label).toBe('Tarde');
    expect(SLOTS.evening.start).toBe('18:00');
    expect(SLOTS.evening.end).toBe('20:00');
  });

  it('morning starts before evening', () => {
    expect(SLOTS.morning.start < SLOTS.evening.start).toBe(true);
  });
});

describe('SLOT_KEYS', () => {
  it('contains both slot keys', () => {
    expect(SLOT_KEYS).toEqual(['morning', 'evening']);
  });
});

describe('Constants values', () => {
  it('SLOTS_PER_DAY is 2', () => {
    expect(SLOTS_PER_DAY).toBe(2);
  });

  it('DAYS_PER_WEEK is 7', () => {
    expect(DAYS_PER_WEEK).toBe(7);
  });

  it('SHIFT_GENERATION_WEEKS_AHEAD is 4', () => {
    expect(SHIFT_GENERATION_WEEKS_AHEAD).toBe(4);
  });
});
