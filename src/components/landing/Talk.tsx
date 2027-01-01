'use client';

import { cx, Kicker } from '@alpwisestudio/ui';
import { Scene, Words } from '@/components/motion';
import { useSteps } from '@/components/motion/hooks';
import { talk } from '@/content/talk';
import { steps } from '@/content/site';
import { Phone } from './Devices';

// Due passi per messaggio di chi risponde: prima i puntini, poi il testo. Il tempo cresce con la lunghezza.
const TIMES = talk.map((m, i) => (i === 0 ? 500 : 900 + m.text.length * 16));

/** Come lavoriamo: una conversazione che si scrive da sola nell'iPhone, e a fianco il passo a cui siamo arrivati. */
export function Talk() {
  const { ref, step, replay, done } = useSteps<HTMLDivElement>(TIMES, 0.3);
  const stage = done ? 3 : talk[Math.min(step, talk.length - 1)].stage;
  const next = talk[step];
  return (
    <Scene as="section" id="metodo" className="al-section al-anchor lp-talk" aria-labelledby="metodo-t">
      <div className="al-container lp-talk-grid">
        <div className="lp-talk-text">
          <Kicker className="lp-kicker-sub">Come lavoriamo</Kicker>
          <h2 id="metodo-t"><Words>Un metodo da consulenti, non da fornitori.</Words></h2>
          <ol className="lp-talk-steps">
            {steps.map((s, i) => (
              <li key={s.title} className={cx(i <= stage && 'is-on', i < stage && 'is-done')}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div ref={ref} className="lp-talk-phone">
          <Phone>
            <div className="lp-chat" aria-hidden="true">
              <div className="lp-chat-head"><b>Alpwise Studio</b><span>Conversazione di esempio</span></div>
              <div className="lp-chat-body">
                {talk.slice(0, step).map((m) => (
                  <p key={m.text} className={cx('lp-msg', m.from === 'noi' ? 'is-us' : 'is-you', m.file && 'is-file')}>{m.text}</p>
                ))}
                {next && <p key={`t${step}`} className={cx('lp-msg lp-typing', next.from === 'noi' ? 'is-us' : 'is-you')}><i /><i /><i /></p>}
              </div>
            </div>
          </Phone>
          <ol className="sr-only" aria-label="Conversazione di esempio">
            {talk.map((m) => <li key={m.text}>{m.from === 'noi' ? 'Alpwise' : 'Cliente'}: {m.text}</li>)}
          </ol>
          <button type="button" className={cx('lp-replay', done && 'is-on')} onClick={replay} disabled={!done}>Rivedi la conversazione</button>
        </div>
      </div>
    </Scene>
  );
}
