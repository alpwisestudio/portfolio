/** Passaggio sfumato tra una sezione nera e una Ora blu. */
export function Fade({ to }: { to: 'blue' | 'night' }) {
  return <div className={`lp-fade lp-fade-${to}`} aria-hidden="true" />;
}
