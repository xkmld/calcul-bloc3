import { describe, it, expect } from 'vitest';
import { EXERCISES } from '../content/exercises';
import { GENERATORS } from '../content/generators';
import { L } from '../content/shared';
import { checkField, type Field } from '../core/AnswerBox';
import { makeRng } from '../core/random';
import { contains, setStr, type Interval } from '../core/parse/intervals';

/** Respuestas tal como las escribiría un alumno, por ejercicio/apartado/campo */
const STUDENT: Record<string, string[]> = {
  '1a': ['(-2,0) U (0,inf)', '(-inf,-2)', '∅', '-2'],
  '1b': ['R', '∅', '∅', 'no hay'],
  '1c': ['(-1,3)', '(-inf,-1) U (3,+inf)', 'x = 3', '-1'],
  '1d': ['(0,8/3)', '(-inf,0) U (8/3,inf)', '8/3', '0'],
  '2a': ['(-inf,-1) U (4,inf)', '(-1,4)'],
  '2b': ['-1', '13/6', '4', '-56/3'],
  '2c': ['[-13/6, inf)'],
  '2d': ['(-inf, 56/3]'],
  '3a': ['(-inf,-1) U (-1,0)', '(0,1) U (1,inf)', '0', '∅'],
  '3b': ['(0, 2.6666666666666667)', '(-inf,0) U (8/3,inf)', '8/3', '0'],
  '3c': ['(1,3)', '(-inf,1) U (3,inf)', '3', '1'],
  '4a': ['-2, 2', '(-2,0) U (2,inf)', '(-inf,-2) U (0,2)', '∅', '2, -2'],
  '4b': ['1-sqrt(2), 1+sqrt(2)', '(-inf,1-sqrt(2)) U (1+sqrt(2),inf)', '(1-sqrt(2),1) U (1,1+sqrt(2))', '1-√2', '1+√2'],
  '4c': ['0, 3/5, 1', '(-inf,3/5) U (1,inf)', '(3/5,1)', '0.6', '1'],
  '4d': ['2', '(-inf,-2) U (-2,inf)', '∅', '∅', '∅'],
  '5': ['13', '15'],
  '6': ['4', '4', '4sqrt(3)'],
  '7a': ['(-inf,-1) U (1,inf)', '(-1,1)', '∅'],
  '7b': ['(1,inf)', '(-inf,1)', '∅'],
  '7c': ['((-3-sqrt(17))/4, (-3+sqrt(17))/4)', '(-inf,(-3-sqrt(17))/4) U ((-3+sqrt(17))/4,inf)', '(-3-sqrt(17))/4, (-3+sqrt(17))/4'],
  '8a': ['[0,inf)'], '8b': ['(-inf,0)'], '8c': ['(-inf,0)'],
  '9': ['0', '-4'],
  '10a1': ['21', '-31'], '10a2': ['21', '-6'], '10b': ['0', '-1'],
  '10c': ['1/(3e)', '0'],
  '10d': ['(1+sqrt(3))/2*e^((sqrt(3)-2)/2)', '(1-sqrt(3))/2 * e^(-(2+sqrt(3))/2)'],
};

const ex = (n: number) => EXERCISES.find((e) => e.n === n)!;
const part = (n: number, id: string) => ex(n).parts.find((p) => p.id === id)!;
const field = (n: number, id: string, i: number) => part(n, id).fields![i];

