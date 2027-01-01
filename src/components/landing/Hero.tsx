import type { CSSProperties } from 'react';
import { Button } from '@alpwisestudio/ui';
import { Scene, Words } from '@/components/motion';
import { d } from '@/components/motion/delay';
import { HeroVideo } from './HeroVideo';

/** Apertura: il titolo sta nel cielo dell'alba e le cime del Rosa gli passano davanti; scorrendo ci tramonta dietro. */
export function Hero() {
  return (
    <Scene as="section" className="al-photo lp-hero lp-home-hero" aria-label="Introduzione">
      <HeroVideo />
      <div className="lp-home-hero-title">
        <h1 style={{ '--delay': '350ms', '--hl-delay': '1450ms' } as CSSProperties}>
          <Words>Ti serve {<s key="s" className="lp-strike">più tecnologia</s>}{<br key="b" />}la tecnologia {<span key="hl" className="al-hl-x lp-hl">giusta</span>}.</Words>
        </h1>
      </div>
      <div className="lp-home-hero-body">
        <div className="lp-home-hero-side" data-m="fade-up" style={d(1600)}>
          <p className="lp-hero-lead">Siti web e gestionali su misura per le PMI, da Gallarate. Prima ascoltiamo come lavori, poi ti diciamo cosa serve davvero.</p>
          <div className="lp-hero-actions">
            <Button size="lg" href="/contatti">Prenota 30 minuti</Button>
            <Button size="lg" variant="glass" href="#metodo">Come lavoriamo</Button>
          </div>
        </div>
      </div>
    </Scene>
  );
}
