import { tx, type Tx } from '../../i18n/lang';
import type { Generator, Problem } from './types';
import { polyTex } from '../../core/format';
import { setTex, type Interval } from '../../core/parse/intervals';
import { SignTable, type SignRow } from '../../core/SignTable';
import { Plot } from '../../core/Plot';
import type { Rng } from '../../core/random';
import { L, autoY } from '../shared';
import { expTex, prod, signSets, xm } from './util';

type Ext = { x: number; y: number; yTex: string };

function build(o: {
  fTex: string; f: (x: number) => number; d: (x: number) => number;
  steps: Tx[]; crits: { v: number; tex: string }[]; rows: SignRow[]; holes?: number[];
  max: Ext[]; min: Ext[]; xr: [number, number];
}): Problem {
  const { pos, neg } = signSets(o.crits.map((c) => c.v), o.d);
  const lt = (e: Ext[]) => (e.length ? e.map((p) => String(p.x)).join(',\\ ') : '\\varnothing');
  const pts = (e: Ext[], es: boolean) => e.length ? e.map((p) => `(${p.x},\\ ${p.yTex})`).join(',\\ ') : es ? '\\text{no hay}' : '\\text{no n’hi ha}';
  const hole = o.holes ?? [];
  const dom: [number, number][] = [];
  let a = o.xr[0];
  for (const h of hole) { dom.push([a, h - 0.3]); a = h + 0.3; }
  dom.push([a, o.xr[1]]);
  const want = (s: Interval[]) => s;
  // rango vertical: el de autoY, pero sin que una rama exponencial aplaste los extremos
  const ey = [...o.max, ...o.min].map((p) => p.y);
  const lo = Math.min(0, ...ey), hi = Math.max(0, ...ey), pad = Math.max(1, (hi - lo) * 0.8);
  const ay = autoY([o.f], dom);
  const yr: [number, number] = [Math.max(ay[0], lo - pad), Math.min(ay[1], hi + pad)];
  return {
    statement: tx(`Encuentra los intervalos de crecimiento y decrecimiento y los extremos relativos de $f(x) = ${o.fTex}$.`, `Troba els intervals de creixement i decreixement i els extrems relatius de $f(x) = ${o.fTex}$.`),
    fields: [
      { kind: 'interval', label: L.inc, want: want(pos) },
      { kind: 'interval', label: L.dec, want: want(neg) },
      { kind: 'list', label: L.max, want: o.max.map((p) => p.x), wantTex: lt(o.max) },
      { kind: 'list', label: L.min, want: o.min.map((p) => p.x), wantTex: lt(o.min) },
    ],
    steps: [
      ...o.steps,
      <SignTable crits={o.crits} rows={o.rows} result={{ tex: "f'(x)", f: o.d }} />,
      tx(`**Crece** en $${setTex(pos)}$ y **decrece** en $${setTex(neg)}$.\n\n**Máximos relativos:** $${pts(o.max, true)}$. **Mínimos relativos:** $${pts(o.min, true)}$.`,
        `**Creix** a $${setTex(pos)}$ i **decreix** a $${setTex(neg)}$.\n\n**Màxims relatius:** $${pts(o.max, false)}$. **Mínims relatius:** $${pts(o.min, false)}$.`),
      <Plot xr={o.xr} yr={yr} fns={[{ f: o.f, label: 'y = f(x)' }]} vlines={hole.map((x) => ({ x }))}
        points={[...o.max.map((p) => ({ x: p.x, y: p.y, color: 'var(--c3)', label: 'max' })), ...o.min.map((p) => ({ x: p.x, y: p.y, color: 'var(--c2)', label: 'min' }))]} />,
    ],
    check: { f: o.f, d: o.d, dom },
  };
}

