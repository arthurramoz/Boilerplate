import { fireEvent, render, screen } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { localStorageKeys } from '@/utils/localStorageKeys';
import AuthProvider, { useAuth } from './useAuth';

// O redirect do Next interrompe a renderização lançando um erro.
vi.mock('next/navigation', () => ({
  redirect: (path: string) => {
    throw new Error(`redirect:${path}`);
  },
  usePathname: vi.fn(),
}));

const user = { id: 1, email: 'ana@exemplo.com', username: 'Ana' };

const Page = () => {
  const { user: current, logout } = useAuth();

  return (
    <>
      <p>{current.username}</p>
      <button type="button" onClick={logout}>
        Sair
      </button>
    </>
  );
};

const openPage = (path: string) => {
  vi.mocked(usePathname).mockReturnValue(path);

  return render(
    <AuthProvider>
      <Page />
    </AuthProvider>,
  );
};

describe('AuthProvider', () => {
  // Evita poluir o terminal com os erros esperados do redirect.
  const ignoreError = (event: ErrorEvent) => event.preventDefault();

  beforeEach(() => {
    window.addEventListener('error', ignoreError);
  });

  afterEach(() => {
    window.removeEventListener('error', ignoreError);
  });

  it('envia para o login quem não está logado', () => {
    expect(() => openPage('/home')).toThrow('redirect:/login');
  });

  it('mostra a página para quem está logado', () => {
    localStorage.setItem(localStorageKeys.user, JSON.stringify(user));

    openPage('/home');

    expect(screen.getByText('Ana')).toBeTruthy();
  });

  it('envia para a home quem já está logado e abre o login', () => {
    localStorage.setItem(localStorageKeys.user, JSON.stringify(user));

    expect(() => openPage('/login')).toThrow('redirect:/home');
  });

  it('limpa a sessão e volta para o login ao sair', () => {
    localStorage.setItem(localStorageKeys.user, JSON.stringify(user));
    localStorage.setItem(localStorageKeys.accessToken, 'token');
    openPage('/home');

    expect(() => fireEvent.click(screen.getByText('Sair'))).toThrow(
      'redirect:/login',
    );
    expect(localStorage.getItem(localStorageKeys.user)).toBeNull();
    expect(localStorage.getItem(localStorageKeys.accessToken)).toBeNull();
  });
});
