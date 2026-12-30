import { describe, expect, it } from 'vitest';

import { ChangeySchema, LoginSchema } from './LoginSchema';

describe('LoginSchema', () => {
  it('aceita e-mail e senha válidos', async () => {
    const form = { email: 'ana@exemplo.com', password: '123456' };

    await expect(LoginSchema.validate(form)).resolves.toEqual(form);
  });

  it('recusa e-mail inválido', async () => {
    const form = { email: 'ana', password: '123456' };

    await expect(LoginSchema.validate(form)).rejects.toThrow(
      'Insira um e-mail válido',
    );
  });

  it('recusa senha com menos de 6 dígitos', async () => {
    const form = { email: 'ana@exemplo.com', password: '12345' };

    await expect(LoginSchema.validate(form)).rejects.toThrow(
      'Mínimo de 6 digitos',
    );
  });
});

describe('ChangeySchema', () => {
  it('recusa confirmação diferente da senha', async () => {
    const form = { password: '123456', confirmPassword: '654321' };

    await expect(ChangeySchema.validate(form)).rejects.toThrow(
      'As senhas devem coincidir',
    );
  });
});