describe('ejercicios oficiales: respuestas de alumno', () => {
  for (const e of EXERCISES) {
    for (const p of e.parts) {
      if (!p.fields) continue;
      const key = `${e.n}${p.id}`;
      it(`ej ${key}`, () => {
        const ans = STUDENT[key];
        expect(ans, 'falta respuesta de prueba ' + key).toBeDefined();
        expect(ans.length).toBe(p.fields!.length);
        p.fields!.forEach((f, i) => {
          const r = checkField(f, ans[i]);
          expect(r.ok, `${key} campo ${i}: "${ans[i]}"`).toBe(true);
        });
      });
    }
  }
  it('rechaza respuestas erróneas típicas', () => {
    expect(checkField(field(1, 'a', 3), '2').ok).toBe(false);
    expect(checkField(field(1, 'a', 0), '(-2,inf)').ok).toBe(false);         // 0 no está en el dominio
    expect(checkField(field(3, 'a', 0), '(-inf,0)').ok).toBe(false);         // -1 no está en el dominio
    expect(checkField(field(4, 'c', 3), '0, 3/5').ok).toBe(false);           // 0 no es extremo
    expect(checkField(field(4, 'c', 0), '3/5, 1').ok).toBe(false);           // 0 sí es crítico
    expect(checkField(field(4, 'a', 0), '-2, 0, 2').ok).toBe(false);         // 0 no es del dominio
    expect(checkField(field(2, 'c', 0), '(0,inf)').ok).toBe(false);
    expect(checkField(field(2, 'c', 0), '(-13/6,inf)').ok).toBe(false);      // A = -13/6 sí vale
    expect(checkField(field(7, 'a', 2), '-1, 1').ok).toBe(false);
    expect(checkField(field(8, 'a', 0), '(0,inf)').ok).toBe(false);          // a = 0 también es convexa
    expect(checkField(field(10, 'b', 0), '-1').ok).toBe(false);
    expect(checkField(field(5, '', 0), '9').ok).toBe(false);
    expect(checkField(field(10, 'c', 0), '1/3').ok).toBe(false);
  });
});

/** Comprobación numérica independiente de las soluciones oficiales */
const h = 1e-5;
const nd = (f: (x: number) => number, x: number) => (f(x + h) - f(x - h)) / (2 * h);
const nd2 = (f: (x: number) => number, x: number) => (f(x + 1e-4) - 2 * f(x) + f(x - 1e-4)) / 1e-8;
const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b), `${a} vs ${b}`).toBeLessThan(tol * Math.max(1, Math.abs(b)));
const grid = (a: number, b: number, n = 2000) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
type ListF = Extract<Field, { kind: 'list' }>;
type IntF = Extract<Field, { kind: 'interval' }>;

