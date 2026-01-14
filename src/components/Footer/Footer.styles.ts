import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const FooterWrapper = styled.footer`
  background-color: ${theme.colors.backgroundDark};
  color: ${theme.colors.textWhite};
  padding: ${theme.spacing['3xl']} ${theme.spacing.md} ${theme.spacing.xl};
`;

export const FooterContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
`;

export const FooterContent = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: ${theme.spacing.xl};
  margin-bottom: ${theme.spacing['2xl']};
  
  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

export const FooterSection = styled.div`
  h3 {
    color: ${theme.colors.textWhite};
    font-size: ${theme.fontSizes.xl};
    margin-bottom: ${theme.spacing.md};
  }
  
  p {
    color: rgba(255, 255, 255, 0.7);
    line-height: 1.8;
    margin-bottom: ${theme.spacing.md};
  }
`;

export const FooterLogo = styled.div`
  font-size: ${theme.fontSizes['2xl']};
  font-weight: ${theme.fontWeights.bold};
  font-family: ${theme.fonts.heading};
  color: ${theme.colors.textWhite};
  margin-bottom: ${theme.spacing.md};
  
  span {
    color: ${theme.colors.secondary};
  }
`;

export const FooterLinks = styled.ul`
  list-style: none;
`;

export const FooterLink = styled.li`
  margin-bottom: ${theme.spacing.sm};
  
  a {
    color: rgba(255, 255, 255, 0.7);
    transition: ${theme.transitions.fast};
    display: inline-block;
    
    &:hover {
      color: ${theme.colors.primary};
      transform: translateX(5px);
    }
  }
`;

export const SocialLinks = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.md};
`;

export const SocialLink = styled.a`
  width: 40px;
  height: 40px;
  border-radius: ${theme.borderRadius.base};
  background-color: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: ${theme.transitions.base};
  
  svg {
    width: 20px;
    height: 20px;
    color: ${theme.colors.textWhite};
  }
  
  &:hover {
    background-color: ${theme.colors.primary};
    transform: translateY(-3px);
  }
`;

export const FooterBottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: ${theme.spacing.lg};
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: rgba(255, 255, 255, 0.5);
  
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.md};
    text-align: center;
  }
`;

export const FooterCopyright = styled.p`
  margin: 0;
`;

export const FooterBottomLinks = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  
  a {
    color: rgba(255, 255, 255, 0.5);
    transition: ${theme.transitions.fast};
    
    &:hover {
      color: ${theme.colors.primary};
    }
  }
`;
