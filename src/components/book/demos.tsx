'use client';

import type { ReactNode } from 'react';
import { cx } from '@alpwisestudio/ui';
import { photos } from '@/content/site';
import { Demo, Typed, type Story } from './Demo';

// Testi, stati e pulsanti sono quelli dei prodotti veri (repo book, quota, sky_crm). Nomi, importi e date sono di esempio.

const Tag = ({ tone, children }: { tone: 'ok' | 'wait' | 'bad'; children: ReactNode }) => <span key={String(children)} className={`dm-tag is-${tone}`}>{children}</span>;
const Btn = ({ tap, on, kind = 'primary', children }: { tap?: string; on?: boolean; kind?: 'primary' | 'line'; children: ReactNode }) => <span data-tap={tap} className={cx('dm-btn', `is-${kind}`, on && 'is-on')}>{children}</span>;
/** Testata dei portali: foto, marchio e titolo. */
const Top = ({ brand, small, title, photo, children }: { brand: string; small: string; title: string; photo: string; children?: ReactNode }) => (
  <div className="dm-top" style={{ backgroundImage: `linear-gradient(rgba(6,8,11,.35),rgba(6,8,11,.6) 55%,var(--night)),url(${photo})` }}>
    <b className="dm-brand">Alpwise <small>{brand}</small></b><small>{small}</small><strong>{title}</strong>{children}
  </div>
);
/** Una pagina che entra al posto di quella prima. */
const Page = ({ k, light, children }: { k: string; light?: boolean; children: ReactNode }) => <div key={k} data-theme={light ? 'light' : 'dark'} className={cx('dm-page', light && 'is-light')}>{children}</div>;

