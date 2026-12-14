import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { techProjects } from '../data/tech.js';

// Cada projeto de tech é um botão com o GIF de prévia.
// Ao clicar, abre a página só daquele projeto (ver pages/ProjectPage.jsx).
// Projetos com comingSoon aparecem como "Em breve", sem link.
export default function TechList() {
  if (techProjects.length === 0) {
    return <p className="text-xl text-muted">Projetos de tech em breve.</p>;
  }

  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
      {techProjects.map((project) => (
        <li key={project.slug}>
          {project.comingSoon ? (
            <div className="block" aria-disabled="true">
              <div className="flex aspect-video items-center justify-center bg-line/40">
                <span className="text-sm uppercase tracking-[0.32em] text-muted">Em breve</span>
              </div>
              <h4 className="mt-4 font-title text-[clamp(1.5rem,4vw,2.25rem)] leading-tight text-muted">
                {project.title}
              </h4>
            </div>
          ) : (
            <Link to={`/projeto/${project.slug}`} className="group block">
              <div className="overflow-hidden bg-line/40">
                <motion.img
                  layoutId={`preview-${project.slug}`}
                  src={project.preview}
                  alt={project.previewAlt ?? project.title}
                  width={project.width}
                  height={project.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full transition-transform duration-[900ms] ease-soft group-hover:scale-[1.03]"
                />
              </div>
              <h4 className="mt-4 font-title text-[clamp(1.5rem,4vw,2.25rem)] leading-tight">{project.title}</h4>
              {project.subtitle && <p className="mt-1 font-title text-lg text-muted">{project.subtitle}</p>}
              {project.stack?.length > 0 && (
                <p className="mt-1 text-sm italic text-muted">{project.stack.join(' · ')}</p>
              )}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
