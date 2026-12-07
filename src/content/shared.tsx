import type { ReactNode } from 'react';
import { Md, Tex } from '../core/Tex';
import { Plot, type PlotFn, type PlotPoint } from '../core/Plot';
import { SignTable, type SignRow } from '../core/SignTable';
import { tx, type Tx } from '../i18n/lang';
import { parseIntervals, type Interval } from '../core/parse/intervals';
import type { Field } from '../core/AnswerBox';
import type { Step } from '../core/StepReveal';
import type { Part } from './types';

/** Conjunto a partir de texto (para escribir las soluciones oficiales cómodamente) */
export function I(s: string): Interval[] {
  const r = parseIntervals(s);
  if (!r.ok) throw new Error('Bad interval literal: ' + s);
  return r.set;
}

/** Paso con texto + nodo visual */
export function S(t: Tx, node?: ReactNode): ReactNode {
  return (
    <>
      <Md t={t} />
      {node}
    </>
  );
}

/** Caja destacada con el resultado */
export function Result({ tex, t }: { tex?: string; t?: Tx }) {
  return (
    <div className="result">
      {t && <Md t={t} />}
      {tex && <Tex tex={tex} block />}
    </div>
  );
}

/** Mismo texto en los dos idiomas (fórmulas) */
export const M = (tex: string): Tx => ({ es: `$$${tex}$$`, ca: `$$${tex}$$` });

/** Une dos Tx */
export const cat = (...ts: Tx[]): Tx => ({ es: ts.map((t) => t.es).join(''), ca: ts.map((t) => t.ca).join('') });

export const L = {
  inc: tx('Intervalos de **crecimiento** (abiertos; ∅ si no hay):', 'Intervals de **creixement** (oberts; ∅ si no n’hi ha):'),
  dec: tx('Intervalos de **decrecimiento** (abiertos; ∅ si no hay):', 'Intervals de **decreixement** (oberts; ∅ si no n’hi ha):'),
  max: tx('Abscisas de los **máximos** relativos (separadas por comas; ∅ si no hay):', 'Abscisses dels **màxims** relatius (separades per comes; ∅ si no n’hi ha):'),
  min: tx('Abscisas de los **mínimos** relativos (separadas por comas; ∅ si no hay):', 'Abscisses dels **mínims** relatius (separades per comes; ∅ si no n’hi ha):'),
  crit: tx('**Puntos críticos** (abscisas donde $f\'(x) = 0$ o no existe, dentro del dominio):', '**Punts crítics** (abscisses on $f\'(x) = 0$ o no existeix, dins del domini):'),
  convex: tx('Intervalos donde $f$ es **convexa** $\\cup$ ($f\'\' > 0$; abiertos):', 'Intervals on $f$ és **convexa** $\\cup$ ($f\'\' > 0$; oberts):'),
  concave: tx('Intervalos donde $f$ es **cóncava** $\\cap$ ($f\'\' < 0$; abiertos):', 'Intervals on $f$ és **còncava** $\\cap$ ($f\'\' < 0$; oberts):'),
  infl: tx('Abscisas de los **puntos de inflexión** (∅ si no hay):', 'Abscisses dels **punts d’inflexió** (∅ si no n’hi ha):'),
  absMax: tx('Valor del **máximo absoluto**:', 'Valor del **màxim absolut**:'),
  absMin: tx('Valor del **mínimo absoluto**:', 'Valor del **mínim absolut**:'),
};

/** Convenio de convexidad (se repite en las soluciones para que no haya dudas) */
export const convexNote = tx(
  '**Convenio:** $f$ es **convexa** ($\\cup$) donde $f\'\' > 0$ y **cóncava** ($\\cap$) donde $f\'\' < 0$. Un **punto de inflexión** es un punto del dominio donde $f$ es continua y $f\'\'$ cambia de signo. (Algunos libros usan los nombres al revés: fíjate siempre en el dibujo $\\cup$ / $\\cap$.)',
  '**Conveni:** $f$ és **convexa** ($\\cup$) on $f\'\' > 0$ i **còncava** ($\\cap$) on $f\'\' < 0$. Un **punt d’inflexió** és un punt del domini on $f$ és contínua i $f\'\'$ canvia de signe. (Alguns llibres fan servir els noms al revés: fixa’t sempre en el dibuix $\\cup$ / $\\cap$.)',
);

/** Rango vertical razonable para dibujar f en los intervalos dados */
export function autoY(fns: ((x: number) => number)[], dom: [number, number][]): [number, number] {
  const ys: number[] = [];
  for (const [a, b] of dom) for (let i = 0; i <= 200; i++) {
    const x = a + ((b - a) * i) / 200;
    for (const f of fns) { const y = f(x); if (isFinite(y)) ys.push(y); }
  }
  ys.sort((p, q) => p - q);
  if (!ys.length) return [-5, 5];
  let lo = ys[Math.floor(ys.length * 0.04)], hi = ys[Math.ceil(ys.length * 0.96) - 1];
  lo = Math.min(lo, 0); hi = Math.max(hi, 0);
  const pad = (hi - lo) * 0.15 || 1;
  return [lo - pad, hi + pad];
}

