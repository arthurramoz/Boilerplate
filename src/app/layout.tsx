import Providers from '@/components/Providers/Providers';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Novo Projeto',
  description: 'Novo Projeto',
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
};

export default RootLayout;
