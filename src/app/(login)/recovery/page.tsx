import Link from 'next/link';

const RecoveryPage = () => (
  <main>
    <h1>Recuperar acesso</h1>
    <p>A recuperação de senha requer um serviço de autenticação configurado.</p>
    <Link href="/login">Voltar ao login</Link>
  </main>
);

export default RecoveryPage;