/* ── Alpwise book: dal telefono del cliente alla sala ── */
const book: Story = {
  labels: ['Il cliente', 'Il ristorante'],
  beats: [
    { id: 'quattro', ms: 1500, side: 0, tap: 'quattro' },
    { id: 'avanti', ms: 1000, side: 0, tap: 'avanti' },
    { id: 'giorno', ms: 1500, side: 0, tap: 'avanti' },
    { id: 'ora', ms: 1400, side: 0, tap: 'ora' },
    { id: 'avanti2', ms: 1000, side: 0, tap: 'avanti' },
    { id: 'nome', ms: 600, side: 0 },
    { id: 'email', ms: 700, side: 0 },
    { id: 'telefono', ms: 1100, side: 0 },
    { id: 'avanti3', ms: 1500, side: 0, tap: 'avanti' },
    { id: 'invia', ms: 1700, side: 0, tap: 'invia' },
    { id: 'inviata', ms: 1500, side: 0 },
    { id: 'arriva', ms: 900, side: 1 },
    { id: 'conferma', ms: 2400, side: 1, tap: 'conferma' },
    { id: 'confermata', ms: 1600, side: 1 },
    { id: 'avviso', ms: 700, side: 0 },
    { id: 'fine', ms: 2600, side: 0 },
  ],
  chapters: [
    { from: 'quattro', title: 'Prenota dal telefono', text: 'Quante persone, che giorno, a che ora. Vede solo gli orari con un tavolo libero.' },
    { from: 'nome', title: 'Lascia i suoi dati', text: 'Nome, email e telefono, poi conferma. Nessuna app da scaricare.' },
    { from: 'inviata', title: 'Compare in sala', text: 'La prenotazione entra nel giorno giusto, con il tavolo già scelto. Tu confermi con un tocco.' },
    { from: 'confermata', title: 'Il cliente lo sa subito', text: 'Gli arriva l’email di conferma, con il link per annullare.' },
  ],
  screens: [
    (at) => {
      const n = at('avanti3') ? 5 : at('avanti2') ? 4 : at('giorno') ? 3 : at('avanti') ? 2 : 1;
      const sent = at('invia');
      return (
        <>
          <Page k={sent ? 'fatto' : `p${n}`} light>
            <div className="dm-cover" style={{ backgroundImage: `linear-gradient(rgba(6,8,11,.1),rgba(6,8,11,.75)),url(${photos.varese.src})` }}>Trattoria Esempio · Gallarate (VA)</div>
            <div className="dm-body">
              {!sent && <><div className="dm-progress">{[1, 2, 3, 4, 5].map((i) => <i key={i} className={cx(i <= n && 'is-on')} />)}</div><small>Passo {n} di 5</small></>}
              {!at('avanti') && <>
                <strong>Prenota da Trattoria Esempio</strong><small>Scegli quante persone siete.</small>
                <div className="dm-grid">{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => <span key={i} data-tap={i === 4 ? 'quattro' : undefined} className={cx('dm-cell', i === 4 && at('quattro') && 'is-on')}>{i}</span>)}</div>
                <Btn tap="avanti">Continua →</Btn>
              </>}
              {n === 2 && <>
                <strong>Che giorno?</strong><small>4 persone</small>
                <b className="dm-h">Data</b><div className="dm-field">12/12/2026</div>
                <small>Puoi prenotare fino a 60 giorni da oggi.</small>
                <Btn tap="avanti">Vedi gli orari →</Btn>
              </>}
              {n === 3 && <>
                <strong>A che ora?</strong><small>4 persone, sabato 12 dicembre</small>
                <b className="dm-h">Pranzo</b><div className="dm-grid is-4">{['12:00', '12:30', '13:00', '13:30'].map((t) => <span key={t} className="dm-cell">{t}</span>)}</div>
                <b className="dm-h">Cena</b><div className="dm-grid is-4">{['19:00', '19:30', '22:30'].map((t) => <span key={t} data-tap={t === '19:30' ? 'ora' : undefined} className={cx('dm-cell', t === '19:30' && at('ora') && 'is-on')}>{t}</span>)}</div>
                <Btn tap="avanti">Continua →</Btn>
              </>}
              {n === 4 && <>
                <strong>I tuoi dati</strong><small>4 persone, sabato 12 dicembre, 19:30</small>
                <b className="dm-h">Nome e cognome</b><div className="dm-field"><Typed on={at('nome')}>Marta Riva</Typed></div>
                <b className="dm-h">Email</b><div className="dm-field"><Typed on={at('email')}>marta.riva@esempio.test</Typed></div>
                <b className="dm-h">Telefono</b><div className="dm-field"><Typed on={at('telefono')}>+39 333 0001002</Typed></div>
                <Btn tap="avanti">Continua →</Btn>
              </>}
              {n === 5 && !sent && <>
                <strong>Controlla e conferma</strong><small>4 persone, sabato 12 dicembre, 19:30</small>
                <dl className="dm-dl">
                  <div><dt>Quando</dt><dd>sabato 12 dicembre, 19:30</dd></div>
                  <div><dt>Servizio</dt><dd>Cena</dd></div>
                  <div><dt>Persone</dt><dd>4 persone</dd></div>
                  <div><dt>Nome</dt><dd>Marta Riva</dd></div>
                  <div><dt>Contatti</dt><dd>marta.riva@esempio.test<br />+39 333 0001002</dd></div>
                </dl>
                <Btn tap="invia">Conferma prenotazione</Btn>
              </>}
              {sent && <>
                <small>Prenotazione</small>
                <strong>{at('confermata') ? 'La tua prenotazione' : 'Richiesta inviata'}</strong>
                <dl className="dm-dl">
                  <div><dt>Stato</dt><dd>{at('confermata') ? <Tag tone="ok">Confermata</Tag> : <Tag tone="wait">Da confermare</Tag>}</dd></div>
                  <div><dt>Quando</dt><dd>sabato 12 dicembre, 19:30</dd></div>
                  <div><dt>Persone</dt><dd>4 persone</dd></div>
                  <div><dt>Nome</dt><dd>Marta Riva</dd></div>
                </dl>
              </>}
            </div>
            <small className="dm-foot">Prenotazioni con <b>Alpwise</b> BOOK · Privacy</small>
          </Page>
          <div className={cx('dm-push', at('avviso') && 'is-in')}><b>Trattoria Esempio</b><span>Prenotazione confermata: sab 12 dic, 19:30</span></div>
        </>
      );
    },
    (at) => (
      <Page k="giorno">
        <Top brand="BOOK" small="Giorno · Trattoria Esempio" title="Sabato 12 dicembre" photo={photos.varese.src}>
          <div className="dm-stats"><span><b key={at('arriva') ? 'n' : 'v'} className="dm-tick">{at('arriva') ? 52 : 48}</b>persone</span><span><b key={at('arriva') && !at('conferma') ? 'n' : 'v'} className="dm-tick">{at('arriva') && !at('conferma') ? 1 : 0}</b>da confermare</span><span><b>10</b>tavoli</span></div>
        </Top>
        <div className="dm-body">
          <strong>Cena</strong>
          <div className={cx('dm-new', at('arriva') && 'is-in')}><div>
            <div className="dm-row is-lit"><b>19:30</b><span><em>Marta Riva</em>{at('conferma') ? <Tag tone="ok">Confermata</Tag> : <Tag tone="wait">Da confermare</Tag>}<small>4 persone · Tavolo T6 (Sala) · Online</small>{!at('conferma') && <Btn tap="conferma">Conferma</Btn>}</span></div>
          </div></div>
          <div className="dm-row"><b>19:30</b><span><em>Davide Colli</em><Tag tone="ok">Confermata</Tag><small>2 persone · Tavolo T1 (Sala) · Telefono</small></span></div>
          <div className="dm-row"><b>20:00</b><span><em>Elena Fumagalli</em><Tag tone="ok">Confermata</Tag><small>6 persone · Tavolo T9 (Dehors) · Online</small></span></div>
          <div className="dm-row"><b>20:30</b><span><em>Paolo Mauri</em><Tag tone="ok">Confermata</Tag><small>3 persone · Tavolo T3 (Sala) · Online</small></span></div>
        </div>
      </Page>
    ),
  ],
};

