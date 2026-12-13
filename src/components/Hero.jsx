import { motion, useReducedMotion } from 'framer-motion';
import ScrollLink from './ScrollLink.jsx';

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.8, delay: reduce ? 0 : delay, ease: [0.22, 0.61, 0.36, 1] },
  });

  return (
    <section id="inicio" className="mx-auto flex min-h-[78svh] max-w-6xl flex-col justify-center px-5 pb-16 pt-20 md:px-10">
      <motion.p {...fade(0)} className="mb-5 text-xs uppercase tracking-[0.32em] text-muted">
        Portfolio
      </motion.p>
      <motion.h1
        {...fade(0.1)}
        className="font-title text-[clamp(2.6rem,11vw,7.5rem)] leading-[0.95] tracking-tight"
      >
        Anadara Belmont Zanin
      </motion.h1>
      <motion.div {...fade(0.25)} className="mt-10">
        <ScrollLink
          to="projetos"
          className="inline-flex items-center gap-3 border-b border-ink pb-1 text-base transition-opacity hover:opacity-60"
        >
          Ver projetos
          <span aria-hidden="true">↓</span>
        </ScrollLink>
      </motion.div>
    </section>
  );
}
