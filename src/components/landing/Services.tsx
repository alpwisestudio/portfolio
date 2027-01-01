import type { CSSProperties } from 'react';
import { getImageProps } from 'next/image';
import { Kicker, Services as Rows } from '@alpwisestudio/ui';
import { Scene } from '@/components/motion';
import { photos, serviceHref, services } from '@/content/site';

/** La foto di ogni servizio, ridotta da next/image: la usa il CSS come fondo della riga al passaggio del mouse. */
const rowPhotos = Object.fromEntries(services.map((s, i) => {
  const { src, width, height } = photos[s.page.photo];
  return [`--row-photo-${i + 1}`, `url("${getImageProps({ src, width, height, alt: '' }).props.src}")`];
})) as CSSProperties;

/** Servizi: tre righe grandi, ognuna porta alla pagina del servizio. Al passaggio si apre la foto di quella pagina. */
export function Services() {
  return (
    <Scene as="section" id="servizi" className="al-section al-anchor lp-services" aria-labelledby="servizi-t">
      <div className="al-container">
        <h2 id="servizi-t" className="sr-only">Servizi</h2>
        <Kicker className="lp-kicker-sub">Servizi</Kicker>
        <div className="lp-rows" style={rowPhotos}>
          <Rows items={services.map((s) => ({ title: s.title, text: s.text, href: serviceHref(s) }))} />
        </div>
      </div>
    </Scene>
  );
}
