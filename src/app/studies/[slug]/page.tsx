import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Button } from '@alpwisestudio/ui';
import { JsonLd, pageLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/components/seo/meta';
import { Letters, Scene, ScrollRead, Stagger, Words } from '@/components/motion';
import { d } from '@/components/motion/delay';
import { SiteFooter } from '@/components/landing/SiteFooter';
import { SiteNav } from '@/components/landing/SiteNav';
import { StudyIdentity } from '@/components/studies/StudyIdentity';
import { StudyScreens } from '@/components/studies/StudyScreens';
import { studies, studyHref } from '@/content/studies';
import '@/styles/study.css';

// Una pagina per case study (/studies/sbuffo, /studies/afterframe), generate in build dai dati di studies.ts.
export const dynamicParams = false;
export const generateStaticParams = () => studies.map((s) => ({ slug: s.id }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = studies.find((x) => x.id === slug);
  return s ? pageMetadata({ path: studyHref(s), ...s.page.seo }) : {};
}

/** Riga che apre ogni sezione: stella nel colore del progetto, nome, nota al centro, e a destra una nota o un bottone. */
function Row({ label, note, children }: { label: string; note: string; children: ReactNode }) {
  return (
    <div className="sd-row" data-m="fade-up">
      <span><svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M7 0l1.6 5.4L14 7l-5.4 1.6L7 14 5.4 8.6 0 7l5.4-1.6z" /></svg>{label}</span>
      <span>{note}</span>
      <span>{children}</span>
    </div>
  );
}

export default async function StudyPage({ params }: Props) {
  const { slug } = await params;
  const i = studies.findIndex((x) => x.id === slug);
  if (i < 0) notFound();
  const s = studies[i], p = s.page, next = studies[(i + 1) % studies.length];
  return (
    <>
      <JsonLd data={pageLd({ path: studyHref(s), name: s.name, description: p.seo.description })} />
      <SiteNav />
      <main className="sd" data-study={s.id}>
        <Scene as="section" className="sd-hero" aria-label={s.name}>
          <div className="sd-photo"><Image src={p.photo.src} alt={p.photo.alt} fill priority quality={90} sizes="100vw" /></div>
          <div className="al-container sd-hero-in">
            <div className="sd-top">
              <p className="sd-up" data-m="fade-up" style={d(300)}>{p.kind}</p>
              <p data-m="fade-up" style={d(400)}>{p.intro}</p>
            </div>
            <div>
              <p className="sd-up sd-tags" data-m="fade-up" style={d(500)}><span>{p.tags.join(' — ')}</span><span aria-hidden="true">Scorri ↓</span></p>
              <h1><Letters text={s.name} /></h1>
            </div>
          </div>
        </Scene>

        <Scene as="section" className="sd-sec" aria-label="Il progetto">
          <div className="al-container">
            <Row label="Il progetto" note={`(${p.year})`}>(Progetto dimostrativo)</Row>
            <div className="sd-say">
              <div className="sd-detail" data-m="fade-up"><Image src={p.detail.src} alt={p.detail.alt} fill sizes="200px" /></div>
              <ScrollRead className="sd-big" text={s.text} />
            </div>
            <Stagger className="sd-points" delay={100}>
              {p.points.map((x) => <div key={x.title}><h2>{x.title}</h2><p>{x.text}</p></div>)}
            </Stagger>
          </div>
        </Scene>

        {p.identity && (
          <section className="sd-sec" aria-label="L’identità">
            <div className="al-container">
              <Scene><Row label="L’identità" note="(Marchio e confezione)">(Prodotto di fantasia)</Row></Scene>
              <StudyIdentity name={s.name} identity={p.identity} />
            </div>
          </section>
        )}

        <Scene as="section" className="sd-sec" aria-label="L’esperienza">
          <div className="al-container">
            <Row label="L’esperienza" note="(Come funziona)">({p.kind})</Row>
            <div className="sd-exp">
              <h2><Words>{p.experience.title}</Words></h2>
              <p data-m="fade-up" style={d(300)}>{p.experience.text}</p>
            </div>
            <dl className="sd-nums">
              {p.numbers.map((n, k) => <div key={n.label} data-m="fade-up" style={d(200 + k * 90)}><dt>{n.label}</dt><dd>{n.value}</dd></div>)}
            </dl>
          </div>
        </Scene>

        <section className="sd-sec" aria-label="Gli schermi">
          <div className="al-container">
            <Row label="Gli schermi" note="(Dal monitor al telefono)">
              <Button size="lg" href={s.href} target="_blank" rel="noopener">Apri il sito <span aria-hidden="true">↗</span></Button>
            </Row>
            <StudyScreens screens={p.screens} />
          </div>
        </section>

        <a className="sd-next" href={studyHref(next)} data-next={next.id}>
          <div className="al-container">
            <span className="sd-next-top"><span>Progetto successivo</span><span aria-hidden="true">↗</span></span>
            <strong>{next.name}</strong>
          </div>
        </a>
      </main>
      <SiteFooter />
    </>
  );
}