/** Nivel 1: cúbica con f' = ±6(x - p)(x - q) */
function cubic(rng: Rng): Problem {
  const p = rng.int(-4, 2), q = p + rng.int(1, 4), s = rng.sign(), c = rng.int(-6, 6);
  const cs = [2 * s, -3 * s * (p + q), 6 * s * p * q, c];
  const f = (x: number) => cs.reduce((t, k) => t * x + k, 0);
  const d = (x: number) => 6 * s * (x - p) * (x - q);
  const dT = polyTex([6 * s, -6 * s * (p + q), 6 * s * p * q]);
  const fac = `${s > 0 ? '' : '-'}6${prod(p, q)}`;
  const e = (x: number) => ({ x, y: f(x), yTex: String(f(x)) });
  return build({
    fTex: polyTex(cs), f, d, xr: [p - 3, q + 3],
    steps: [
      tx(`Polinomio: dominio $\\mathbb{R}$. $$f'(x) = ${dT} = ${fac}$$`, `Polinomi: domini $\\mathbb{R}$. $$f'(x) = ${dT} = ${fac}$$`),
      tx(`Puntos críticos: $x = ${p}$ y $x = ${q}$. Tabla de signos:`, `Punts crítics: $x = ${p}$ i $x = ${q}$. Taula de signes:`),
    ],
    crits: [{ v: p, tex: String(p) }, { v: q, tex: String(q) }],
    rows: [{ tex: `${s > 0 ? '' : '-'}6`, f: () => 6 * s }, { tex: xm(p), f: (x) => x - p }, { tex: xm(q), f: (x) => x - q }],
    max: [e(s > 0 ? p : q)], min: [e(s > 0 ? q : p)],
  });
}

/** Nivel 2: a·x + a·k²/x  o  x² − 2k³/x */
function rational(rng: Rng): Problem {
  if (rng.bool()) {
    const a = rng.int(1, 3), k = rng.int(1, 5), b = a * k * k;
    const f = (x: number) => a * x + b / x, d = (x: number) => a - b / (x * x);
    const aT = a === 1 ? '' : String(a);
    return build({
      fTex: `${aT}x + \\dfrac{${b}}{x}`, f, d, xr: [-3 * k, 3 * k], holes: [0],
      steps: [
        tx(`Dominio: $\\mathbb{R} \\setminus \\{0\\}$. $$f'(x) = ${a} - \\frac{${b}}{x^2} = \\frac{${aT}(x^2 - ${k * k})}{x^2} = \\frac{${aT}(x - ${k})(x + ${k})}{x^2}$$`,
          `Domini: $\\mathbb{R} \\setminus \\{0\\}$. $$f'(x) = ${a} - \\frac{${b}}{x^2} = \\frac{${aT}(x^2 - ${k * k})}{x^2} = \\frac{${aT}(x - ${k})(x + ${k})}{x^2}$$`),
        tx(`Puntos críticos: $x = \\pm ${k}$. El punto $x = 0$ no está en el dominio, pero separa intervalos.`, `Punts crítics: $x = \\pm ${k}$. El punt $x = 0$ no és al domini, però separa intervals.`),
      ],
      crits: [{ v: -k, tex: String(-k) }, { v: 0, tex: '0' }, { v: k, tex: String(k) }],
      rows: [{ tex: `x + ${k}`, f: (x) => x + k }, { tex: `x - ${k}`, f: (x) => x - k }, { tex: 'x^2', f: (x) => x * x }],
      max: [{ x: -k, y: f(-k), yTex: String(-2 * a * k) }], min: [{ x: k, y: f(k), yTex: String(2 * a * k) }],
    });
  }
  const k = rng.pick([-3, -2, -1, 1, 2, 3]), c = -2 * k ** 3;
  const f = (x: number) => x * x + c / x, d = (x: number) => 2 * x - c / (x * x);
  return build({
    fTex: `x^2 ${c > 0 ? '+' : '-'} \\dfrac{${Math.abs(c)}}{x}`, f, d, xr: [-Math.abs(k) * 3 - 1, Math.abs(k) * 3 + 1], holes: [0],
    steps: [
      tx(`Dominio: $\\mathbb{R} \\setminus \\{0\\}$. $$f'(x) = 2x ${c > 0 ? '-' : '+'} \\frac{${Math.abs(c)}}{x^2} = \\frac{2x^3 ${c > 0 ? '-' : '+'} ${Math.abs(c)}}{x^2} = \\frac{2(x^3 ${k > 0 ? '+' : '-'} ${Math.abs(k) ** 3})}{x^2}$$`,
        `Domini: $\\mathbb{R} \\setminus \\{0\\}$. $$f'(x) = 2x ${c > 0 ? '-' : '+'} \\frac{${Math.abs(c)}}{x^2} = \\frac{2x^3 ${c > 0 ? '-' : '+'} ${Math.abs(c)}}{x^2} = \\frac{2(x^3 ${k > 0 ? '+' : '-'} ${Math.abs(k) ** 3})}{x^2}$$`),
      tx(`$f'(x) = 0 \\iff x^3 = ${-(k ** 3)} \\iff x = ${-k}$. El signo de $x^3 ${k > 0 ? '+' : '-'} ${Math.abs(k) ** 3}$ es el de $x ${k > 0 ? '+' : '-'} ${Math.abs(k)}$ (el cubo es creciente) y $x^2 > 0$. $x = 0$ separa intervalos.`,
        `$f'(x) = 0 \\iff x^3 = ${-(k ** 3)} \\iff x = ${-k}$. El signe de $x^3 ${k > 0 ? '+' : '-'} ${Math.abs(k) ** 3}$ és el de $x ${k > 0 ? '+' : '-'} ${Math.abs(k)}$ (el cub és creixent) i $x^2 > 0$. $x = 0$ separa intervals.`),
    ],
    crits: [{ v: -k, tex: String(-k) }, { v: 0, tex: '0' }],
    rows: [{ tex: `x^3 ${k > 0 ? '+' : '-'} ${Math.abs(k) ** 3}`, f: (x) => x ** 3 + k ** 3 }, { tex: 'x^2', f: (x) => x * x }],
    max: [], min: [{ x: -k, y: f(-k), yTex: String(3 * k * k) }],
  });
}

