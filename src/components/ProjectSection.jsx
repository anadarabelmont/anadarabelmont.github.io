import { useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 0.61, 0.36, 1];

export default function ProjectSection({ name, items, isOpen, onToggle }) {
  const buttonRef = useRef(null);
  const reduce = useReducedMotion();

  const handleClick = () => {
    const opening = !isOpen;
    onToggle();
    // No celular a seção expandida pode ficar longe do topo da tela:
    // depois que a animação termina, leva o título para o topo.
    if (opening) {
      window.setTimeout(() => {
        buttonRef.current?.scrollIntoView({
          behavior: reduce ? 'auto' : 'smooth',
          block: 'start',
        });
      }, reduce ? 0 : 520);
    }
  };

  return (
    <article className="border-b border-line">
      <h3>
        <button
          ref={buttonRef}
          type="button"
          onClick={handleClick}
          aria-expanded={isOpen}
          style={{ scrollMarginTop: '5.5rem' }}
          className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left md:py-8"
        >
          <span className="font-title text-[clamp(1.75rem,6vw,3.25rem)] leading-tight transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:translate-x-2 md:group-hover:translate-x-3">
            {name}
          </span>
          <span
            aria-hidden="true"
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-xl leading-none transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
              isOpen ? 'rotate-45 border-ink' : ''
            }`}
          >
            +
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
            className="overflow-hidden"
          >
            <ul className="grid grid-cols-2 gap-x-3 gap-y-8 pb-10 md:grid-cols-3 md:gap-x-6 md:gap-y-12 md:pb-14">
              {items.map((item) => (
                <li key={item.file}>
                  <figure>
                    <div className="overflow-hidden bg-line/40">
                      <img
                        src={`/images/${item.file}`}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:scale-[1.04]"
                      />
                    </div>
                    <figcaption className="mt-2 text-sm italic text-muted">{item.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
