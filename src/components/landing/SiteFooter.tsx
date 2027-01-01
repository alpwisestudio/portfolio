import { Footer } from '@alpwisestudio/ui';
import { ExternalLinks } from '@/components/ExternalLinks';
import { RevealOnView, Scene } from '@/components/motion';
import { contact, features, products, serviceHref, services, socials } from '@/content/site';

/**
 * Footer del design system: frase e bottone, colonne di link, riga legale e wordmark bianco che sale lettera per lettera quando entra in vista.
 * `data-nosnippet`: è uguale in ogni pagina, e Google lo usava come testo dei risultati al posto della descrizione della pagina.
 */
export function SiteFooter() {
  const social = socials.flatMap((x) => (x.href ? [{ label: x.name, href: x.href }] : []));
  const legal = [`© ${new Date().getFullYear()} Alpwise Studio`, 'Gallarate (VA)', contact.vat && `P.IVA ${contact.vat}`].filter(Boolean).join(' · ');
  return (
    <Scene data-nosnippet="">
      <Footer
        tagline="Consulenza digitale per le PMI, ai piedi delle Prealpi."
        cta={{ href: '/contatti', label: 'Prenota una chiacchierata' }}
        columns={[
          { title: 'Studio', links: [{ label: 'Come lavoriamo', href: '/#metodo' }, { label: 'Chi siamo', href: '/#studio' }, { label: 'Case study', href: '/studies' }, { label: 'Domande', href: '/#domande' }, { label: 'Contatti', href: '/contatti' }] },
          { title: 'Servizi', links: services.map((s) => ({ label: s.name, href: serviceHref(s) })) },
          { title: 'Prodotti Alpwise', links: products.map((p) => ({ label: p.name.replace(/^Alpwise /, '').replace(/^./, (c) => c.toUpperCase()), href: p.href })) },
          ...(social.length ? [{ title: 'Social', links: social }] : []),
          ...(features.legal ? [{ title: 'Legale', links: [{ label: 'Privacy', href: '/privacy' }, { label: 'Cookie', href: '/cookie' }] }] : []),
        ]}
        legal={legal}
        note={<a href="#" className="lp-top">↑ Torna su</a>}
      />
      <RevealOnView selector=".al-footer-word" />
      <ExternalLinks selector=".al-footer" />
    </Scene>
  );
}
