import { iv, type Interval } from '../../core/parse/intervals';
import { F, ftex, type Frac } from '../../core/frac';

/** LaTeX de un valor de límite */
export const limValTex = (v: number | null, t?: string) =>
  v === null ? '\\nexists' : v === Infinity ? '+\\infty' : v === -Infinity ? '-\\infty' : t ?? String(v);

/** (x - a) con a entero */
export const xm = (a: number, v = 'x') => (a === 0 ? v : a > 0 ? `${v} - ${a}` : `${v} + ${-a}`);

/** a·x + b con coeficientes Frac */
export const linTex = (a: Frac, b: Frac, v = 'x') => {
  const aT = a.n === 0 ? '' : a.n === a.d ? v : a.n === -a.d ? `-${v}` : `${ftex(a)}${v}`;
  if (b.n === 0) return aT || '0';
  if (!aT) return ftex(b);
  return `${aT} ${b.n > 0 ? '+' : '-'} ${ftex(F(Math.abs(b.n), b.d))}`;
};

export const sgnTex = (s: number) => (s > 0 ? '0^+' : '0^-');


/** (x - p) entre paréntesis, o x si p = 0 */
export const fx = (p: number, v = 'x') => (p === 0 ? v : `(${xm(p, v)})`);

/** Intervalos (abiertos) donde g > 0 y donde g < 0, cortando en los puntos dados */
export function signSets(breaks: number[], g: (x: number) => number): { pos: Interval[]; neg: Interval[] } {
  const bs = [...new Set(breaks)].sort((a, b) => a - b);
  const edges = [-Infinity, ...bs, Infinity];
  const pos: Interval[] = [], neg: Interval[] = [];
  for (let i = 0; i + 1 < edges.length; i++) {
    const lo = edges[i], hi = edges[i + 1];
    const mid = lo === -Infinity ? hi - 1 : hi === Infinity ? lo + 1 : (lo + hi) / 2;
    (g(mid) > 0 ? pos : neg).push(iv(lo, hi, false, false));
  }
  return { pos, neg };
}

/** v·e^{k} en LaTeX con v, k enteros */
export function expTex(v: number, k: number): string {
  if (v === 0) return '0';
  if (k === 0) return String(v);
  const c = v === 1 ? '' : v === -1 ? '-' : String(v);
  return `${c}e^{${k}}`;
}

/** (x - p)(x - q) con la x suelta delante */
export const prod = (p: number, q: number) => (q === 0 ? `x${fx(p)}` : p === 0 ? `x${fx(q)}` : `${fx(p)}${fx(q)}`);