/** Punto destacado: abscisa y ordenada en número y en LaTeX */
export type Pt = { x: number; y: number; xTex: string; yTex: string };

const listTex = (ps: { xTex: string }[]) => (ps.length ? ps.map((p) => p.xTex).join(',\\ ') : '\\varnothing');
const ptsTex = (ps: Pt[]) => ps.map((p) => `\\left(${p.xTex},\\ ${p.yTex}\\right)`).join(',\\ ');

export type PlotSpec = { xr: [number, number]; yr: [number, number]; vlines?: number[]; extra?: PlotFn[] };

/** Gráfica final de f con los puntos destacados */
function finalPlot(f: (x: number) => number, plot: PlotSpec, pts: (PlotPoint)[]) {
  return (
    <Plot xr={plot.xr} yr={plot.yr} fns={[{ f, label: 'y = f(x)' }, ...(plot.extra ?? [])]}
      vlines={(plot.vlines ?? []).map((x) => ({ x }))} points={pts} />
  );
}

// ───────────────────────── Monotonía y extremos relativos ─────────────────────────

export type MonoSpec = {
  id: string;
  fTex: string;
  f: (x: number) => number;
  d: (x: number) => number;          // derivada (para los tests)
  steps: Step[];                     // dominio + derivada factorizada + puntos críticos
  crits: { v: number; tex: string }[]; // columnas de la tabla de signos (críticos y puntos fuera del dominio)
  rows: SignRow[];                   // factores de f'
  incTex: string; inc: string;       // conjunto de crecimiento (LaTeX y texto para el corrector)
  decTex: string; dec: string;
  max: Pt[]; min: Pt[];
  critPts?: { v: number[]; tex: string }; // si se pide la lista de puntos críticos
  note?: Tx;                         // comentario final (puntos críticos que no son extremos, etc.)
  plot: PlotSpec;
  statement?: Tx;
  /** Domino donde se compara f' con la derivada numérica en los tests */
  dom: [number, number][];
};

export function monoPart(s: M0): Part {
  const fields: Field[] = [];
  if (s.critPts) fields.push({ kind: 'list', label: L.crit, want: s.critPts.v, wantTex: s.critPts.tex });
  fields.push(
    { kind: 'interval', label: L.inc, want: I(s.inc) },
    { kind: 'interval', label: L.dec, want: I(s.dec) },
    { kind: 'list', label: L.max, want: s.max.map((p) => p.x), wantTex: listTex(s.max) },
    { kind: 'list', label: L.min, want: s.min.map((p) => p.x), wantTex: listTex(s.min) },
  );
  const ext: string[] = [];
  const extCa: string[] = [];
  if (s.max.length) { ext.push(`**Máximo${s.max.length > 1 ? 's' : ''} relativo${s.max.length > 1 ? 's' : ''}:** $${ptsTex(s.max)}$`); extCa.push(`**Màxim${s.max.length > 1 ? 's' : ''} relatiu${s.max.length > 1 ? 's' : ''}:** $${ptsTex(s.max)}$`); }
  if (s.min.length) { ext.push(`**Mínimo${s.min.length > 1 ? 's' : ''} relativo${s.min.length > 1 ? 's' : ''}:** $${ptsTex(s.min)}$`); extCa.push(`**Mínim${s.min.length > 1 ? 's' : ''} relatiu${s.min.length > 1 ? 's' : ''}:** $${ptsTex(s.min)}$`); }
  if (!ext.length) { ext.push('**No hay extremos relativos.**'); extCa.push('**No hi ha extrems relatius.**'); }
  const pts: PlotPoint[] = [
    ...s.max.map((p) => ({ x: p.x, y: p.y, color: 'var(--c3)', label: 'max' })),
    ...s.min.map((p) => ({ x: p.x, y: p.y, color: 'var(--c2)', label: 'min' })),
  ];
  return {
    id: s.id,
    statement: s.statement ?? tx(`$f(x) = ${s.fTex}$`, `$f(x) = ${s.fTex}$`),
    fields,
    steps: [
      ...s.steps,
      S(tx('**Tabla de signos de $f\'$** (las columnas sombreadas son los puntos críticos y los puntos que no están en el dominio):', '**Taula de signes de $f\'$** (les columnes ombrejades són els punts crítics i els punts que no són al domini):'),
        <SignTable crits={s.crits} rows={s.rows} result={{ tex: "f'(x)", f: s.d }} />),
      S(cat(
        tx(`$f' > 0 \\Rightarrow f$ **crece** en $${s.incTex}$; $\\ f' < 0 \\Rightarrow f$ **decrece** en $${s.decTex}$.\n\n${ext.join('\n\n')}`,
          `$f' > 0 \\Rightarrow f$ **creix** a $${s.incTex}$; $\\ f' < 0 \\Rightarrow f$ **decreix** a $${s.decTex}$.\n\n${extCa.join('\n\n')}`),
        s.note ? cat(tx('\n\n', '\n\n'), s.note) : tx('', ''),
      ), finalPlot(s.f, s.plot, pts)),
    ],
    check: { f: s.f, d: s.d, dom: s.dom },
  };
}
type M0 = MonoSpec;

