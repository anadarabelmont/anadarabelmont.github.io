import { Link } from 'react-router-dom';
import ScrollLink from './ScrollLink.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 md:flex-nowrap md:gap-4 md:px-10 md:py-4">
        <Link to="/" className="whitespace-nowrap font-title text-base tracking-tight md:text-lg">
          Anadara Belmont Zanin
        </Link>
        <nav className="flex w-full items-center justify-between text-sm md:w-auto md:justify-end md:gap-8 md:text-base">
          <ScrollLink to="projetos" className="transition-opacity hover:opacity-60">Projetos</ScrollLink>
          <ScrollLink to="sobre" className="transition-opacity hover:opacity-60">Sobre</ScrollLink>
          <ScrollLink to="contato" className="transition-opacity hover:opacity-60">Contato</ScrollLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
