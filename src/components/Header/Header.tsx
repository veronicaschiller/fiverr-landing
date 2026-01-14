import { useState, useEffect } from 'react';
import {
  HeaderWrapper,
  Nav,
  Logo,
  NavMenu,
  NavItem,
  CTAButton,
  MenuToggle,
} from './Header.styles';

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <HeaderWrapper scrolled={scrolled}>
      <Nav>
        <Logo onClick={() => scrollToSection('hero')}>
          Brand<span>Pro</span>
        </Logo>

        <MenuToggle onClick={() => setMenuOpen(!menuOpen)}>
          <span />
          <span />
          <span />
        </MenuToggle>

        <NavMenu isOpen={menuOpen}>
          <NavItem>
            <a onClick={() => scrollToSection('benefits')}>Benefícios</a>
          </NavItem>
          <NavItem>
            <a onClick={() => scrollToSection('about')}>Sobre</a>
          </NavItem>
          <NavItem>
            <a onClick={() => scrollToSection('services')}>Serviços</a>
          </NavItem>
          <NavItem>
            <a onClick={() => scrollToSection('testimonials')}>Depoimentos</a>
          </NavItem>
          <NavItem>
            <CTAButton onClick={() => scrollToSection('cta')}>Começar Agora</CTAButton>
          </NavItem>
        </NavMenu>
      </Nav>
    </HeaderWrapper>
  );
};
