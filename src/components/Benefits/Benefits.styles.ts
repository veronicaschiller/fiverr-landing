import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const BenefitsSection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing.md};
  background-color: ${theme.colors.backgroundAlt};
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
    color: ${theme.colors.text};
  }
  
  p {
    font-size: ${theme.fontSizes.lg};
    color: ${theme.colors.textLight};
    max-width: 600px;
    margin: 0 auto;
  }
`;

export const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${theme.spacing.xl};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

export const BenefitCard = styled.div`
  background-color: ${theme.colors.background};
  padding: ${theme.spacing.xl};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.md};
  transition: ${theme.transitions.base};
  border: 1px solid ${theme.colors.borderLight};
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${theme.shadows.xl};
    border-color: ${theme.colors.primary};
  }
`;

export const IconWrapper = styled.div`
  width: 60px;
  height: 60px;
  border-radius: ${theme.borderRadius.md};
  background: linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: ${theme.spacing.md};
  
  svg {
    width: 30px;
    height: 30px;
    color: ${theme.colors.textWhite};
  }
`;

export const BenefitTitle = styled.h3`
  margin-bottom: ${theme.spacing.sm};
  color: ${theme.colors.text};
`;

export const BenefitDescription = styled.p`
  color: ${theme.colors.textLight};
  line-height: 1.7;
`;
