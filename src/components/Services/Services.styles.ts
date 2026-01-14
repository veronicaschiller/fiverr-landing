import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const ServicesSection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing.md};
  background: linear-gradient(135deg, ${theme.colors.backgroundAlt} 0%, ${theme.colors.background} 100%);
`;

export const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
`;

export const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: ${theme.spacing['3xl']};
  
  h2 {
    margin-bottom: ${theme.spacing.md};
  }
  
  p {
    font-size: ${theme.fontSizes.lg};
    color: ${theme.colors.textLight};
    max-width: 600px;
    margin: 0 auto;
  }
`;

export const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: ${theme.spacing.xl};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

export const ServiceCard = styled.div`
  background-color: ${theme.colors.background};
  border-radius: ${theme.borderRadius.xl};
  padding: ${theme.spacing.xl};
  box-shadow: ${theme.shadows.lg};
  transition: ${theme.transitions.base};
  border: 2px solid transparent;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 5px;
    background: linear-gradient(90deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%);
    transform: scaleX(0);
    transition: transform ${theme.transitions.base};
  }
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: ${theme.shadows['2xl']};
    border-color: ${theme.colors.primary};
    
    &::before {
      transform: scaleX(1);
    }
  }
`;

export const ServiceIcon = styled.div`
  width: 70px;
  height: 70px;
  border-radius: ${theme.borderRadius.md};
  background: linear-gradient(135deg, ${theme.colors.primary}20 0%, ${theme.colors.secondary}20 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: ${theme.spacing.md};
  
  svg {
    width: 35px;
    height: 35px;
    color: ${theme.colors.primary};
  }
`;

export const ServiceTitle = styled.h3`
  margin-bottom: ${theme.spacing.sm};
  color: ${theme.colors.text};
`;

export const ServiceDescription = styled.p`
  color: ${theme.colors.textLight};
  line-height: 1.7;
  margin-bottom: ${theme.spacing.md};
`;

export const ServiceFeatures = styled.ul`
  list-style: none;
  margin-bottom: ${theme.spacing.lg};
`;

export const ServiceFeature = styled.li`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  margin-bottom: ${theme.spacing.xs};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textLight};
  
  svg {
    width: 16px;
    height: 16px;
    color: ${theme.colors.secondary};
    flex-shrink: 0;
  }
`;

export const ServiceButton = styled.button`
  width: 100%;
  background-color: ${theme.colors.primary};
  color: ${theme.colors.textWhite};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.borderRadius.base};
  font-weight: ${theme.fontWeights.semibold};
  transition: ${theme.transitions.base};
  
  &:hover {
    background-color: ${theme.colors.primaryDark};
    transform: translateY(-2px);
  }
`;
