import { tx, type Tx } from '../../i18n/lang';
import type { Generator, Problem } from './types';
import { polyTex } from '../../core/format';
import { F, ftex, type Frac } from '../../core/frac';
import { Plot } from '../../core/Plot';
import type { Rng } from '../../core/random';
import { L } from '../shared';
import { fx, prod } from './util';

type Cand = { x: number; y: Frac };

function build(fTex: string, f: (x: number) => number, a: number, b: number, derivStep: Tx, cands: Cand[]): Problem {
  const v = (c: Cand) => c.y.n / c.y.d;
  const M = Math.max(...cands.map(v)), m = Math.min(...cands.map(v));
  const at = (t: number) => cands.filter((c) => Math.abs(v(c) - t) < 1e-9).map((c) => `x = ${c.x}`);
  const Mc = cands.find((c) => Math.abs(v(c) - M) < 1e-9)!, mc = cands.find((c) => Math.abs(v(c) - m) < 1e-9)!;
  const rows = cands.map((c) => `${c.x} & ${ftex(c.y)}`).join(' \\\\ ');
  const pad = (M - m) * 0.2 || 1;
  return {
    statement: tx(`Encuentra el máximo y el mínimo absolutos de $f(x) = ${fTex}$ en el intervalo $[${a}, ${b}]$.`, `Troba el màxim i el mínim absoluts de $f(x) = ${fTex}$ a l’interval $[${a}, ${b}]$.`),
    fields: [
      { kind: 'number', label: L.absMax, want: M, wantTex: ftex(Mc.y) },
      { kind: 'number', label: L.absMin, want: m, wantTex: ftex(mc.y) },
    ],
    steps: [
      tx(`$f$ es continua en $[${a}, ${b}]$ (cerrado y acotado): por Weierstrass tiene máximo y mínimo absolutos. Los candidatos son los extremos del intervalo y los puntos críticos interiores.`,
        `$f$ és contínua a $[${a}, ${b}]$ (tancat i fitat): per Weierstrass té màxim i mínim absoluts. Els candidats són els extrems de l’interval i els punts crítics interiors.`),
      derivStep,
      tx(`$$\\begin{array}{c|c} x & f(x) \\\\ \\hline ${rows} \\end{array}$$`, `$$\\begin{array}{c|c} x & f(x) \\\\ \\hline ${rows} \\end{array}$$`),
      tx(`**Máximo absoluto:** $${ftex(Mc.y)}$ (en $${at(M).join(',\\ ')}$). **Mínimo absoluto:** $${ftex(mc.y)}$ (en $${at(m).join(',\\ ')}$).`,
        `**Màxim absolut:** $${ftex(Mc.y)}$ (a $${at(M).join(',\\ ')}$). **Mínim absolut:** $${ftex(mc.y)}$ (a $${at(m).join(',\\ ')}$).`),
      <Plot xr={[a - 1, b + 1]} yr={[m - pad, M + pad]} fns={[{ f, label: 'y = f(x)' }]} shadeX={[{ a, b }]}
        points={cands.map((c) => ({ x: c.x, y: v(c), color: Math.abs(v(c) - M) < 1e-9 ? 'var(--c3)' : Math.abs(v(c) - m) < 1e-9 ? 'var(--c2)' : 'var(--muted)' }))} />,
    ],
  };
}

const interior = (xs: number[], a: number, b: number) => xs.filter((x) => x > a && x < b);
const crTx = (xs: number[], inside: number[]) => tx(
  `Puntos críticos: $${xs.map((x) => `x = ${x}`).join(',\\ ')}$. ${inside.length ? `Dentro de $(a, b)$: $${inside.join(',\\ ')}$.` : 'Ninguno es interior al intervalo.'}`,
  `Punts crítics: $${xs.map((x) => `x = ${x}`).join(',\\ ')}$. ${inside.length ? `Dins de $(a, b)$: $${inside.join(',\\ ')}$.` : 'Cap no és interior a l’interval.'}`,
);

function quad(rng: Rng): Problem {
  const h = rng.int(-3, 3), s = rng.sign(), k = rng.int(-5, 5);
  const a = rng.int(-5, 2), b = a + rng.int(2, 5);
  const cs = [s, -2 * s * h, s * h * h + k];
  const f = (x: number) => s * (x - h) ** 2 + k;
  const ins = interior([h], a, b);
  const cands = [a, ...ins, b].map((x) => ({ x, y: F(f(x)) }));
  return build(polyTex(cs), f, a, b, cat(tx(`$f'(x) = ${polyTex([2 * s, -2 * s * h])}$. `, `$f'(x) = ${polyTex([2 * s, -2 * s * h])}$. `), crTx([h], ins)), cands);
}

function cubic(rng: Rng): Problem {
  const p = rng.int(-3, 1), q = p + rng.int(1, 3), s = rng.sign(), c = rng.int(-5, 5);
  const cs = [2 * s, -3 * s * (p + q), 6 * s * p * q, c];
  const f = (x: number) => cs.reduce((t, k) => t * x + k, 0);
  const a = rng.int(p - 3, p), b = rng.int(Math.max(a + 2, q - 1), q + 3);
  const ins = interior([p, q], a, b);
  const cands = [a, ...ins, b].map((x) => ({ x, y: F(f(x)) }));
  return build(polyTex(cs), f, a, b, cat(tx(`$f'(x) = ${polyTex([6 * s, -6 * s * (p + q), 6 * s * p * q])} = ${s > 0 ? '' : '-'}6${prod(p, q)}$. `, `$f'(x) = ${polyTex([6 * s, -6 * s * (p + q), 6 * s * p * q])} = ${s > 0 ? '' : '-'}6${prod(p, q)}$. `), crTx([p, q], ins)), cands);
}

function rat(rng: Rng): Problem {
  const k = rng.int(2, 4), a = rng.int(1, k), b = rng.int(k + 1, 2 * k + 2);
  const f = (x: number) => x + (k * k) / x;
  const ins = interior([k], a, b);
  const cands = [a, ...ins, b].map((x) => ({ x, y: F(x * x + k * k, x) }));
  return build(`x + \\dfrac{${k * k}}{x}`, f, a, b, tx(
    `$f'(x) = 1 - \\frac{${k * k}}{x^2} = \\frac{(x - ${k})(x + ${k})}{x^2}$. Puntos críticos $x = \\pm ${k}$; ${ins.length ? `solo $x = ${k}$ es interior.` : `ninguno es interior.`}`,
    `$f'(x) = 1 - \\frac{${k * k}}{x^2} = \\frac{(x - ${k})(x + ${k})}{x^2}$. Punts crítics $x = \\pm ${k}$; ${ins.length ? `només $x = ${k}$ és interior.` : `cap no és interior.`}`,
  ), cands);
}

const cat = (a: Tx, b: Tx): Tx => ({ es: a.es + b.es, ca: a.ca + b.ca });

export const absextGen: Generator = {
  id: 'absext', block: 4, ex: [10],
  title: tx('Extremos absolutos en un intervalo', 'Extrems absoluts en un interval'),
  desc: tx('Weierstrass: comparar $f$ en los puntos críticos interiores y en los extremos. Parábolas (1), cúbicas (2), $x + k^2/x$ (3).', 'Weierstrass: comparar $f$ als punts crítics interiors i als extrems. Paràboles (1), cúbiques (2), $x + k^2/x$ (3).'),
  gen: (rng, level) => (level === 1 ? quad(rng) : level === 2 ? cubic(rng) : rat(rng)),
};