describe('verificación numérica: monotonía (ej. 1, 3, 4)', () => {
  for (const e of EXERCISES.filter((e) => e.block === 1)) {
    for (const p of e.parts) {
      if (!p.check || !p.fields) continue;
      const { f, d, dom } = p.check;
      it(`ej ${e.n}${p.id}: derivada, signo y extremos`, () => {
        // la derivada oficial coincide con la numérica
        for (const [a, b] of dom) for (const x of grid(a, b, 60)) if (Math.abs(x) > 1e-3) close(d(x), nd(f, x), 1e-4);
        const inc = p.fields!.find((x) => x.label === L.inc) as IntF | undefined;
        const dec = p.fields!.find((x) => x.label === L.dec) as IntF | undefined;
        const mx = p.fields!.find((x) => x.label === L.max) as ListF | undefined;
        const mn = p.fields!.find((x) => x.label === L.min) as ListF | undefined;
        if (!inc || !dec || !mx || !mn) return;
        const ext = [...mx.want, ...mn.want];
        for (const [a, b] of dom) {
          const xs = grid(a, b);
          for (const x of xs) {
            const v = d(x);
            if (Math.abs(v) < 1e-6) continue;
            expect(contains(inc.want, x), `inc en ${x}`).toBe(v > 0);
            expect(contains(dec.want, x), `dec en ${x}`).toBe(v < 0);
          }
          // cada cambio de signo de f' (con f continua) está en la lista de extremos y es del tipo correcto
          for (let i = 0; i + 1 < xs.length; i++) {
            const s0 = Math.sign(d(xs[i])), s1 = Math.sign(d(xs[i + 1]));
            if (s0 && s1 && s0 !== s1) {
              const c = (xs[i] + xs[i + 1]) / 2;
              const list = s0 > 0 ? mx.want : mn.want;
              expect(list.some((t) => Math.abs(t - c) < 0.01), `cambio de signo en ${c}`).toBe(true);
            }
          }
        }
        for (const t of mx.want) { expect(d(t - 1e-3)).toBeGreaterThan(0); expect(d(t + 1e-3)).toBeLessThan(0); }
        for (const t of mn.want) { expect(d(t - 1e-3)).toBeLessThan(0); expect(d(t + 1e-3)).toBeGreaterThan(0); }
        expect(ext.length).toBe(new Set(ext).size);
      });
    }
  }
  it('valores de los extremos', () => {
    close(16 / 7, (64 / 9) / (64 / 9 - 8 + 4), 1e-12);
    close(3 - 2 * Math.SQRT2, ((1 - Math.SQRT2) ** 2 + 1 - Math.SQRT2) / -Math.SQRT2, 1e-12);
    close(3 + 2 * Math.SQRT2, ((1 + Math.SQRT2) ** 2 + 1 + Math.SQRT2) / Math.SQRT2, 1e-12);
    close(108 / 3125, 0.6 ** 3 * 0.4 ** 2, 1e-12);
    // 1b: f' no existe en 0 (cociente incremental no acotado)
    const g = (x: number) => x + Math.cbrt(x);
    expect((g(1e-9) - g(0)) / 1e-9).toBeGreaterThan(1e2);
  });
  it('ejercicio 2 (polinomio con parámetro)', () => {
    const P = (x: number, A: number) => x ** 3 / 3 - (3 * x * x) / 2 - 4 * x + A;
    close(P(-1, 0), 13 / 6, 1e-12); close(P(4, 0), -56 / 3, 1e-12);
    // (c): hay raíz en (-inf, 0) sii A >= -13/6
    const hasNeg = (A: number) => grid(-60, -1e-9, 60000).some((x) => P(x, A) >= 0);
    for (const A of [-13 / 6 + 1e-6, -1, 0, 3]) expect(hasNeg(A), `A=${A}`).toBe(true);
    for (const A of [-13 / 6 - 1e-3, -5]) expect(hasNeg(A), `A=${A}`).toBe(false);
    // (d): hay raíz en [4, inf) sii A <= 56/3
    const hasBig = (A: number) => P(4, A) <= 0;
    expect(hasBig(56 / 3)).toBe(true); expect(hasBig(56 / 3 + 1e-6)).toBe(false);
  });
});

describe('verificación numérica: optimización (5, 6)', () => {
  it('5: perímetro mínimo con x = 9', () => {
    const p = (x: number) => 2 * (x + 4) + 2 * (81 / x + 6);
    const best = grid(0.5, 60, 200000).reduce((m, x) => (p(x) < p(m) ? x : m), 1);
    close(best, 9, 1e-3); close(p(9), 56, 1e-12);
  });
  it('6: área máxima con base 4 (equilátero)', () => {
    const A = (b: number) => { const a = (12 - b) / 2; return (b / 2) * Math.sqrt(a * a - (b * b) / 4); };
    const best = grid(0.001, 5.999, 200000).reduce((m, x) => (A(x) > A(m) ? x : m), 1);
    close(best, 4, 1e-3); close(A(4), 4 * Math.sqrt(3), 1e-12);
  });
});

