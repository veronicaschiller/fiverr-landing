import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const TestimonialsSection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing.md};
  background-color: ${theme.colors.background};
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 100%;
    background: linear-gradient(135deg, ${theme.colors.primary}05 0%, ${theme.colors.secondary}05 100%);
    z-index: 0;
  }
`;

export const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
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

export const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: ${theme.spacing.xl};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

export const TestimonialCard = styled.div`
  background-color: ${theme.colors.background};
  padding: ${theme.spacing.xl};
  border-radius: ${theme.borderRadius.xl};
  box-shadow: ${theme.shadows.lg};
  border: 1px solid ${theme.colors.borderLight};
  transition: ${theme.transitions.base};
  position: relative;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${theme.shadows.xl};
  }
  
  &::before {
    content: '"';
    position: absolute;
    top: ${theme.spacing.md};
    left: ${theme.spacing.md};
    font-size: ${theme.fontSizes['6xl']};
    font-family: ${theme.fonts.heading};
    color: ${theme.colors.primary};
    opacity: 0.1;
    line-height: 1;
  }
`;

export const TestimonialHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.md};
  position: relative;
  z-index: 1;
`;

export const Avatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: ${theme.borderRadius.full};
  background: linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.textWhite};
  font-weight: ${theme.fontWeights.bold};
  font-size: ${theme.fontSizes.xl};
  flex-shrink: 0;
`;

export const TestimonialInfo = styled.div`
  h4 {
    font-size: ${theme.fontSizes.lg};
    margin-bottom: ${theme.spacing.xs};
    color: ${theme.colors.text};
  }
  
  p {
    font-size: ${theme.fontSizes.sm};
    color: ${theme.colors.textLight};
    margin: 0;
  }
`;

export const Rating = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: ${theme.spacing.md};
  
  svg {
    width: 20px;
    height: 20px;
    color: ${theme.colors.accent};
  }
`;

export const TestimonialText = styled.p`
  font-size: ${theme.fontSizes.base};
  line-height: 1.8;
  color: ${theme.colors.text};
  font-style: italic;
`;
