import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%);
  color: ${theme.colors.textWhite};
  position: relative;
  overflow: hidden;
  padding: ${theme.spacing['3xl']} ${theme.spacing.md};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    opacity: 0.4;
  }
`;

export const HeroContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing['2xl']};
  align-items: center;
  position: relative;
  z-index: 1;
  
  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: ${theme.spacing.xl};
  }
`;

export const HeroContent = styled.div`
  h1 {
    color: ${theme.colors.textWhite};
    margin-bottom: ${theme.spacing.md};
    font-size: ${theme.fontSizes['6xl']};
    
    @media (max-width: ${theme.breakpoints.lg}) {
      font-size: ${theme.fontSizes['5xl']};
    }
    
    @media (max-width: ${theme.breakpoints.sm}) {
      font-size: ${theme.fontSizes['4xl']};
    }
  }
  
  p {
    font-size: ${theme.fontSizes.xl};
    margin-bottom: ${theme.spacing.xl};
    color: rgba(255, 255, 255, 0.9);
    line-height: 1.8;
    
    @media (max-width: ${theme.breakpoints.sm}) {
      font-size: ${theme.fontSizes.lg};
    }
  }
`;

export const HeroButtons = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  
  @media (max-width: ${theme.breakpoints.lg}) {
    justify-content: center;
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;

export const PrimaryButton = styled.button`
  background-color: ${theme.colors.textWhite};
  color: ${theme.colors.primary};
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.fontSizes.lg};
  font-weight: ${theme.fontWeights.semibold};
  box-shadow: ${theme.shadows.xl};
  transition: ${theme.transitions.base};
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: ${theme.shadows['2xl']};
  }
`;

export const SecondaryButton = styled.button`
  background-color: transparent;
  color: ${theme.colors.textWhite};
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  border: 2px solid ${theme.colors.textWhite};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.fontSizes.lg};
  font-weight: ${theme.fontWeights.semibold};
  transition: ${theme.transitions.base};
  
  &:hover {
    background-color: ${theme.colors.textWhite};
    color: ${theme.colors.primary};
    transform: translateY(-3px);
  }
`;

export const HeroImage = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  
  svg {
    width: 100%;
    max-width: 500px;
    height: auto;
    filter: drop-shadow(${theme.shadows['2xl']});
  }
  
  @media (max-width: ${theme.breakpoints.lg}) {
    order: -1;
  }
`;

export const FloatingCard = styled.div`
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing.md};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.xl};
  border: 1px solid rgba(255, 255, 255, 0.2);
  
  svg {
    width: 24px;
    height: 24px;
  }
  
  span {
    font-weight: ${theme.fontWeights.medium};
  }
`;
