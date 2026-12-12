import { brands } from '../data/projects.js';
import ProjectSection from './ProjectSection.jsx';

export default function Projects({ openId, onToggle }) {
  return (
    <section id="projetos" className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
      <h2 className="mb-10 font-title text-sm uppercase tracking-[0.32em] text-muted">Projetos</h2>
      <div className="border-t border-line">
        {brands.map((brand, index) => {
          const id = `brand-${index}`;
          return (
            <ProjectSection
              key={id}
              id={id}
              name={brand.name}
              items={brand.items}
              isOpen={openId === id}
              onToggle={() => onToggle(openId === id ? null : id)}
            />
          );
        })}
      </div>
    </section>
  );
}
