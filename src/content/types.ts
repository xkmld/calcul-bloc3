import type { ReactNode } from 'react';
import type { Tx } from '../i18n/lang';
import type { Field } from '../core/AnswerBox';
import type { Step } from '../core/StepReveal';

export type Part = {
  id: string;          // 'a', 'b', ...
  statement: Tx;       // enunciado del apartado
  fields?: Field[];    // respuesta autocorregible (si no hay, es una demostración)
  steps: Step[];       // solución paso a paso
  widget?: ReactNode;  // visual siempre visible
  /** Para los tests: función y derivada oficial (se compara con la derivada numérica) */
  check?: { f: (x: number) => number; d: (x: number) => number; dom: [number, number][] };
};

export type Exercise = {
  n: number;
  block: number;
  title: Tx;           // título corto para el menú
  intro: Tx;           // enunciado general
  parts: Part[];
  gens: string[];      // ids de generadores relacionados
  widget?: ReactNode;
};

export type Block = { id: number; title: Tx; desc: Tx };

export const BLOCKS: Block[] = [
  { id: 1, title: { es: 'Monotonía y extremos relativos', ca: 'Monotonia i extrems relatius' }, desc: { es: 'Signo de $f\'$: intervalos de crecimiento y decrecimiento, puntos críticos, máximos y mínimos relativos.', ca: 'Signe de $f\'$: intervals de creixement i decreixement, punts crítics, màxims i mínims relatius.' } },
  { id: 2, title: { es: 'Optimización', ca: 'Optimització' }, desc: { es: 'Problemas de máximos y mínimos: escribir la función a optimizar con una sola variable y derivar.', ca: 'Problemes de màxims i mínims: escriure la funció a optimitzar amb una sola variable i derivar.' } },
  { id: 3, title: { es: 'Concavidad e inflexión', ca: 'Concavitat i inflexió' }, desc: { es: 'Signo de $f\'\'$: intervalos de convexidad ($\\cup$) y concavidad ($\\cap$), puntos de inflexión y problemas con parámetros.', ca: 'Signe de $f\'\'$: intervals de convexitat ($\\cup$) i concavitat ($\\cap$), punts d’inflexió i problemes amb paràmetres.' } },
  { id: 4, title: { es: 'Extremos absolutos', ca: 'Extrems absoluts' }, desc: { es: 'Máximo y mínimo absolutos en un intervalo: candidatos (puntos críticos y extremos) y límites si el intervalo no es acotado.', ca: 'Màxim i mínim absoluts en un interval: candidats (punts crítics i extrems) i límits si l’interval no és fitat.' } },
];
