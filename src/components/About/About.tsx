import {
  AboutSection,
  AboutContainer,
  AboutImage,
  AboutContent,
  AboutStats,
  StatCard,
  AboutList,
  AboutListItem,
} from './About.styles';

export const About = () => {
  return (
    <AboutSection id="about">
      <AboutContainer>
        <AboutImage>
          <svg viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="500" height="400" rx="20" fill="#f3f4f6"/>
            <rect x="50" y="50" width="400" height="300" rx="15" fill="#e5e7eb"/>
            <circle cx="150" cy="120" r="40" fill="#6366f1"/>
            <rect x="220" y="90" width="200" height="20" rx="10" fill="#6366f1"/>
            <rect x="220" y="130" width="150" height="15" rx="7" fill="#cbd5e1"/>
            <rect x="50" y="200" width="180" height="120" rx="10" fill="#6366f1"/>
            <rect x="260" y="200" width="180" height="120" rx="10" fill="#10b981"/>
            <rect x="100" y="350" width="300" height="10" rx="5" fill="#6366f1"/>
          </svg>
        </AboutImage>
        
        <AboutContent>
          <h2>Quem Somos</h2>
          <p>
            Somos especialistas em transformação digital com mais de 10 anos de experiência 
            no mercado. Nossa missão é ajudar empresas a alcançarem seu máximo potencial 
            através de soluções inovadoras e estratégias comprovadas.
          </p>
          <p>
            Trabalhamos com uma abordagem centrada no cliente, combinando tecnologia de 
            ponta com criatividade para entregar resultados que superam expectativas.
          </p>
          
          <AboutList>
            <AboutListItem>
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Expertise comprovada no mercado digital</span>
            </AboutListItem>
            <AboutListItem>
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Equipe altamente qualificada e certificada</span>
            </AboutListItem>
            <AboutListItem>
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Metodologia ágil e orientada a resultados</span>
            </AboutListItem>
          </AboutList>
          
          <AboutStats>
            <StatCard>
              <h3>500+</h3>
              <p>Clientes Ativos</p>
            </StatCard>
            <StatCard>
              <h3>98%</h3>
              <p>Satisfação</p>
            </StatCard>
            <StatCard>
              <h3>10+</h3>
              <p>Anos no Mercado</p>
            </StatCard>
          </AboutStats>
        </AboutContent>
      </AboutContainer>
    </AboutSection>
  );
};
