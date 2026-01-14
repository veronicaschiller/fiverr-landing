import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  CTASection,
  CTAContainer,
  CTATitle,
  CTADescription,
  CTAForm,
  CTAInput,
  CTAButton,
  CTAFeatures,
  CTAFeature,
} from './CTA.styles';

export const CTA = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Aqui você pode adicionar lógica de envio
    console.log('Email submitted:', email);
    alert('Obrigado! Entraremos em contato em breve.');
    setEmail('');
  };

  return (
    <CTASection id="cta">
      <CTAContainer>
        <CTATitle>Pronto Para Começar?</CTATitle>
        <CTADescription>
          Transforme seu negócio hoje mesmo. Receba uma consultoria gratuita 
          e descubra como podemos impulsionar seus resultados.
        </CTADescription>
        
        <CTAForm onSubmit={handleSubmit}>
          <CTAInput
            type="email"
            placeholder="Digite seu melhor e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <CTAButton type="submit">Começar Agora</CTAButton>
        </CTAForm>
        
        <CTAFeatures>
          <CTAFeature>
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Consultoria gratuita</span>
          </CTAFeature>
          <CTAFeature>
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Sem compromisso</span>
          </CTAFeature>
          <CTAFeature>
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Resposta em 24h</span>
          </CTAFeature>
        </CTAFeatures>
      </CTAContainer>
    </CTASection>
  );
};
