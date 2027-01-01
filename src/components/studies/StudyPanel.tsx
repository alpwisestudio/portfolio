'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@alpwisestudio/ui';
import { studyHref, type Study } from '@/content/studies';

/** Un case study alto quanto lo schermo: una schermata grande e i provini delle altre. Un clic su un provino la cambia. */
export function StudyPanel({ study, priority }: { study: Study; priority?: boolean }) {
  const [on, setOn] = useState(0);
  return (
    <section id={study.id} className="st-panel" aria-labelledby={`${study.id}-t`}>
      <div className="al-container st-panel-in">
        <div className="st-head">
          <h2 id={`${study.id}-t`}>{study.name}</h2>
          <div>
            <p>{study.text}</p>
            <div className="st-actions">
              <Button size="lg" href={studyHref(study)}>Scopri {study.name}</Button>
              <Button size="lg" variant="glass" href={study.href} target="_blank" rel="noopener">Apri il sito <span aria-hidden="true">↗</span></Button>
            </div>
          </div>
        </div>
        <div className="st-strip">
          <div className="st-stage">
            {study.scenes.map((s, i) => (
              <Image key={s.src} src={s.src} alt={s.alt} aria-hidden={i !== on} className={i === on ? 'is-on' : undefined} fill quality={90} priority={priority && i === 0} sizes="(max-width: 860px) 100vw, 1060px" />
            ))}
          </div>
          <div className="st-rail" role="group" aria-label={`Schermate di ${study.name}`}>
            {study.scenes.map((s, i) => (
              <button key={s.src} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
                <Image src={s.src} alt="" fill sizes="384px" />
                <span>{s.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <i className="st-shade" aria-hidden="true" />
    </section>
  );
}
