import { describe, expect, it } from 'vitest';

import { FormatISOtoPTBR, formatarDataHoraPTBR } from './format';

describe('FormatISOtoPTBR', () => {
  it('mantém o dia quando recebe só a data', () => {
    expect(FormatISOtoPTBR('2026-01-15')).toBe('15/01/2026');
  });

  it('mantém o mês e o ano no primeiro dia do ano', () => {
    expect(FormatISOtoPTBR('2026-01-01')).toBe('01/01/2026');
  });

  it('converte data com horário para o fuso do Brasil', () => {
    expect(FormatISOtoPTBR('2026-01-15T01:00:00Z')).toBe('14/01/2026');
  });

  it('retorna vazio quando não há data', () => {
    expect(FormatISOtoPTBR(undefined)).toBe('');
  });
});

describe('formatarDataHoraPTBR', () => {
  it('mostra data e hora no fuso do Brasil', () => {
    expect(formatarDataHoraPTBR('2026-01-15T15:30:00Z')).toBe(
      '15/01/2026 - 12:30',
    );
  });
});
