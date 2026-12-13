import { useState } from 'react';
import { brands } from '../data/projects.js';
import ProjectSection from './ProjectSection.jsx';

// Lista de marcas do design. Apenas uma marca aberta por vez.
export default function DesignList() {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="border-t border-line">
      {brands.map((brand, index) => {
        const id = `brand-${index}`;
        return (
          <ProjectSection
            key={id}
            name={brand.name}
            items={brand.items}
            isOpen={openId === id}
            onToggle={() => setOpenId(openId === id ? null : id)}
          />
        );
      })}
    </div>
  );
}
