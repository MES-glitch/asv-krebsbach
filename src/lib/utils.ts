/** Pfad innerhalb der Seite inkl. Basis-Pfad (für GitHub Pages im Unterordner). */
export function url(pfad = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(pfad)) return pfad;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (pfad.startsWith('/') ? pfad : '/' + pfad);
}

// Datumsangaben aus dem CMS sind reine Kalendertage (ohne Uhrzeit) → in UTC formatieren.
const opts = { timeZone: 'UTC' } as const;

export const datumLang = (d: Date) =>
  d.toLocaleDateString('de-DE', { ...opts, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export const datumKurz = (d: Date) =>
  d.toLocaleDateString('de-DE', { ...opts, day: '2-digit', month: '2-digit', year: 'numeric' });

export const tag = (d: Date) => d.toLocaleDateString('de-DE', { ...opts, day: '2-digit' });
export const monat = (d: Date) => d.toLocaleDateString('de-DE', { ...opts, month: 'short' }).replace('.', '');

export const monatLang = (d: Date) => d.toLocaleDateString('de-DE', { ...opts, month: 'long' });
export const monatJahr = (d: Date) => d.toLocaleDateString('de-DE', { ...opts, month: 'long', year: 'numeric' });

/** Letzter Tag, an dem ein Termin noch „kommend“ ist (bei „nur Monat“: Monatsende). */
export function terminEnde(t: { datum: Date; bis?: Date; nurMonat?: boolean }): Date {
  if (t.nurMonat) return new Date(Date.UTC(t.datum.getUTCFullYear(), t.datum.getUTCMonth() + 1, 0));
  return t.bis ?? t.datum;
}

/** Datumszeile eines Termins, z. B. „22.03.2027 – 25.03.2027“ oder „Juli 2027 · genauer Tag folgt“. */
export function terminDatumText(t: { datum: Date; bis?: Date; nurMonat?: boolean }): string {
  if (t.nurMonat) return `${monatJahr(t.datum)} · genauer Tag folgt`;
  return datumKurz(t.datum) + (t.bis ? ` – ${datumKurz(t.bis)}` : '');
}

/** Heute 00:00 UTC – Termine ab heute gelten als „kommend“. */
export function heute(): Date {
  const n = new Date();
  return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
}
