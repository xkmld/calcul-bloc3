import type { ReactNode } from 'react';
import type { Tx } from '../../i18n/lang';
import type { Field } from '../../core/AnswerBox';
import type { Step } from '../../core/StepReveal';
import type { Rng } from '../../core/random';

export type Level = 1 | 2 | 3;
export type Problem = {
  statement: Tx; fields: Field[]; steps: Step[]; widget?: ReactNode;
  /** Para los tests: f y su derivada primera o segunda oficial */
  check?: { f: (x: number) => number; d?: (x: number) => number; d2?: (x: number) => number; dom: [number, number][] };
};
export type Generator = { id: string; block: number; ex: number[]; title: Tx; desc: Tx; gen: (rng: Rng, level: Level) => Problem };
