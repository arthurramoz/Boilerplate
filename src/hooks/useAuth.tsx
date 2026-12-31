'use client';

import { localStorageKeys } from '@/utils/localStorageKeys';
import { redirect, usePathname } from 'next/navigation';
import {
  createContext,
  ReactNode,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export interface User {
  id: number;
  email: string;
  username: string;
}

export interface ILoginResponse {
  jwt: string;
  refreshToken: string;
  user: User;
}

interface IUserProvider {
  user: User;
  setUser: React.Dispatch<SetStateAction<User>>;
  isAuthenticated: boolean;
  logout: () => void;
}

interface ChildrenProps {
  children: ReactNode;
}

const AuthContext = createContext({} as IUserProvider);

const AuthProvider = ({ children }: ChildrenProps) => {
  const [user, setUser] = useState<User>({} as User);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const dataUser = localStorage.getItem(localStorageKeys.user);

    if (dataUser) {
      try {
        const saved = JSON.parse(dataUser);
        if (
          saved &&
          typeof saved.id === 'number' &&
          typeof saved.email === 'string' &&
          typeof saved.username === 'string'
        ) {
          setUser(saved);
        }
      } catch {
        localStorage.removeItem(localStorageKeys.user);
      }
    }

    setLoading(false);
  }, []);

  const isAuthenticated = !!user.id;

  const logout = useCallback(() => {
    localStorage.removeItem(localStorageKeys.user);
    localStorage.removeItem(localStorageKeys.accessToken);
    localStorage.removeItem(localStorageKeys.refreshToken);

    setUser({} as User);
  }, []);

  const session = useMemo(
    () => ({ user, setUser, isAuthenticated, logout }),
    [user, isAuthenticated, logout],
  );

  const publicRoutes = ['/login', '/recovery'];

  if (loading) {
    return null;
  }

  if (!isAuthenticated && !publicRoutes.includes(pathname)) {
    redirect('/login');
  }

  if (
    (isAuthenticated && publicRoutes.includes(pathname)) ||
    pathname === '/'
  ) {
    redirect('/home');
  }

  return (
    <AuthContext.Provider value={session}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => useContext(AuthContext);
