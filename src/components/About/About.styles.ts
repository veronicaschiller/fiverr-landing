import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const AboutSection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing.md};
  background-color: ${theme.colors.background};
`;

export const AboutContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing['3xl']};
  align-items: center;
  
  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.xl};
  }
`;

export const AboutImage = styled.div`
  position: relative;
  
  img {
    width: 100%;
    border-radius: ${theme.borderRadius.xl};
    box-shadow: ${theme.shadows.xl};
  }
  
  &::before {
    content: '';
    position: absolute;
    top: -20px;
    left: -20px;
    right: 20px;
    bottom: 20px;
    background: linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%);
    border-radius: ${theme.borderRadius.xl};
    z-index: -1;
  }
`;

export const AboutContent = styled.div`
  h2 {
    margin-bottom: ${theme.spacing.md};
  }
  
  p {
    font-size: ${theme.fontSizes.lg};
    color: ${theme.colors.textLight};
    line-height: 1.8;
    margin-bottom: ${theme.spacing.md};
  }
`;

export const AboutStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.xl};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  text-align: center;
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.backgroundAlt};
  border-radius: ${theme.borderRadius.md};
  
  h3 {
    font-size: ${theme.fontSizes['3xl']};
    color: ${theme.colors.primary};
    margin-bottom: ${theme.spacing.xs};
  }
  
  p {
    font-size: ${theme.fontSizes.sm};
    color: ${theme.colors.textLight};
    margin: 0;
  }
`;

export const AboutList = styled.ul`
  list-style: none;
  margin-top: ${theme.spacing.lg};
`;

export const AboutListItem = styled.li`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.sm};
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.text};
  
  svg {
    width: 24px;
    height: 24px;
    color: ${theme.colors.secondary};
    flex-shrink: 0;
  }
`;
