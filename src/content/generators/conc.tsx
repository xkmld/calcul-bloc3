import { tx, type Tx } from '../../i18n/lang';
import type { Generator, Problem } from './types';
import { polyTex } from '../../core/format';
import { setTex } from '../../core/parse/intervals';
import { SignTable, type SignRow } from '../../core/SignTable';
import { Plot } from '../../core/Plot';
import type { Rng } from '../../core/random';
import { L, autoY, convexNote } from '../shared';
import { expTex, fx, prod, signSets, xm } from './util';

type Pt = { x: number; y: number; yTex: string };

function build(o: {
  fTex: string; f: (x: number) => number; d2: (x: number) => number;
  steps: Tx[]; crits: { v: number; tex: string }[]; rows: SignRow[]; infl: Pt[]; hole?: number; xr: [number, number];
}): Problem {
  const { pos, neg } = signSets(o.crits.map((c) => c.v), o.d2);
  const pts = o.infl.map((p) => `(${p.x},\\ ${p.yTex})`).join(',\\ ');
  const dom: [number, number][] = o.hole === undefined ? [o.xr] : [[o.xr[0], o.hole - 0.3], [o.hole + 0.3, o.xr[1]]];
  return {
    statement: tx(`Estudia la convexidad ($\\cup$), la concavidad ($\\cap$) y los puntos de inflexión de $f(x) = ${o.fTex}$.`, `Estudia la convexitat ($\\cup$), la concavitat ($\\cap$) i els punts d’inflexió de $f(x) = ${o.fTex}$.`),
    fields: [
      { kind: 'interval', label: L.convex, want: pos },
      { kind: 'interval', label: L.concave, want: neg },
      { kind: 'list', label: L.infl, want: o.infl.map((p) => p.x), wantTex: o.infl.length ? o.infl.map((p) => String(p.x)).join(',\\ ') : '\\varnothing' },
    ],
    steps: [
      convexNote,
      ...o.steps,
      <SignTable crits={o.crits} rows={o.rows} result={{ tex: "f''(x)", f: o.d2 }} />,
      tx(`**Convexa** $\\cup$ en $${setTex(pos)}$; **cóncava** $\\cap$ en $${setTex(neg)}$.\n\n${o.infl.length ? `**Puntos de inflexión:** $${pts}$.` : '**No hay puntos de inflexión.**'}`,
        `**Convexa** $\\cup$ a $${setTex(pos)}$; **còncava** $\\cap$ a $${setTex(neg)}$.\n\n${o.infl.length ? `**Punts d’inflexió:** $${pts}$.` : '**No hi ha punts d’inflexió.**'}`),
      <Plot xr={o.xr} yr={autoY([o.f], dom)} fns={[{ f: o.f, label: 'y = f(x)' }]} vlines={o.hole === undefined ? [] : [{ x: o.hole }]}
        points={o.infl.map((p) => ({ x: p.x, y: p.y, color: 'var(--c4)', label: 'PI' }))} />,
    ],
    check: { f: o.f, d2: o.d2, dom },
  };
}

const poly = (cs: number[]) => (x: number) => cs.reduce((t, k) => t * x + k, 0);

/** Nivel 1: cúbica, f'' = ±6(x - p) */
function cubic(rng: Rng): Problem {
  const p = rng.int(-3, 3), s = rng.sign(), c1 = rng.int(-5, 5), c0 = rng.int(-5, 5);
  const cs = [s, -3 * s * p, c1, c0], f = poly(cs);
  const d1 = [3 * s, -6 * s * p, c1];
  return build({
    fTex: polyTex(cs), f, d2: (x) => 6 * s * (x - p), xr: [p - 3, p + 3],
    steps: [
      tx(`$$f'(x) = ${polyTex(d1)}, \\qquad f''(x) = ${polyTex([6 * s, -6 * s * p])} = ${s > 0 ? '' : '-'}6${fx(p)}$$ $f''(x) = 0 \\iff x = ${p}$.`,
        `$$f'(x) = ${polyTex(d1)}, \\qquad f''(x) = ${polyTex([6 * s, -6 * s * p])} = ${s > 0 ? '' : '-'}6${fx(p)}$$ $f''(x) = 0 \\iff x = ${p}$.`),
    ],
    crits: [{ v: p, tex: String(p) }],
    rows: [{ tex: `${s > 0 ? '' : '-'}6`, f: () => 6 * s }, { tex: xm(p), f: (x) => x - p }],
    infl: [{ x: p, y: f(p), yTex: String(f(p)) }],
  });
}

