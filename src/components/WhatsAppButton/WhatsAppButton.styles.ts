import styled, { keyframes } from 'styled-components';
import { theme } from '../../styles/theme';

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`;

export const WhatsAppButton = styled.a`
  position: fixed;
  bottom: ${theme.spacing.xl};
  right: ${theme.spacing.xl};
  width: 60px;
  height: 60px;
  background-color: #25D366;
  border-radius: ${theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${theme.shadows.xl};
  z-index: ${theme.zIndices.fixed};
  transition: ${theme.transitions.base};
  animation: ${pulse} 2s ease-in-out infinite;
  
  svg {
    width: 35px;
    height: 35px;
    color: ${theme.colors.textWhite};
  }
  
  &:hover {
    transform: scale(1.1);
    box-shadow: ${theme.shadows['2xl']};
    animation: none;
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    bottom: ${theme.spacing.md};
    right: ${theme.spacing.md};
    width: 50px;
    height: 50px;
    
    svg {
      width: 28px;
      height: 28px;
    }
  }
`;

export const WhatsAppTooltip = styled.span`
  position: absolute;
  right: 70px;
  background-color: ${theme.colors.backgroundDark};
  color: ${theme.colors.textWhite};
  padding: ${theme.spacing.xs} ${theme.spacing.md};
  border-radius: ${theme.borderRadius.base};
  white-space: nowrap;
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  opacity: 0;
  pointer-events: none;
  transition: ${theme.transitions.fast};
  
  ${WhatsAppButton}:hover & {
    opacity: 1;
  }
  
  &::after {
    content: '';
    position: absolute;
    right: -8px;
    top: 50%;
    transform: translateY(-50%);
    border: 4px solid transparent;
    border-left-color: ${theme.colors.backgroundDark};
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    display: none;
  }
`;
