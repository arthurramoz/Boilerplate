import styled from 'styled-components';

export const NavbarContainer = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
  background: ${({ theme }) => theme.colors.white};
`;
