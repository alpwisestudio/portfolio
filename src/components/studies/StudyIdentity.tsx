import Image from 'next/image';
import { cx } from '@alpwisestudio/ui';
import { Scene, Words } from '@/components/motion';
import { d } from '@/components/motion/delay';
import type { Study } from '@/content/studies';

type Identity = NonNullable<Study['page']['identity']>;

/** Il marchio del progetto: confezione, segno, logo con lo spazio da rispettare, colori, caratteri e un annuncio. */
export function StudyIdentity({ name, identity: k }: { name: string; identity: Identity }) {
  // Loghi e scritte sono SVG: <img> semplice, next/image non li ottimizza
  /* eslint-disable @next/next/no-img-element */
  return (
    <>
      <Scene className="sd-exp">
        <h2><Words>{k.title}</Words></h2>
        <p data-m="fade-up" style={d(300)}>{k.text}</p>
      </Scene>
      <div className="sd-id">
        <div className="sd-id-pack"><Image className="sd-id-photo" src={k.pack.src} alt={k.pack.alt} fill quality={90} sizes="(max-width: 767px) 100vw, 66vw" /></div>
        <div className="sd-id-sign"><img src={k.sign} alt={`Il segno di ${name}`} loading="lazy" /></div>
        <div className="sd-id-logo"><img src={k.logo} alt={`Il logo ${name}, con lo spazio libero da lasciare attorno`} loading="lazy" /></div>
        <ul className="sd-id-colors" aria-label="Colori">
          {k.colors.map((c) => <li key={c.hex} className={cx(c.dark && 'is-dark')} style={{ background: c.hex }}><span>{c.name}</span><span>{c.hex}</span></li>)}
        </ul>
        <div className="sd-id-type">
          {k.fonts.map((f) => <div key={f.name}><p><span>{f.name}</span><span>{f.use}</span></p><img src={f.sample} alt={f.alt} loading="lazy" /></div>)}
        </div>
        <div className="sd-id-ad">
          <Image className="sd-id-photo" src={k.ad.src} alt={k.ad.alt} fill quality={90} sizes="(max-width: 767px) 100vw, 58vw" />
          <img className="sd-id-claim" src={k.ad.text} alt={k.ad.textAlt} loading="lazy" />
        </div>
      </div>
    </>
  );
}
