export default function Contact() {
  return (
    <section id="contato" className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
      <h2 className="mb-8 font-title text-sm uppercase tracking-[0.32em] text-muted">Contato</h2>
      <ul className="space-y-3 text-xl md:text-2xl">
        <li>
          <a href="mailto:anadarabelmont01@gmail.com" className="break-all border-b border-ink/40 pb-0.5 transition-colors hover:border-ink">
            anadarabelmont01@gmail.com
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/anadarabelmont/"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-ink/40 pb-0.5 transition-colors hover:border-ink"
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </section>
  );
}
