import { tx } from '../../i18n/lang';
import type { Generator, Problem } from './types';
import { Plot } from '../../core/Plot';
import type { Rng } from '../../core/random';

const num = (label: ReturnType<typeof tx>, want: number, prefixTex?: string) => ({ kind: 'number' as const, label, want, wantTex: String(want), prefixTex });

/** Nivel 1: rectángulo de perímetro dado / dos números de suma dada */
function easy(rng: Rng): Problem {
  if (rng.bool()) {
    const s = rng.int(2, 15), P = 4 * s, h = P / 2;
    const A = (x: number) => (x > 0 && x < h ? x * (h - x) : NaN);
    return {
      statement: tx(`De todos los rectángulos de perímetro $${P}$ cm, encuentra las dimensiones del que tiene **área máxima**.`, `De tots els rectangles de perímetre $${P}$ cm, troba les dimensions del que té **àrea màxima**.`),
      fields: [num(tx('Base $x$ (cm):', 'Base $x$ (cm):'), s, 'x ='), num(tx('Altura $y$ (cm):', 'Altura $y$ (cm):'), s, 'y ='), num(tx('Área máxima (cm²):', 'Àrea màxima (cm²):'), s * s, 'A =')],
      steps: [
        tx(`Lados $x$, $y$: $2x + 2y = ${P} \\Rightarrow y = ${h} - x$, con $x \\in (0, ${h})$.`, `Costats $x$, $y$: $2x + 2y = ${P} \\Rightarrow y = ${h} - x$, amb $x \\in (0, ${h})$.`),
        tx(`$A(x) = x(${h} - x) = ${h}x - x^2$. $\\ A'(x) = ${h} - 2x = 0 \\iff x = ${s}$.`, `$A(x) = x(${h} - x) = ${h}x - x^2$. $\\ A'(x) = ${h} - 2x = 0 \\iff x = ${s}$.`),
        tx(`$A' > 0$ en $(0, ${s})$ y $A' < 0$ en $(${s}, ${h})$: **máximo absoluto** en $x = ${s}$. Entonces $y = ${s}$: es un **cuadrado** de lado $${s}$ y área $${s * s}$ cm².`, `$A' > 0$ a $(0, ${s})$ i $A' < 0$ a $(${s}, ${h})$: **màxim absolut** a $x = ${s}$. Aleshores $y = ${s}$: és un **quadrat** de costat $${s}$ i àrea $${s * s}$ cm².`),
        <Plot xr={[-1, h + 1]} yr={[-s * s * 0.15, s * s * 1.25]} fns={[{ f: A, label: 'A(x)' }]} points={[{ x: s, y: s * s, color: 'var(--c3)' }]} height={260} />,
      ],
    };
  }
  const h = rng.int(3, 20), S = 2 * h;
  const Pf = (x: number) => (x > 0 && x < S ? x * (S - x) : NaN);
  return {
    statement: tx(`Descompón el número $${S}$ en dos sumandos positivos cuyo **producto sea máximo**.`, `Descompon el nombre $${S}$ en dos sumands positius el **producte** dels quals sigui **màxim**.`),
    fields: [num(tx('Primer sumando:', 'Primer sumand:'), h, 'x ='), num(tx('Segundo sumando:', 'Segon sumand:'), h, 'y ='), num(tx('Producto máximo:', 'Producte màxim:'), h * h, 'P =')],
    steps: [
      tx(`Sumandos $x$ e $y = ${S} - x$, con $x \\in (0, ${S})$. Producto: $P(x) = x(${S} - x) = ${S}x - x^2$.`, `Sumands $x$ i $y = ${S} - x$, amb $x \\in (0, ${S})$. Producte: $P(x) = x(${S} - x) = ${S}x - x^2$.`),
      tx(`$P'(x) = ${S} - 2x = 0 \\iff x = ${h}$, y $P''(x) = -2 < 0$: **máximo**. Los dos sumandos son $${h}$ y $${h}$; producto $${h * h}$.`, `$P'(x) = ${S} - 2x = 0 \\iff x = ${h}$, i $P''(x) = -2 < 0$: **màxim**. Els dos sumands són $${h}$ i $${h}$; producte $${h * h}$.`),
      <Plot xr={[-1, S + 1]} yr={[-h * h * 0.15, h * h * 1.25]} fns={[{ f: Pf, label: 'P(x)' }]} points={[{ x: h, y: h * h, color: 'var(--c3)' }]} height={260} />,
    ],
  };
}