/* ── Alpwise quota: dal sollecito al pagamento ── */
const quota: Story = {
  labels: ['La segreteria', 'Il genitore'],
  beats: [
    { id: 'sollecita', ms: 1800, side: 0, tap: 'sollecita' },
    { id: 'manda', ms: 1300, side: 0, tap: 'email' },
    { id: 'partito', ms: 1700, side: 0 },
    { id: 'arriva', ms: 700, side: 1 },
    { id: 'apri', ms: 1800, side: 1, tap: 'apri' },
    { id: 'link', ms: 2200, side: 1, tap: 'link' },
    { id: 'paga', ms: 2000, side: 1, tap: 'paga' },
    { id: 'pagata', ms: 1500, side: 1 },
    { id: 'segnata', ms: 1200, side: 1 },
    { id: 'conti', ms: 1200, side: 0 },
    { id: 'fine', ms: 2600, side: 0 },
  ],
  chapters: [
    { from: 'sollecita', title: 'Un tocco e parte il sollecito', text: 'Dalla quota scaduta scegli email o WhatsApp. Il link per pagare è già dentro.' },
    { from: 'partito', title: 'Il genitore apre il link', text: 'Senza password: trova la quota di suo figlio, l’importo e la scadenza.' },
    { from: 'paga', title: 'Paga dal telefono', text: 'Con carta o SEPA, sulla pagina sicura di Stripe. I soldi vanno alla scuola.' },
    { from: 'segnata', title: 'La quota si segna da sola', text: 'In segreteria lo stato cambia e i conti si aggiornano. Nessun foglio da ricontrollare.' },
  ],
  screens: [
    (at) => (
      <Page k="chi">
        <Top brand="QUOTA" small="Scuola di Danza Demo" title="Chi deve cosa" photo={photos.sentiero.src}>
          <div className="dm-stats"><span><b key={at('segnata') ? 'n' : 'v'} className="dm-tick">{at('segnata') ? '5.100,00 €' : '5.045,00 €'}</b>incassati</span><span><b key={at('segnata') ? 'n2' : 'v2'} className="dm-tick">{at('segnata') ? 15 : 16}</b>quote scadute</span></div>
        </Top>
        <div className="dm-body">
          <div className={cx('dm-row is-wide', (at('segnata') || !at('manda')) && 'is-lit')}><span>
            <em>Vittoria Barbieri</em>{at('segnata') ? <Tag tone="ok">Pagata</Tag> : <Tag tone="bad">Scaduta</Tag>}
            <small>Danza moderna · settembre<b>55,00 €</b></small>
            {!at('sollecita') && <Btn tap="sollecita" kind="line">Sollecita</Btn>}
            {at('sollecita') && !at('manda') && <span className="dm-choice">Con <Btn tap="email">Email</Btn><Btn>WhatsApp</Btn></span>}
            {at('manda') && !at('segnata') && <small className="dm-ok">Sollecito in invio per email, con il link per pagare.</small>}
            {at('segnata') && <small className="dm-ok">Ricevuta n. 2026-0142</small>}
          </span></div>
          <div className="dm-row is-wide"><span><em>Ludovica Gatti</em><Tag tone="bad">Scaduta</Tag><small>Danza classica 1 · settembre<b>55,00 €</b></small></span></div>
          <div className="dm-row is-wide"><span><em>Sofia Bianchi</em><Tag tone="ok">Pagata</Tag><small>Danza classica 2 · ottobre<b>65,00 €</b></small></span></div>
          <div className="dm-row is-wide"><span><em>Matteo Bianchi</em><Tag tone="ok">Pagata</Tag><small>Hip hop ragazzi · ottobre<b>55,00 €</b></small></span></div>
        </div>
      </Page>
    ),
    (at) => {
      if (!at('apri')) return (
        <Page k="blocco">
          <div className="dm-lock" style={{ backgroundImage: `linear-gradient(rgba(6,8,11,.35),rgba(6,8,11,.7)),url(${photos.notte.src})` }}>
            <small>giovedì 10 dicembre</small><b>18:42</b>
            <div data-tap="apri" className={cx('dm-push is-static', at('arriva') && 'is-in')}><b>Scuola di Danza Demo</b><span>Quota scaduta: Vittoria, Danza moderna · settembre</span></div>
          </div>
        </Page>
      );
      if (!at('link')) return (
        <Page k="mail" light>
          <div className="dm-body is-mail">
            <small>Scuola di Danza Demo</small><strong>Quota scaduta</strong>
            <p>Ciao Valentina, la quota di Vittoria è scaduta il 10 settembre 2026 e risulta ancora da pagare.</p>
            <dl className="dm-dl"><div><dt>Quota</dt><dd>Danza moderna · settembre</dd></div><div><dt>Importo</dt><dd>55,00 €</dd></div><div><dt>Scadenza</dt><dd>10 settembre 2026</dd></div></dl>
            <Btn tap="link">Paga 55,00 €</Btn>
            <small>Se hai già pagato, non serve fare niente: la segreteria lo vedrà a breve.</small>
          </div>
        </Page>
      );
      return (
        <Page k="paga">
          <Top brand="QUOTA" small="Scuola di Danza Demo" title="La quota di Vittoria" photo={photos.sentiero.src} />
          <div className="dm-body">
            <div className="dm-panel">
              <div className="dm-line"><em>Danza moderna · settembre</em>{at('pagata') ? <Tag tone="ok">Pagata</Tag> : <Tag tone="bad">Scaduta</Tag>}</div>
              <dl className="dm-dl"><div><dt>Importo</dt><dd className="dm-big">55,00 €</dd></div><div><dt>Scadenza</dt><dd>10 settembre 2026</dd></div><div><dt>Causale</dt><dd>DEMO-0109-SET</dd></div></dl>
              {at('pagata')
                ? <p className="dm-done"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" /></svg>Questa quota è già pagata. Grazie.</p>
                : <><Btn tap="paga" on={at('paga')}>{at('paga') ? 'Ti porto su Stripe…' : 'Paga 55,00 € con carta o SEPA'}</Btn><small>Paghi sulla pagina sicura di Stripe, direttamente alla scuola.</small></>}
            </div>
          </div>
        </Page>
      );
    },
  ],
};

