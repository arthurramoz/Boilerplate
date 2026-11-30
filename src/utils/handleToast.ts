import { toast } from 'react-toastify';
import axios from 'axios';

const notifyError = (message: string) =>
  toast.error(message, {
    position: 'top-right',
    autoClose: 5000,
  });

const notifySuccess = (message: string) =>
  toast.success(message, {
    position: 'top-right',
    autoClose: 5000,
  });

const errorTranslations: Record<string, string> = {
  'Invalid identifier or password': 'E-mail ou senha inválidos',
  'Too many requests, please try again later.':
    'Muitas requisições, por favor tente novamente mais tarde',
  'The provided current password is invalid': 'Senha antiga incorreta',
  'Username already taken': 'E-mail já esta sendo utilizado',
};

export const getErrorMessage = (err: any): string => {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data;
    const message = data?.error?.message ?? data?.message;
    if (typeof message === 'string' && message) return message;
  }

  if (err instanceof Error) {
    return err.message;
  }

  if (typeof err === 'string') {
    return err;
  }

  return err?.message || 'Erro inesperado';
};

const handleError = (err: any) => {
  const message = getErrorMessage(err);

  return notifyError(errorTranslations[message] || message);
};

export const handleSuccess = (message: string) => {
  return notifySuccess(message);
};

export default handleError;
