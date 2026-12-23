import { describe, expect, it } from 'vitest';
import { hoyEnCostaRica, parseFecha } from '@/lib/format';

describe('parseFecha', () => {
  it('no corre de día una fecha sin hora', () => {
    const fecha = parseFecha('2026-12-10');
    expect([fecha.getFullYear(), fecha.getMonth(), fecha.getDate()]).toEqual([
      2026, 11, 10,
    ]);
  });

  it('respeta la hora de un timestamp', () => {
    const iso = '2026-12-10T15:30:00.000Z';
    expect(parseFecha(iso).toISOString()).toBe(iso);
  });
});

describe('hoyEnCostaRica', () => {
  it('después de las 6 p. m. sigue siendo el mismo día en Costa Rica', () => {
    expect(hoyEnCostaRica(new Date('2026-12-11T02:00:00Z'))).toBe('2026-12-10');
  });
});
