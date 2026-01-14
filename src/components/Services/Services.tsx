import {
  ServicesSection,
  Container,
  SectionHeader,
  ServicesGrid,
  ServiceCard,
  ServiceIcon,
  ServiceTitle,
  ServiceDescription,
  ServiceFeatures,
  ServiceFeature,
  ServiceButton,
} from './Services.styles';

const services = [
  {
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Desenvolvimento Web',
    description: 'Sites e aplicações web modernas, responsivas e otimizadas para conversão.',
    features: [
      'Design responsivo e moderno',
      'SEO otimizado',
      'Performance garantida',
      'Integração com APIs',
    ],
  },
  {
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Apps Mobile',
    description: 'Aplicativos nativos e híbridos para iOS e Android com experiência premium.',
    features: [
      'iOS e Android',
      'Interface intuitiva',
      'Notificações push',
      'Offline-first',
    ],
  },
  {
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
      </svg>
    ),
    title: 'Marketing Digital',
    description: 'Estratégias completas para aumentar sua visibilidade e gerar mais conversões.',
    features: [
      'Google Ads e Meta Ads',
      'SEO e SEM',
      'Gestão de redes sociais',
      'Email marketing',
    ],
  },
  {
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'E-commerce',
    description: 'Lojas virtuais completas com integrações de pagamento e gestão de estoque.',
    features: [
      'Plataformas customizadas',
      'Gateways de pagamento',
      'Gestão de produtos',
      'Analytics integrado',
    ],
  },
  {
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: 'Branding',
    description: 'Criação de identidade visual forte e consistente para seu negócio.',
    features: [
      'Logo e identidade visual',
      'Manual de marca',
      'Materiais gráficos',
      'Estratégia de marca',
    ],
  },
  {
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Consultoria',
    description: 'Análise estratégica e consultoria especializada para otimizar seus resultados.',
    features: [
      'Análise de mercado',
      'Estratégia digital',
      'Otimização de processos',
      'Mentoria executiva',
    ],
  },
];

export const Services = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ServicesSection id="services">
      <Container>
        <SectionHeader>
          <h2>Nossos Serviços</h2>
          <p>
            Soluções completas e personalizadas para transformar 
            seu negócio digital
          </p>
        </SectionHeader>
        
        <ServicesGrid>
          {services.map((service, index) => (
            <ServiceCard key={index}>
              <ServiceIcon>{service.icon}</ServiceIcon>
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServiceDescription>{service.description}</ServiceDescription>
              <ServiceFeatures>
                {service.features.map((feature, idx) => (
                  <ServiceFeature key={idx}>
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
                  </ServiceFeature>
                ))}
              </ServiceFeatures>
              <ServiceButton onClick={() => scrollToSection('cta')}>
                Solicitar Orçamento
              </ServiceButton>
            </ServiceCard>
          ))}
        </ServicesGrid>
      </Container>
    </ServicesSection>
  );
};
