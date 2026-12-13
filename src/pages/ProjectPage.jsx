import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { techProjects } from '../data/tech.js';

const EASE = [0.22, 0.61, 0.36, 1];

// Página de um único projeto de tech. Mostra só o projeto da URL (/projeto/:slug).
export default function ProjectPage() {
  const { slug } = useParams();
  const project = techProjects.find((item) => item.slug === slug);
  const reduce = useReducedMotion();

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : delay, ease: EASE },
  });

  if (!project) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-32 md:px-10">
        <h1 className="font-title text-4xl">Projeto não encontrado</h1>
        <Link to="/?tab=tech" className="mt-8 inline-block border-b border-ink pb-1">
          Voltar aos projetos de tech
        </Link>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-5xl px-5 pb-24 pt-8 md:px-10 md:pt-14">
      <Link to="/?tab=tech" className="text-sm text-muted transition-colors hover:text-ink">
        ← Voltar
      </Link>

      <motion.div layoutId={`preview-${project.slug}`} className="mt-8 overflow-hidden bg-line/40">
        <img
          src={project.preview}
          alt={project.previewAlt ?? project.title}
          width={project.width}
          height={project.height}
          className="block h-auto w-full"
        />
      </motion.div>

      <motion.header {...fadeUp(0.15)} className="mt-10 md:mt-14">
        <h1 className="font-title text-[clamp(2.25rem,8vw,5rem)] leading-[1] tracking-tight">{project.title}</h1>
        <p className="mt-4 text-sm italic text-muted">
          {[project.year, ...(project.stack ?? [])].filter(Boolean).join(' · ')}
        </p>
      </motion.header>

      {project.description?.length > 0 && (
        <motion.div {...fadeUp(0.25)} className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed md:text-xl">
          {project.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </motion.div>
      )}

      {project.link && (
        <motion.div {...fadeUp(0.3)} className="mt-10">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border-b border-ink pb-1 transition-opacity hover:opacity-60"
          >
            Ver projeto <span aria-hidden="true">↗</span>
          </a>
        </motion.div>
      )}

      {project.gallery?.length > 0 && (
        <ul className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {project.gallery.map((image) => (
            <li key={image.src} className="overflow-hidden bg-line/40">
              <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className="block h-auto w-full" />
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
