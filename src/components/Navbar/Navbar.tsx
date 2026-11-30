import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { NavbarContainer } from './styles';

const Navbar = () => {
  const { logout } = useAuth();

  return (
    <NavbarContainer aria-label="Menu principal">
      <Link href="/home">Início</Link>
      <button type="button" onClick={logout}>
        Sair
      </button>
    </NavbarContainer>
  );
};

export default Navbar;
