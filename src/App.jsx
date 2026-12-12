import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  // Apenas uma marca aberta por vez: abrir uma fecha a anterior.
  const [openId, setOpenId] = useState(null);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects openId={openId} onToggle={setOpenId} />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
