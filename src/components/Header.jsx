import { Link } from 'react-router-dom';
import ScrollLink from './ScrollLink.jsx';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-10">
        <Link to="/" className="font-title text-base tracking-tight md:text-lg">
          Anadara Belmont Zanin
        </Link>
        <nav className="flex items-center gap-4 text-sm md:gap-8 md:text-base">
          <ScrollLink to="projetos" className="transition-opacity hover:opacity-60">Projetos</ScrollLink>
          <ScrollLink to="sobre" className="transition-opacity hover:opacity-60">Sobre</ScrollLink>
          <ScrollLink to="contato" className="transition-opacity hover:opacity-60">Contato</ScrollLink>
        </nav>
      </div>
    </header>
  );
}