/* ── Alpwise sales: dalla proposta al contratto ── */
const sales: Story = {
  labels: ['L’agente', 'Il cliente'],
  beats: [
    { id: 'proponi', ms: 1800, side: 0, tap: 'proponi' },
    { id: 'fibra', ms: 1200, side: 0, tap: 'fibra' },
    { id: 'mobile', ms: 800, side: 0, tap: 'mobile' },
    { id: 'invia', ms: 1300, side: 0, tap: 'invia' },
    { id: 'inviata', ms: 1200, side: 0 },
    { id: 'pdf', ms: 700, side: 1 },
    { id: 'scrive', ms: 1700, side: 1 },
    { id: 'risponde', ms: 1500, side: 1 },
    { id: 'letto', ms: 1500, side: 1 },
    { id: 'crea', ms: 2000, side: 0, tap: 'crea' },
    { id: 'nome', ms: 800, side: 0 },
    { id: 'tel', ms: 400, side: 0 },
    { id: 'offerte', ms: 400, side: 0 },
    { id: 'fine', ms: 2600, side: 0 },
  ],
  chapters: [
    { from: 'proponi', title: 'Scegli le offerte', text: 'Dalla trattativa apri il catalogo e spunti quello che vuoi proporre.' },
    { from: 'invia', title: 'Il PDF è già pronto', text: 'Con nome, prezzi e condizioni. Lo invii tu, su WhatsApp.' },
    { from: 'scrive', title: 'Il cliente risponde lì', text: 'Nella chat che usa già, senza portali o password.' },
    { from: 'letto', title: 'La trattativa diventa contratto', text: 'Nome, telefono e offerte sono già compilati. Non riscrivi niente.' },
  ],
  screens: [
    (at) => {
      if (at('crea')) return (
        <Page k="contratto">
          <Top brand="SALES" small="Dalla trattativa" title="Nuovo contratto" photo={photos.vetro.src} />
          <div className="dm-body">
            <b className="dm-h">Nome e cognome</b><div className="dm-field"><Typed on={at('nome')}>Giulia Ferraris</Typed></div>
            <b className="dm-h">Telefono</b><div className="dm-field"><Typed on={at('tel')}>333 000 3101</Typed></div>
            <b className="dm-h">Offerte</b>
            <div className={cx('dm-new', at('offerte') && 'is-in')}><div>
              <div className="dm-row is-wide"><span><em>Fibra 1 Giga</em><small>WiFi<b>27,90 €/mese</b></small></span></div>
              <div className="dm-row is-wide"><span><em>Mobile 100 GB</em><small>Mobile<b>11,90 €/mese</b></small></span></div>
            </div></div>
            <div className="dm-line"><b className="dm-h">Stato</b><Tag tone="wait">In lavorazione</Tag></div>
          </div>
        </Page>
      );
      const list = at('proponi') && !at('inviata');
      return list ? (
        <Page k="offerte">
          <Top brand="SALES" small="Proposta per Giulia Ferraris" title="Offerte" photo={photos.vetro.src} />
          <div className="dm-body">
            {([['fibra', 'Fibra 1 Giga', 'WiFi', '27,90 €/mese'], ['mobile', 'Mobile 100 GB', 'Mobile', '11,90 €/mese'], ['', 'Luce casa', 'Luce e Gas', '14,50 €/mese']] as const).map(([k, t, c, p]) => (
              <div key={t} data-tap={k || undefined} className={cx('dm-row is-wide is-pick', k && at(k) && 'is-lit')}><i className={cx('dm-check', k && at(k) && 'is-on')} /><span><em>{t}</em><small>{c}<b>{p}</b></small></span></div>
            ))}
            <Btn tap="invia" on={at('invia')}>Crea PDF e invia su WhatsApp</Btn>
          </div>
        </Page>
      ) : (
        <Page k={at('inviata') ? 'tratt2' : 'tratt'}>
          <Top brand="SALES" small="Trattativa del 04.12.2026" title="Giulia Ferraris" photo={photos.vetro.src} />
          <div className="dm-body">
            <dl className="dm-dl"><div><dt>Telefono</dt><dd>333 000 3101</dd></div><div><dt>Ricontattare il</dt><dd>10.12.2026, dopo le 17</dd></div><div><dt>Stato</dt><dd>Aperta</dd></div></dl>
            <b className="dm-h">Proposte inviate</b>
            {at('inviata') ? <div className="dm-row is-wide is-lit"><span><em>Proposta del 10.12.2026</em><small>Fibra 1 Giga · Mobile 100 GB</small></span></div> : <small>Nessuna proposta inviata.</small>}
            <Btn tap="proponi" kind={at('inviata') ? 'line' : 'primary'}>Proponi offerte</Btn>
            <Btn tap="crea" kind={at('inviata') ? 'primary' : 'line'}>Crea contratto</Btn>
          </div>
        </Page>
      );
    },
    (at) => (
      <Page k="chat">
        <div className="lp-chat dm-chat">
          <div className="lp-chat-head"><b>Marco Ferrario</b><span>Chat di esempio</span></div>
          <div className="lp-chat-body">
            <p className="lp-msg is-us">Mandami pure le offerte, stasera le guardo.</p>
            {at('pdf') && <p className="lp-msg is-you is-file">proposta-giulia-ferraris.pdf</p>}
            {at('pdf') && <p className="lp-msg is-you">Ciao Giulia, come d’accordo ti mando la proposta con le 2 offerte di cui abbiamo parlato.</p>}
            {at('scrive') && !at('risponde') && <p className="lp-msg is-us lp-typing"><i /><i /><i /></p>}
            {at('risponde') && <p className="lp-msg is-us">Perfetto, le prendo tutte e due.</p>}
          </div>
        </div>
      </Page>
    ),
  ],
};

export const BookDemo = () => <Demo story={book} id="in-azione" label="In azione" title="Una prenotazione, dall’inizio alla fine." lead="Il cliente prenota dal suo telefono. Tu la vedi dal tuo, nello stesso momento." />;
export const QuotaDemo = () => <Demo story={quota} id="in-azione" label="In azione" title="Una quota scaduta, fino al pagamento." lead="La segreteria sollecita, il genitore paga, i conti si aggiornano." />;
export const SalesDemo = () => <Demo story={sales} id="in-azione" label="In azione" title="Una trattativa, fino al contratto." lead="L’agente manda la proposta, il cliente risponde, il contratto è già compilato." />;
