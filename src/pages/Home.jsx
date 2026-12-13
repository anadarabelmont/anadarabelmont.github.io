import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import Projects from '../components/Projects.jsx';
import About from '../components/About.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  const location = useLocation();

  // Vindo de outra página por um link de seção (ex: "Sobre" no cabeçalho),
  // rola até a seção depois que a página montou.
  useEffect(() => {
    const target = location.state?.scrollTo;
    if (target) {
      document.getElementById(target)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }, [location.key, location.state]);

  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Contact />
    </>
  );
}