/** Nivel 2: cuártica, f'' = ±12(x - p)(x - q) */
function quartic(rng: Rng): Problem {
  const p = rng.int(-3, 1), q = p + rng.int(1, 3), s = rng.sign(), c1 = rng.int(-4, 4), c0 = rng.int(-4, 4);
  const cs = [s, -2 * s * (p + q), 6 * s * p * q, c1, c0], f = poly(cs);
  const d1 = [4 * s, -6 * s * (p + q), 12 * s * p * q, c1];
  return build({
    fTex: polyTex(cs), f, d2: (x) => 12 * s * (x - p) * (x - q), xr: [p - 2.5, q + 2.5],
    steps: [
      tx(`$$f'(x) = ${polyTex(d1)}, \\qquad f''(x) = ${polyTex([12 * s, -12 * s * (p + q), 12 * s * p * q])} = ${s > 0 ? '' : '-'}12${prod(p, q)}$$ $f''(x) = 0 \\iff x = ${p}$ o $x = ${q}$.`,
        `$$f'(x) = ${polyTex(d1)}, \\qquad f''(x) = ${polyTex([12 * s, -12 * s * (p + q), 12 * s * p * q])} = ${s > 0 ? '' : '-'}12${prod(p, q)}$$ $f''(x) = 0 \\iff x = ${p}$ o $x = ${q}$.`),
    ],
    crits: [{ v: p, tex: String(p) }, { v: q, tex: String(q) }],
    rows: [{ tex: `${s > 0 ? '' : '-'}12`, f: () => 12 * s }, { tex: xm(p), f: (x) => x - p }, { tex: xm(q), f: (x) => x - q }],
    infl: [p, q].map((x) => ({ x, y: f(x), yTex: String(f(x)) })),
  });
}

/** Nivel 3: (x - a)e^{±x}  o  x + k/(x - p) */
function hard(rng: Rng): Problem {
  if (rng.bool()) {
    const a = rng.int(-2, 2), sg = rng.sign();
    const E = sg > 0 ? 'e^{x}' : 'e^{-x}';
    const x0 = sg > 0 ? a - 2 : a + 2;
    const f = (x: number) => (x - a) * Math.exp(sg * x);
    const d2 = (x: number) => Math.exp(sg * x) * (sg > 0 ? x - a + 2 : x - a - 2);
    const d1 = sg > 0 ? `e^{x}(${xm(a - 1)})` : `e^{-x}(${polyTex([-1, 1 + a])})`;
    return build({
      fTex: `${fx(a)}${E}`, f, d2, xr: [x0 - 4, x0 + 4],
      steps: [
        tx(`Regla del producto: $$f'(x) = ${sg > 0 ? `e^{x} + ${fx(a)}e^{x}` : `e^{-x} - ${fx(a)}e^{-x}`} = ${d1}$$ $$f''(x) = ${E}(${xm(x0)})$$`,
          `Regla del producte: $$f'(x) = ${sg > 0 ? `e^{x} + ${fx(a)}e^{x}` : `e^{-x} - ${fx(a)}e^{-x}`} = ${d1}$$ $$f''(x) = ${E}(${xm(x0)})$$`),
        tx(`La exponencial es positiva: el signo de $f''$ es el de $${xm(x0)}$, que cambia en $x = ${x0}$.`, `L’exponencial és positiva: el signe de $f''$ és el de $${xm(x0)}$, que canvia a $x = ${x0}$.`),
      ],
      crits: [{ v: x0, tex: String(x0) }],
      rows: [{ tex: E, f: (x) => Math.exp(sg * x) }, { tex: xm(x0), f: (x) => x - x0 }],
      infl: [{ x: x0, y: f(x0), yTex: expTex(x0 - a, sg * x0) }],
    });
  }
  const k = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]), p = rng.int(-3, 3);
  const f = (x: number) => x + k / (x - p);
  return build({
    fTex: `x ${k > 0 ? '+' : '-'} \\dfrac{${Math.abs(k)}}{${xm(p)}}`, f, d2: (x) => (2 * k) / (x - p) ** 3, xr: [p - 6, p + 6], hole: p,
    steps: [
      tx(`Dominio: $\\mathbb{R} \\setminus \\{${p}\\}$. $$f'(x) = 1 ${k > 0 ? '-' : '+'} \\frac{${Math.abs(k)}}{${fx(p)}^2}, \\qquad f''(x) = \\frac{${2 * k}}{${fx(p)}^3}$$`,
        `Domini: $\\mathbb{R} \\setminus \\{${p}\\}$. $$f'(x) = 1 ${k > 0 ? '-' : '+'} \\frac{${Math.abs(k)}}{${fx(p)}^2}, \\qquad f''(x) = \\frac{${2 * k}}{${fx(p)}^3}$$`),
      tx(`$f''$ no se anula nunca. Su signo cambia en $x = ${p}$, que **no** está en el dominio.`, `$f''$ no s’anul·la mai. El seu signe canvia a $x = ${p}$, que **no** és al domini.`),
    ],
    crits: [{ v: p, tex: String(p) }],
    rows: [{ tex: String(2 * k), f: () => 2 * k }, { tex: `${fx(p)}^3`, f: (x) => (x - p) ** 3 }],
    infl: [],
  });
}

export const concGen: Generator = {
  id: 'conc', block: 3, ex: [7, 8],
  title: tx('Convexidad e inflexión', 'Convexitat i inflexió'),
  desc: tx('Signo de $f\'\'$: cúbicas (nivel 1), cuárticas (nivel 2), exponenciales y racionales (nivel 3).', 'Signe de $f\'\'$: cúbiques (nivell 1), quàrtiques (nivell 2), exponencials i racionals (nivell 3).'),
  gen: (rng, level) => (level === 1 ? cubic(rng) : level === 2 ? quartic(rng) : hard(rng)),
};
