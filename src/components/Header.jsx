export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-10">
        <a href="#inicio" className="font-title text-base tracking-tight md:text-lg">
          Anadara Belmont Zanin
        </a>
        <nav className="flex items-center gap-4 text-sm md:gap-8 md:text-base">
          <a href="#projetos" className="transition-opacity hover:opacity-60">Projetos</a>
          <a href="#sobre" className="transition-opacity hover:opacity-60">Sobre</a>
          <a href="#contato" className="transition-opacity hover:opacity-60">Contato</a>
        </nav>
      </div>
    </header>
  );
}
