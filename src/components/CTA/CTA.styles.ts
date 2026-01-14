import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const CTASection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing.md};
  background: linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%);
  color: ${theme.colors.textWhite};
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
    border-radius: ${theme.borderRadius.full};
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -50%;
    left: -20%;
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
    border-radius: ${theme.borderRadius.full};
  }
`;

export const CTAContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 1;
`;

export const CTATitle = styled.h2`
  color: ${theme.colors.textWhite};
  margin-bottom: ${theme.spacing.md};
  font-size: ${theme.fontSizes['4xl']};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes['3xl']};
  }
`;

export const CTADescription = styled.p`
  font-size: ${theme.fontSizes.xl};
  margin-bottom: ${theme.spacing.xl};
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.8;
  
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.lg};
  }
`;

export const CTAForm = styled.form`
  display: flex;
  gap: ${theme.spacing.md};
  max-width: 600px;
  margin: 0 auto ${theme.spacing.xl};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;

export const CTAInput = styled.input`
  flex: 1;
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  border: none;
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.fontSizes.base};
  outline: none;
  transition: ${theme.transitions.base};
  
  &:focus {
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
  }
  
  &::placeholder {
    color: ${theme.colors.textLight};
  }
`;

export const CTAButton = styled.button`
  background-color: ${theme.colors.secondary};
  color: ${theme.colors.textWhite};
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.fontSizes.lg};
  font-weight: ${theme.fontWeights.semibold};
  box-shadow: ${theme.shadows.xl};
  transition: ${theme.transitions.base};
  white-space: nowrap;
  
  &:hover {
    background-color: ${theme.colors.secondaryDark};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows['2xl']};
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    width: 100%;
  }
`;

export const CTAFeatures = styled.div`
  display: flex;
  justify-content: center;
  gap: ${theme.spacing.xl};
  flex-wrap: wrap;
  margin-top: ${theme.spacing.xl};
`;

export const CTAFeature = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  color: rgba(255, 255, 255, 0.9);
  
  svg {
    width: 24px;
    height: 24px;
    color: ${theme.colors.secondary};
  }
  
  span {
    font-weight: ${theme.fontWeights.medium};
  }
`;
