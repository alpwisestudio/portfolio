'use client';

import { useState } from 'react';
import { Button, Kicker } from '@alpwisestudio/ui';
import { Scene } from '@/components/motion';
import { LaptopShot, PhoneShot } from '@/components/book/Shots';
import { cases } from '@/content/cases';
import '@/styles/book.css';

/** Home: i tre prodotti in un'unica scena. A sinistra l'elenco, a destra il portatile con il telefono davanti. */
export function ProductShowcase() {
  const [i, setI] = useState(0);
  const c = cases[i];
  return (
    <Scene as="section" className="lp-show-wrap" aria-labelledby="show-t">
      <div className="al-container lp-show">
        <div className="lp-show-head">
          <Kicker>Prodotti</Kicker>
          <h2 id="show-t">Tre gestionali, già pronti da usare.</h2>
        </div>
        <div className="lp-show-grid">
          <div className="lp-show-list" role="tablist" aria-label="Prodotti Alpwise">
            {cases.map((p, k) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                id={`show-tab-${p.id}`}
                aria-selected={k === i}
                aria-controls="show-panel"
                className={k === i ? 'lp-show-item is-on' : 'lp-show-item'}
                onClick={() => setI(k)}
              >
                <span className="lp-show-num">{String(k + 1).padStart(2, '0')}</span>
                <span className="lp-show-name">{p.product}</span>
                <span className="lp-show-sector">{p.sector}</span>
              </button>
            ))}
          </div>
          <div className="lp-show-stage" id="show-panel" role="tabpanel" aria-labelledby={`show-tab-${c.id}`}>
            <div className="lp-show-shots" key={c.id}>
              <LaptopShot shot={c.shot} className="lp-show-desk" />
              <PhoneShot shot={c.phone} className="lp-show-phone" />
            </div>
          </div>
        </div>
        <div className="lp-show-info" key={`i-${c.id}`}>
          <div>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
          <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <Button variant="outline" size="lg" href={c.href} arrow>{c.cta}</Button>
        </div>
      </div>
    </Scene>
  );
}
