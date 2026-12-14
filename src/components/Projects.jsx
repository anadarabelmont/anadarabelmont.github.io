import { useSearchParams } from 'react-router-dom';
import DesignList from './DesignList.jsx';
import TechList from './TechList.jsx';

// Duas áreas: Design (marcas que expandem) e Tech (botões com GIF de prévia).
// A aba fica na URL (?tab=design quando é Design; Tech é o padrão), então o botão "voltar" a preserva.
const TABS = [
  { id: 'tech', label: 'Tech' }, // TODO: trocar pelo nome definitivo da área
  { id: 'design', label: 'Design' },
];

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'design' ? 'design' : 'tech';

  const selectTab = (id) => {
    setParams(id === 'tech' ? {} : { tab: id }, { replace: true });
  };

  return (
    <section id="projetos" className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
      <div role="tablist" aria-label="Áreas de projetos" className="mb-10 flex gap-10 border-b border-line md:gap-14">
        {TABS.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectTab(item.id)}
              className={`font-title text-2xl uppercase tracking-[0.18em] transition-colors duration-300 md:text-4xl ${
                active ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              <span className={`inline-block pb-2 ${active ? 'border-b-2 border-ink' : 'border-b-2 border-transparent'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {tab === 'design' ? <DesignList /> : <TechList />}
    </section>
  );
}