/** Nivel 2: cartel con márgenes y perímetro mínimo (como el ejercicio 5) */
function poster(rng: Rng): Problem {
  const n = rng.int(4, 12), A = n * n, t = rng.int(1, 4), l = rng.int(1, 4);
  const W = n + 2 * l, H = n + 2 * t;
  const per = (x: number) => (x > 0 ? 2 * x + (2 * A) / x + 4 * (l + t) : NaN);
  return {
    statement: tx(`La zona impresa de un cartel ha de tener $${A}$ cm². Los márgenes superior e inferior miden $${t}$ cm y los laterales $${l}$ cm. Si el precio es proporcional al **perímetro** del papel, ¿qué dimensiones del papel son más económicas?`,
      `La zona impresa d’un cartell ha de tenir $${A}$ cm². Els marges superior i inferior fan $${t}$ cm i els laterals $${l}$ cm. Si el preu és proporcional al **perímetre** del paper, quines dimensions del paper són més econòmiques?`),
    fields: [num(tx('**Ancho** del papel (cm):', '**Amplada** del paper (cm):'), W), num(tx('**Alto** del papel (cm):', '**Alçada** del paper (cm):'), H)],
    steps: [
      tx(`Zona impresa $x \\times y$ con $xy = ${A} \\Rightarrow y = \\frac{${A}}{x}$. Papel: $(x + ${2 * l}) \\times (y + ${2 * t})$.`, `Zona impresa $x \\times y$ amb $xy = ${A} \\Rightarrow y = \\frac{${A}}{x}$. Paper: $(x + ${2 * l}) \\times (y + ${2 * t})$.`),
      tx(`Perímetro: $p(x) = 2(x + ${2 * l}) + 2\\left(\\frac{${A}}{x} + ${2 * t}\\right) = 2x + \\frac{${2 * A}}{x} + ${4 * (l + t)}$, $\\ x > 0$.`, `Perímetre: $p(x) = 2(x + ${2 * l}) + 2\\left(\\frac{${A}}{x} + ${2 * t}\\right) = 2x + \\frac{${2 * A}}{x} + ${4 * (l + t)}$, $\\ x > 0$.`),
      tx(`$p'(x) = 2 - \\frac{${2 * A}}{x^2} = 0 \\iff x^2 = ${A} \\iff x = ${n}$. $p'$ pasa de $-$ a $+$: **mínimo absoluto**. Entonces $y = ${n}$ (la zona impresa es cuadrada).`, `$p'(x) = 2 - \\frac{${2 * A}}{x^2} = 0 \\iff x^2 = ${A} \\iff x = ${n}$. $p'$ passa de $-$ a $+$: **mínim absolut**. Aleshores $y = ${n}$ (la zona impresa és quadrada).`),
      tx(`**Papel:** $${n} + ${2 * l} = ${W}$ cm de ancho por $${n} + ${2 * t} = ${H}$ cm de alto.`, `**Paper:** $${n} + ${2 * l} = ${W}$ cm d’amplada per $${n} + ${2 * t} = ${H}$ cm d’alçada.`),
      <Plot xr={[0, 3 * n]} yr={[per(n) * 0.8, per(n) * 2]} fns={[{ f: per, label: 'p(x)' }]} points={[{ x: n, y: per(n), color: 'var(--c2)' }]} height={260} />,
    ],
  };
}