// ───────────────────────── Concavidad e inflexión ─────────────────────────

export type ConcSpec = {
  id: string;
  fTex: string;
  f: (x: number) => number;
  d2: (x: number) => number;
  steps: Step[];
  crits: { v: number; tex: string }[];
  rows: SignRow[];
  convexTex: string; convex: string;
  concaveTex: string; concave: string;
  infl: Pt[];
  note?: Tx;
  plot: PlotSpec;
};

export function concPart(s: ConcSpec): Part {
  return {
    id: s.id,
    statement: tx(`$f(x) = ${s.fTex}$`, `$f(x) = ${s.fTex}$`),
    fields: [
      { kind: 'interval', label: L.convex, want: I(s.convex) },
      { kind: 'interval', label: L.concave, want: I(s.concave) },
      { kind: 'list', label: L.infl, want: s.infl.map((p) => p.x), wantTex: listTex(s.infl) },
    ],
    steps: [
      convexNote,
      ...s.steps,
      S(tx('**Tabla de signos de $f\'\'$:**', '**Taula de signes de $f\'\'$:**'),
        <SignTable crits={s.crits} rows={s.rows} result={{ tex: "f''(x)", f: s.d2 }} />),
      S(cat(
        tx(`**Convexa** $\\cup$ en $${s.convexTex}$; **cóncava** $\\cap$ en $${s.concaveTex}$.\n\n`, `**Convexa** $\\cup$ a $${s.convexTex}$; **còncava** $\\cap$ a $${s.concaveTex}$.\n\n`),
        s.infl.length
          ? tx(`**Punto${s.infl.length > 1 ? 's' : ''} de inflexión:** $${ptsTex(s.infl)}$`, `**Punt${s.infl.length > 1 ? 's' : ''} d’inflexió:** $${ptsTex(s.infl)}$`)
          : tx('**No hay puntos de inflexión.**', '**No hi ha punts d’inflexió.**'),
        s.note ? cat(tx('\n\n', '\n\n'), s.note) : tx('', ''),
      ), finalPlot(s.f, s.plot, s.infl.map((p) => ({ x: p.x, y: p.y, color: 'var(--c4)', label: 'PI' })))),
    ],
  };
}

// ───────────────────────── Extremos absolutos ─────────────────────────

export type AbsSpec = {
  id: string;
  statement: Tx;
  f: (x: number) => number;
  steps: Step[];
  /** Tabla de candidatos: x, f(x) en LaTeX */
  cands: { xTex: string; yTex: string; note?: Tx }[];
  max: Pt[]; min: Pt[];
  tol?: number;
  concl?: Tx;
  plot: PlotSpec & { shade?: [number, number] };
};

export function absPart(s: AbsSpec): Part {
  const M = s.max[0], m = s.min[0];
  const where = (ps: Pt[]) => ps.map((p) => `x = ${p.xTex}`).join(' \\text{ y } ');
  const whereCa = (ps: Pt[]) => ps.map((p) => `x = ${p.xTex}`).join(' \\text{ i } ');
  return {
    id: s.id,
    statement: s.statement,
    fields: [
      { kind: 'number', label: L.absMax, want: M.y, wantTex: M.yTex, tol: s.tol },
      { kind: 'number', label: L.absMin, want: m.y, wantTex: m.yTex, tol: s.tol },
    ],
    steps: [
      ...s.steps,
      M0Table(s.cands),
      S(cat(
        s.concl ?? tx('', ''),
        tx(`**Máximo absoluto:** $${M.yTex}$, en $${where(s.max)}$.\n\n**Mínimo absoluto:** $${m.yTex}$, en $${where(s.min)}$.`,
          `**Màxim absolut:** $${M.yTex}$, a $${whereCa(s.max)}$.\n\n**Mínim absolut:** $${m.yTex}$, a $${whereCa(s.min)}$.`),
      ), (
        <Plot xr={s.plot.xr} yr={s.plot.yr} fns={[{ f: s.f, label: 'y = f(x)' }]}
          shadeX={s.plot.shade ? [{ a: s.plot.shade[0], b: s.plot.shade[1] }] : []}
          points={[...s.max.map((p) => ({ x: p.x, y: p.y, color: 'var(--c3)', label: 'max' })), ...s.min.map((p) => ({ x: p.x, y: p.y, color: 'var(--c2)', label: 'min' }))]} />
      )),
    ],
  };
}

function M0Table(cands: AbsSpec['cands']): Step {
  const rows = cands.map((c) => `${c.xTex} & ${c.yTex}`).join(' \\\\ ');
  return tx(
    `**Comparamos** los valores de $f$ en todos los candidatos (puntos críticos dentro del intervalo y extremos del intervalo): $$\\begin{array}{c|c} x & f(x) \\\\ \\hline ${rows} \\end{array}$$`,
    `**Comparem** els valors de $f$ a tots els candidats (punts crítics dins de l’interval i extrems de l’interval): $$\\begin{array}{c|c} x & f(x) \\\\ \\hline ${rows} \\end{array}$$`,
  );
}
