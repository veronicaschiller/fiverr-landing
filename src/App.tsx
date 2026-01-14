import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { Benefits } from './components/Benefits/Benefits';
import { About } from './components/About/About';
import { Services } from './components/Services/Services';
import { Testimonials } from './components/Testimonials/Testimonials';
import { CTA } from './components/CTA/CTA';
import { Footer } from './components/Footer/Footer';
import { WhatsAppFloat } from './components/WhatsAppButton/WhatsAppButton';

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Benefits />
      <About />
      <Services />
      <Testimonials />
      <CTA />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

export default App;