describe('verificación numérica: concavidad (7, 8, 9)', () => {
  const cases: [string, (x: number) => number, [number, number][]][] = [
    ['a', (x) => (x * x + 4) / (x * x - 1), [[-5, -1.05], [-0.95, 0.95], [1.05, 5]]],
    ['b', (x) => (x * x + x) / (x - 1), [[-5, 0.95], [1.05, 6]]],
    ['c', (x) => (x - 1) / Math.sqrt(x * x + 1), [[-8, 8]]],
  ];
  for (const [id, f, dom] of cases) {
    it(`7${id}: conjuntos de convexidad e inflexión`, () => {
      const fs = part(7, id).fields!;
      const cv = (fs[0] as IntF).want, cc = (fs[1] as IntF).want, inf = (fs[2] as ListF).want;
      for (const [a, b] of dom) for (const x of grid(a, b, 400)) {
        const v = nd2(f, x);
        if (Math.abs(v) < 1e-2) continue;
        expect(contains(cv, x), `convexa en ${x}`).toBe(v > 0);
        expect(contains(cc, x), `cóncava en ${x}`).toBe(v < 0);
      }
      for (const t of inf) expect(Math.sign(nd2(f, t - 1e-2))).not.toBe(Math.sign(nd2(f, t + 1e-2)));
    });
  }
  it('7c: f\'\' oficial', () => {
    const f = (x: number) => (x - 1) / Math.sqrt(x * x + 1);
    for (const x of grid(-5, 5, 40)) close((1 - 3 * x - 2 * x * x) / (x * x + 1) ** 2.5, nd2(f, x), 1e-3);
  });
  it('8: barrido del parámetro a', () => {
    const xs = grid(-4, 4, 4001);
    for (const a of grid(-10, 10, 80)) {
      const f2 = (x: number) => 36 * x * x + 2 * a;
      const f1 = (x: number) => 12 * x ** 3 + 2 * a * x;
      const convex = xs.every((x) => f2(x) >= -1e-12);
      const infl = xs.some((x, i) => i > 0 && Math.sign(f2(xs[i - 1])) * Math.sign(f2(x)) < 0);
      const hasMax = xs.some((x, i) => i > 0 && f1(xs[i - 1]) > 0 && f1(x) < 0);
      const sets = [0, 1, 2].map((k) => (field(8, ['a', 'b', 'c'][k], 0) as IntF).want);
      expect(contains(sets[0], a), `convexa a=${a}`).toBe(convex);
      expect(contains(sets[1], a), `inflexión a=${a}`).toBe(infl);
      expect(contains(sets[2], a), `máximo a=${a}`).toBe(hasMax);
    }
  });
  it('9: única inflexión en 0 y pendiente a', () => {
    for (const a of [-4, 0, 3]) {
      const f = (x: number) => x ** 5 + x ** 4 + 4 * x ** 3 + a * x + 1;
      const xs = grid(-5, 5, 2001);
      const changes = xs.filter((x, i) => i > 0 && Math.sign(nd2(f, xs[i - 1])) * Math.sign(nd2(f, x)) < 0);
      expect(changes.length).toBe(1); expect(Math.abs(changes[0])).toBeLessThan(0.01);
      close(nd(f, 0), a, 1e-6);
    }
  });
});

describe('verificación numérica: extremos absolutos (10)', () => {
  const cases: [string, (x: number) => number, number, number][] = [
    ['a1', (x) => 2 * x ** 3 + 3 * x * x - 12 * x + 1, -4, 1],
    ['a2', (x) => 2 * x ** 3 + 3 * x * x - 12 * x + 1, -3, 2],
    ['b', (x) => x - (4 * x) / (x + 1), 0, 3],
    ['c', (x) => Math.log(x) / x ** 3, 1, 200],
    ['d', (x) => (x + 1) * Math.exp(-x * x), -30, 30],
  ];
  for (const [id, f, a, b] of cases) {
    it(`10${id}`, () => {
      const ys = grid(a, b, 400000).map(f);
      const fs = part(10, id).fields! as Extract<Field, { kind: 'number' }>[];
      close(ys.reduce((m, y) => Math.max(m, y), -Infinity), fs[0].want, 1e-6);
      close(ys.reduce((m, y) => Math.min(m, y), Infinity), fs[1].want, 1e-6);
    });
  }
});

