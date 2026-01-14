import {
  HeroSection,
  HeroContainer,
  HeroContent,
  HeroButtons,
  PrimaryButton,
  SecondaryButton,
  HeroImage,
  FloatingCard,
} from './Hero.styles';

export const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <HeroSection id="hero">
      <HeroContainer>
        <HeroContent>
          <h1>Transforme Seu Negócio Digital</h1>
          <p>
            Soluções inovadoras e estratégicas para impulsionar sua presença online 
            e alcançar resultados extraordinários no mercado digital.
          </p>
          <HeroButtons>
            <PrimaryButton onClick={() => scrollToSection('cta')}>
              Começar Agora
            </PrimaryButton>
            <SecondaryButton onClick={() => scrollToSection('services')}>
              Conhecer Serviços
            </SecondaryButton>
          </HeroButtons>
          <FloatingCard>
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Mais de 500+ clientes satisfeitos</span>
          </FloatingCard>
        </HeroContent>
        
        <HeroImage>
          <svg viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="50" y="50" width="400" height="300" rx="20" fill="rgba(255,255,255,0.1)"/>
            <rect x="80" y="80" width="150" height="120" rx="10" fill="rgba(255,255,255,0.2)"/>
            <rect x="260" y="80" width="150" height="120" rx="10" fill="rgba(255,255,255,0.2)"/>
            <rect x="80" y="230" width="330" height="80" rx="10" fill="rgba(255,255,255,0.2)"/>
            <circle cx="420" cy="100" r="30" fill="rgba(16, 185, 129, 0.8)"/>
            <circle cx="420" cy="180" r="25" fill="rgba(245, 158, 11, 0.8)"/>
            <circle cx="420" cy="250" r="20" fill="rgba(239, 68, 68, 0.8)"/>
          </svg>
        </HeroImage>
      </HeroContainer>
    </HeroSection>
  );
};
