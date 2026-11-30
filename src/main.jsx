import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const flowers = [
  { id: 'back-left', className: 'flower--back-left', size: 'small', delay: '-2.2s', label: 'Girasol del fondo izquierdo' },
  { id: 'back-right', className: 'flower--back-right', size: 'small', delay: '-1.1s', label: 'Girasol del fondo derecho' },
  { id: 'front-left', className: 'flower--front-left', size: 'medium', delay: '-3s', label: 'Girasol delantero izquierdo' },
  { id: 'front-right', className: 'flower--front-right', size: 'medium', delay: '-.5s', label: 'Girasol delantero derecho' },
  { id: 'hero', className: 'flower--hero', size: 'large', delay: '-1.7s', label: 'Girasol central' },
];

function Sunflower({ className, size, delay, label }) {
  return (
    <div className={`flower ${className} flower--${size}`} style={{ '--sway-delay': delay }} role="img" aria-label={label}>
      <div className="flower__head">
        <div className="flower__petals" aria-hidden="true">
          {Array.from({ length: 20 }, (_, index) => <i key={index} style={{ '--petal': index }} />)}
        </div>
        <div className="flower__disk"><span className="flower__seeds" /></div>
      </div>
      <div className="flower__stem" aria-hidden="true">
        <i className="leaf leaf--left" /><i className="leaf leaf--right" />
      </div>
    </div>
  );
}

function App() {
  return (
    <main className="scene">
      <div className="sun" aria-hidden="true" />
      <div className="cloud cloud--one" aria-hidden="true" /><div className="cloud cloud--two" aria-hidden="true" />
      <header className="intro">
        <h1><em>Para ti.</em><span className="heart" aria-hidden="true" /></h1>
      </header>
      <section className="garden" aria-label="Jardín de girasoles animados">
        <div className="horizon" aria-hidden="true" />
        {flowers.map(flower => <Sunflower key={flower.id} {...flower} />)}
        <div className="grass" aria-hidden="true" />
      </section>
      <div className="grain" aria-hidden="true" />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