function studentString(f: Field): string | null {
  switch (f.kind) {
    case 'interval': { const s = setStr(f.want); return /\d\.\d/.test(s) ? null : s; }
    case 'number': return f.want.toPrecision(17);
    case 'list': return f.want.length ? f.want.map((w) => w.toPrecision(17)).join(', ') : '∅';
    case 'limit': return f.want === null ? 'no existe' : f.want === Infinity ? 'inf' : f.want === -Infinity ? '-inf' : f.want.toPrecision(17);
    case 'point': return f.want === null ? '∅' : `(${f.want[0]}, ${f.want[1]})`;
    case 'choice': return String(f.want);
    case 'expr': return null;
  }
}

describe('generadores', () => {
  for (const g of GENERATORS) {
    for (const level of [1, 2, 3] as const) {
      it(`${g.id} nivel ${level}`, () => {
        for (let seed = 1; seed <= 400; seed++) {
          const p = g.gen(makeRng(seed * 7919 + level), level);
          const tag = `${g.id} L${level} seed ${seed}`;
          expect(p.fields.length).toBeGreaterThan(0);
          expect(p.steps.length).toBeGreaterThan(0);
          for (const f of p.fields) {
            if (f.kind === 'number') expect(isFinite(f.want), tag).toBe(true);
            if (f.kind === 'list') for (const w of f.want) expect(isFinite(w), tag).toBe(true);
            const s = studentString(f);
            if (s !== null) expect(checkField(f, s).ok, `${tag}: ${s}`).toBe(true);
          }
          // verificación numérica: derivadas oficiales y conjuntos de signo
          if (p.check) {
            const { f, d, d2, dom } = p.check;
            const sets = p.fields.filter((x) => x.kind === 'interval') as IntF[];
            const D = d ?? d2!;
            for (const [a, b] of dom) for (const x of grid(a, b, 50)) {
              if (d) close(d(x), nd(f, x), 1e-3);
              if (d2) close(d2(x), nd2(f, x), 2e-2);
              const v = D(x);
              if (Math.abs(v) < 1e-6) continue;
              expect(contains(sets[0].want, x), `${tag} pos en ${x}`).toBe(v > 0);
              expect(contains(sets[1].want, x), `${tag} neg en ${x}`).toBe(v < 0);
            }
          }
          // los textos no deben contener restos de plantillas mal formadas
          const txt = JSON.stringify([p.statement, p.fields.map((f) => ('wantTex' in f ? f.wantTex : ''))]);
          expect(txt, tag).not.toMatch(/undefined|NaN|\+ -|- -|\+ \+|[^0-9.]1x|\{1\}x/);
        }
      });
    }
  }
});

describe('generadores: detalles', () => {
  it('extremos absolutos: coinciden con un barrido numérico', () => {
    for (const level of [1, 2, 3] as const) for (let seed = 1; seed <= 150; seed++) {
      const p = GENERATORS.find((g) => g.id === 'absext')!.gen(makeRng(seed), level);
      const m = p.statement.es.match(/\[(-?\d+), (-?\d+)\]/)!;
      const a = +m[1], b = +m[2];
      const plot = (p.steps[p.steps.length - 1] as any).props;
      const f = plot.fns[0].f as (x: number) => number;
      const ys = grid(a, b, 20000).map(f);
      const [M, mn] = p.fields as Extract<Field, { kind: 'number' }>[];
      close(Math.max(...ys), M.want, 1e-6); close(Math.min(...ys), mn.want, 1e-6);
    }
  });
  it('optimización: el óptimo es correcto por barrido', () => {
    // nivel 3, caja: V(x) = x(L - 2x)^2 tiene máximo en L/6
    for (const L of [6, 12, 30]) {
      const V = (x: number) => x * (L - 2 * x) ** 2;
      const best = grid(0, L / 2, 100000).reduce((m, x) => (V(x) > V(m) ? x : m), 0);
      close(best, L / 6, 1e-3);
    }
  });
});

// Evita avisos por imports de tipos no usados
export type _I = Interval;