/** Nivel 3: papel de área mínima, o caja sin tapa de volumen máximo */
function hard(rng: Rng): Problem {
  if (rng.bool()) {
    const a = rng.int(1, 4), b = rng.int(1, 4), t = rng.int(2, 6);
    const A = a * b * t * t, w = a * t, h = b * t;
    const S = (x: number) => (x > 0 ? (x + 2 * a) * (A / x + 2 * b) : NaN);
    return {
      statement: tx(`Una página debe contener $${A}$ cm² de texto, con márgenes laterales de $${a}$ cm y márgenes superior e inferior de $${b}$ cm. Encuentra las dimensiones de la página de **área mínima**.`,
        `Una pàgina ha de contenir $${A}$ cm² de text, amb marges laterals de $${a}$ cm i marges superior i inferior de $${b}$ cm. Troba les dimensions de la pàgina d’**àrea mínima**.`),
      fields: [num(tx('**Ancho** de la página (cm):', '**Amplada** de la pàgina (cm):'), w + 2 * a), num(tx('**Alto** de la página (cm):', '**Alçada** de la pàgina (cm):'), h + 2 * b)],
      steps: [
        tx(`Texto $x \\times y$, $xy = ${A}$. Página: $(x + ${2 * a})(y + ${2 * b})$. $$S(x) = (x + ${2 * a})\\left(\\frac{${A}}{x} + ${2 * b}\\right) = ${A + 4 * a * b} + ${2 * b}x + \\frac{${2 * a * A}}{x}, \\quad x > 0$$`,
          `Text $x \\times y$, $xy = ${A}$. Pàgina: $(x + ${2 * a})(y + ${2 * b})$. $$S(x) = (x + ${2 * a})\\left(\\frac{${A}}{x} + ${2 * b}\\right) = ${A + 4 * a * b} + ${2 * b}x + \\frac{${2 * a * A}}{x}, \\quad x > 0$$`),
        tx(`$S'(x) = ${2 * b} - \\frac{${2 * a * A}}{x^2} = 0 \\iff x^2 = ${(a * A) / b} \\iff x = ${w}$; $\\ S''(x) = \\frac{${4 * a * A}}{x^3} > 0$: **mínimo**. Entonces $y = \\frac{${A}}{${w}} = ${h}$.`,
          `$S'(x) = ${2 * b} - \\frac{${2 * a * A}}{x^2} = 0 \\iff x^2 = ${(a * A) / b} \\iff x = ${w}$; $\\ S''(x) = \\frac{${4 * a * A}}{x^3} > 0$: **mínim**. Aleshores $y = \\frac{${A}}{${w}} = ${h}$.`),
        tx(`**Página:** $${w + 2 * a}$ cm de ancho por $${h + 2 * b}$ cm de alto.`, `**Pàgina:** $${w + 2 * a}$ cm d’amplada per $${h + 2 * b}$ cm d’alçada.`),
        <Plot xr={[0, 3 * w]} yr={[S(w) * 0.8, S(w) * 1.8]} fns={[{ f: S, label: 'S(x)' }]} points={[{ x: w, y: S(w), color: 'var(--c2)' }]} height={260} />,
      ],
    };
  }
  const m = rng.int(1, 5), Lside = 6 * m;
  const V = (x: number) => (x > 0 && x < Lside / 2 ? x * (Lside - 2 * x) ** 2 : NaN);
  return {
    statement: tx(`De una lámina cuadrada de $${Lside}$ cm de lado se recortan cuadrados iguales de lado $x$ en las esquinas para hacer una **caja sin tapa**. ¿Qué $x$ da el **volumen máximo**?`,
      `D’una làmina quadrada de $${Lside}$ cm de costat es retallen quadrats iguals de costat $x$ a les cantonades per fer una **capsa sense tapa**. Quina $x$ dona el **volum màxim**?`),
    fields: [num(tx('Lado $x$ del cuadrado recortado (cm):', 'Costat $x$ del quadrat retallat (cm):'), m, 'x ='), num(tx('Volumen máximo (cm³):', 'Volum màxim (cm³):'), 16 * m ** 3, 'V =')],
    steps: [
      tx(`La base de la caja mide $(${Lside} - 2x)^2$ y la altura $x$: $$V(x) = x(${Lside} - 2x)^2, \\qquad x \\in (0, ${Lside / 2}).$$`, `La base de la capsa fa $(${Lside} - 2x)^2$ i l’altura $x$: $$V(x) = x(${Lside} - 2x)^2, \\qquad x \\in (0, ${Lside / 2}).$$`),
      tx(`$$V'(x) = (${Lside} - 2x)^2 - 4x(${Lside} - 2x) = (${Lside} - 2x)(${Lside} - 6x)$$ En $(0, ${Lside / 2})$ solo se anula en $x = ${m}$.`, `$$V'(x) = (${Lside} - 2x)^2 - 4x(${Lside} - 2x) = (${Lside} - 2x)(${Lside} - 6x)$$ A $(0, ${Lside / 2})$ només s’anul·la a $x = ${m}$.`),
      tx(`$V' > 0$ en $(0, ${m})$ y $V' < 0$ en $(${m}, ${Lside / 2})$: **máximo absoluto**. $V(${m}) = ${m}\\cdot ${4 * m}^2 = ${16 * m ** 3}$ cm³.`, `$V' > 0$ a $(0, ${m})$ i $V' < 0$ a $(${m}, ${Lside / 2})$: **màxim absolut**. $V(${m}) = ${m}\\cdot ${4 * m}^2 = ${16 * m ** 3}$ cm³.`),
      <Plot xr={[-0.5, Lside / 2 + 0.5]} yr={[-2 * m ** 3, 20 * m ** 3]} fns={[{ f: V, label: 'V(x)' }]} points={[{ x: m, y: 16 * m ** 3, color: 'var(--c3)' }]} height={260} />,
    ],
  };
}

export const optimGen: Generator = {
  id: 'optim', block: 2, ex: [5, 6],
  title: tx('Optimización', 'Optimització'),
  desc: tx('Rectángulos y sumas (nivel 1), cartel de perímetro mínimo (nivel 2), página de área mínima o caja de volumen máximo (nivel 3).', 'Rectangles i sumes (nivell 1), cartell de perímetre mínim (nivell 2), pàgina d’àrea mínima o capsa de volum màxim (nivell 3).'),
  gen: (rng, level) => (level === 1 ? easy(rng) : level === 2 ? poster(rng) : hard(rng)),
};
