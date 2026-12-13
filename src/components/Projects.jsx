import { useSearchParams } from 'react-router-dom';
import DesignList from './DesignList.jsx';
import TechList from './TechList.jsx';

// Duas áreas: Design (marcas que expandem) e Tech (botões com GIF de prévia).
// A aba fica na URL (?tab=tech), então o botão "voltar" do navegador a preserva.
const TABS = [
  { id: 'design', label: 'Design' },
  { id: 'tech', label: 'Tech' }, // TODO: trocar pelo nome definitivo da área
];

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'tech' ? 'tech' : 'design';

  const selectTab = (id) => {
    setParams(id === 'design' ? {} : { tab: id }, { replace: true });
  };

  return (
    <section id="projetos" className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
      <div role="tablist" aria-label="Áreas de projetos" className="mb-10 flex gap-8">
        {TABS.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectTab(item.id)}
              className={`font-title text-sm uppercase tracking-[0.32em] transition-colors duration-300 ${
                active ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              <span className={`inline-block pb-2 ${active ? 'border-b border-ink' : 'border-b border-transparent'}`}>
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
