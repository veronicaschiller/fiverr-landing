import styled from 'styled-components';

export const HeaderWrapper = styled.header<{ scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: ${props => props.theme.zIndices.sticky};
  background-color: ${props => props.scrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent'};
  backdrop-filter: ${props => props.scrolled ? 'blur(10px)' : 'none'};
  box-shadow: ${props => props.scrolled ? props.theme.shadows.md : 'none'};
  transition: all ${props => props.theme.transitions.base};
  padding: ${props => props.theme.spacing.sm} 0;
`;

export const Nav = styled.nav`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.md};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Logo = styled.div`
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  font-family: ${props => props.theme.fonts.heading};
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
  
  span {
    color: ${props => props.theme.colors.secondary};
  }
`;

export const NavMenu = styled.ul<{ isOpen: boolean }>`
  display: flex;
  gap: ${props => props.theme.spacing.lg};
  align-items: center;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    flex-direction: column;
    background-color: white;
    padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.md};
    box-shadow: ${props => props.theme.shadows.lg};
    transform: ${props => props.isOpen ? 'translateX(0)' : 'translateX(100%)'};
    transition: transform ${props => props.theme.transitions.base};
    gap: ${props => props.theme.spacing.md};
  }
`;

export const NavItem = styled.li`
  a {
    font-weight: ${props => props.theme.fontWeights.medium};
    color: ${props => props.theme.colors.text};
    padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.sm};
    border-radius: ${props => props.theme.borderRadius.base};
    transition: ${props => props.theme.transitions.fast};
    
    &:hover {
      color: ${props => props.theme.colors.primary};
      background-color: ${props => props.theme.colors.backgroundAlt};
    }
  }
`;

export const CTAButton = styled.a`
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.primaryDark} 100%);
  color: ${props => props.theme.colors.textWhite};
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.full};
  font-weight: ${props => props.theme.fontWeights.semibold};
  box-shadow: ${props => props.theme.shadows.md};
  transition: ${props => props.theme.transitions.base};
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.xl};
  }
`;

export const MenuToggle = styled.button`
  display: none;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: ${props => props.theme.spacing.xs};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    display: block;
  }
  
  span {
    display: block;
    width: 25px;
    height: 3px;
    background-color: ${props => props.theme.colors.text};
    margin: 5px 0;
    transition: ${props => props.theme.transitions.fast};
    border-radius: ${props => props.theme.borderRadius.sm};
  }
`;