/** Nivel 3: e^{±x}·(x² + bx + c) */
function expo(rng: Rng): Problem {
  const p = rng.int(-3, 2), q = p + rng.int(1, 3), sg = rng.sign();
  let b: number, c: number;
  if (sg > 0) { b = -(p + q) - 2; c = p * q - b; } else { b = 2 - p - q; c = b + p * q; }
  const P = (x: number) => x * x + b * x + c;
  const E = sg > 0 ? 'e^{x}' : 'e^{-x}';
  const f = (x: number) => Math.exp(sg * x) * P(x);
  const d = (x: number) => sg * Math.exp(sg * x) * (x - p) * (x - q);
  const inner = sg > 0 ? polyTex([1, b + 2, b + c]) : polyTex([-1, 2 - b, b - c]);
  const e = (x: number) => ({ x, y: f(x), yTex: expTex(P(x), sg * x) });
  return build({
    fTex: `${E}(${polyTex([1, b, c])})`, f, d, xr: [p - 3, q + 3],
    steps: [
      tx(`Dominio $\\mathbb{R}$. Regla del producto ($(e^{${sg > 0 ? '' : '-'}x})' = ${sg > 0 ? '' : '-'}e^{${sg > 0 ? '' : '-'}x}$): $$f'(x) = ${sg > 0 ? '' : '-'}${E}(${polyTex([1, b, c])}) + ${E}(${polyTex([2, b])}) = ${E}(${inner}) = ${sg > 0 ? '' : '-'}${E}${prod(p, q)}$$`,
        `Domini $\\mathbb{R}$. Regla del producte ($(e^{${sg > 0 ? '' : '-'}x})' = ${sg > 0 ? '' : '-'}e^{${sg > 0 ? '' : '-'}x}$): $$f'(x) = ${sg > 0 ? '' : '-'}${E}(${polyTex([1, b, c])}) + ${E}(${polyTex([2, b])}) = ${E}(${inner}) = ${sg > 0 ? '' : '-'}${E}${prod(p, q)}$$`),
      tx(`La exponencial es siempre positiva: puntos críticos $x = ${p}$ y $x = ${q}$.`, `L’exponencial és sempre positiva: punts crítics $x = ${p}$ i $x = ${q}$.`),
    ],
    crits: [{ v: p, tex: String(p) }, { v: q, tex: String(q) }],
    rows: [{ tex: `${sg > 0 ? '' : '-'}${E}`, f: (x) => sg * Math.exp(sg * x) }, { tex: xm(p), f: (x) => x - p }, { tex: xm(q), f: (x) => x - q }],
    max: [e(sg > 0 ? p : q)], min: [e(sg > 0 ? q : p)],
  });
}

export const monoGen: Generator = {
  id: 'mono', block: 1, ex: [1, 2, 3, 4],
  title: tx('Crecimiento y extremos relativos', 'Creixement i extrems relatius'),
  desc: tx('Signo de $f\'$ para polinomios (nivel 1), funciones racionales (nivel 2) y exponenciales (nivel 3).', 'Signe de $f\'$ per a polinomis (nivell 1), funcions racionals (nivell 2) i exponencials (nivell 3).'),
  gen: (rng, level) => (level === 1 ? cubic(rng) : level === 2 ? rational(rng) : expo(rng)),
};
