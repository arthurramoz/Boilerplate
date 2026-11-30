'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { localStorageKeys } from '@/utils/localStorageKeys';

const LoginPage = () => {
  const { setUser } = useAuth();

  const enterDemo = () => {
    const user = { id: 1, username: 'Visitante', email: '' };
    localStorage.setItem(localStorageKeys.user, JSON.stringify(user));
    setUser(user);
  };

  return (
    <main>
      <h1>Acesso de demonstração</h1>
      <button type="button" onClick={enterDemo}>
        Entrar como visitante
      </button>
      <Link href="/recovery">Recuperar acesso</Link>
    </main>
  );
};

export default LoginPage;
