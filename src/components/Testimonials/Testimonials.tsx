import {
  TestimonialsSection,
  Container,
  SectionHeader,
  TestimonialsGrid,
  TestimonialCard,
  TestimonialHeader,
  Avatar,
  TestimonialInfo,
  Rating,
  TestimonialText,
} from './Testimonials.styles';

const testimonials = [
  {
    name: 'Maria Silva',
    position: 'CEO, TechStart',
    avatar: 'MS',
    rating: 5,
    text: 'Trabalhar com esta equipe foi transformador para nosso negócio. Em apenas 3 meses, aumentamos nossas conversões em 250%. Profissionais altamente qualificados e comprometidos com resultados.',
  },
  {
    name: 'João Santos',
    position: 'Diretor de Marketing, InnovaCorp',
    avatar: 'JS',
    rating: 5,
    text: 'Excelente atendimento e resultados acima das expectativas. A estratégia digital desenvolvida superou todas as nossas metas e nos posicionou como líderes no mercado.',
  },
  {
    name: 'Ana Paula Costa',
    position: 'Fundadora, EcoStore',
    avatar: 'AC',
    rating: 5,
    text: 'Nossa loja virtual nunca esteve tão bem! O design ficou incrível e as vendas triplicaram. Recomendo para qualquer empresa que queira crescer no digital.',
  },
  {
    name: 'Carlos Eduardo',
    position: 'Gerente de Projetos, DevSolutions',
    avatar: 'CE',
    rating: 5,
    text: 'Impressionante a qualidade técnica e o compromisso com prazos. Entregaram um produto final impecável que superou todas as nossas expectativas técnicas e de negócio.',
  },
  {
    name: 'Patricia Oliveira',
    position: 'CMO, FashionBrand',
    avatar: 'PO',
    rating: 5,
    text: 'A transformação da nossa marca foi incrível! O trabalho de branding e identidade visual nos diferenciou completamente no mercado. Equipe criativa e profissional.',
  },
  {
    name: 'Roberto Mendes',
    position: 'Proprietário, Consulting Pro',
    avatar: 'RM',
    rating: 5,
    text: 'ROI fantástico! Investimento que valeu cada centavo. Em 6 meses recuperamos o investimento e ainda lucramos 300%. Parceria de longo prazo garantida.',
  },
];

export const Testimonials = () => {
  return (
    <TestimonialsSection id="testimonials">
      <Container>
        <SectionHeader>
          <h2>O Que Nossos Clientes Dizem</h2>
          <p>
            Confira os depoimentos de empresas que transformaram 
            seus negócios com nossas soluções
          </p>
        </SectionHeader>
        
        <TestimonialsGrid>
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index}>
              <TestimonialHeader>
                <Avatar>{testimonial.avatar}</Avatar>
                <TestimonialInfo>
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.position}</p>
                </TestimonialInfo>
              </TestimonialHeader>
              
              <Rating>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </Rating>
              
              <TestimonialText>"{testimonial.text}"</TestimonialText>
            </TestimonialCard>
          ))}
        </TestimonialsGrid>
      </Container>
    </TestimonialsSection>
  );
};
