import { tx } from '../../i18n/lang';
import type { Generator, Problem } from './types';
import { polyTex } from '../../core/format';
import { Plot } from '../../core/Plot';
import type { Rng } from '../../core/random';
import { xm } from './util';

const term = (c: number, v: string) => (c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c) === 1 && v ? '' : Math.abs(c)}${v}`);

/** Nivel 1: inflexión en x = p */
function infl(rng: Rng): Problem {
  const p = rng.int(-3, 3), a = -3 * p, b = rng.int(-5, 5), c = rng.int(-5, 5);
  const f = (x: number) => x ** 3 + a * x * x + b * x + c;
  return {
    statement: tx(`Encuentra $a$ para que $f(x) = x^3 + ax^2${term(b, 'x')}${term(c, '')}$ tenga un **punto de inflexión** en $x = ${p}$.`, `Troba $a$ perquè $f(x) = x^3 + ax^2${term(b, 'x')}${term(c, '')}$ tingui un **punt d’inflexió** a $x = ${p}$.`),
    fields: [{ kind: 'number', label: tx('Valor de $a$:', 'Valor de $a$:'), prefixTex: 'a =', want: a, wantTex: String(a) }],
    steps: [
      tx(`$f'(x) = 3x^2 + 2ax${term(b, '')}$, $\\quad f''(x) = 6x + 2a$.`, `$f'(x) = 3x^2 + 2ax${term(b, '')}$, $\\quad f''(x) = 6x + 2a$.`),
      tx(`Condición necesaria: $f''(${p}) = ${6 * p} + 2a = 0 \\iff a = ${a}$.`, `Condició necessària: $f''(${p}) = ${6 * p} + 2a = 0 \\iff a = ${a}$.`),
      tx(`Con $a = ${a}$, $f''(x) = 6(${xm(p)})$ cambia de signo en $x = ${p}$: sí es un punto de inflexión.`, `Amb $a = ${a}$, $f''(x) = 6(${xm(p)})$ canvia de signe a $x = ${p}$: sí que és un punt d’inflexió.`),
      <Plot xr={[p - 3, p + 3]} yr={[f(p) - 10, f(p) + 10]} fns={[{ f, label: 'y = f(x)' }]} points={[{ x: p, y: f(p), color: 'var(--c4)', label: 'PI' }]} />,
    ],
  };
}

/** Nivel 2: extremo en x = p, y clasificarlo */
function extremum(rng: Rng): Problem {
  let a = 0, p = 1;
  do { a = rng.int(-4, 4); p = rng.pick([-2, -1, 1, 2]); } while (6 * p + 2 * a === 0);
  const k = -3 * p * p - 2 * a * p;
  const f = (x: number) => x ** 3 + a * x * x + k * x + 1;
  const f2 = 6 * p + 2 * a;
  const isMax = f2 < 0;
  return {
    statement: tx(`Encuentra $a$ para que $f(x) = x^3 + ax^2${term(k, 'x')} + 1$ tenga un **extremo relativo** en $x = ${p}$. ¿Es máximo o mínimo?`, `Troba $a$ perquè $f(x) = x^3 + ax^2${term(k, 'x')} + 1$ tingui un **extrem relatiu** a $x = ${p}$. És màxim o mínim?`),
    fields: [
      { kind: 'number', label: tx('Valor de $a$:', 'Valor de $a$:'), prefixTex: 'a =', want: a, wantTex: String(a) },
      { kind: 'choice', label: tx(`En $x = ${p}$ hay un…`, `A $x = ${p}$ hi ha un…`), options: [tx('máximo relativo', 'màxim relatiu'), tx('mínimo relativo', 'mínim relatiu')], want: isMax ? 0 : 1 },
    ],
    steps: [
      tx(`$f$ es derivable: un extremo en $x = ${p}$ exige $f'(${p}) = 0$. $\\ f'(x) = 3x^2 + 2ax${term(k, '')}$.`, `$f$ és derivable: un extrem a $x = ${p}$ exigeix $f'(${p}) = 0$. $\\ f'(x) = 3x^2 + 2ax${term(k, '')}$.`),
      tx(`$$f'(${p}) = ${3 * p * p} ${2 * p >= 0 ? '+' : '-'} ${Math.abs(2 * p)}a${term(k, '')} = 0 \\iff a = ${a}$$`, `$$f'(${p}) = ${3 * p * p} ${2 * p >= 0 ? '+' : '-'} ${Math.abs(2 * p)}a${term(k, '')} = 0 \\iff a = ${a}$$`),
      tx(`Clasificamos con la segunda derivada: $f''(x) = 6x + 2a$, $\\ f''(${p}) = ${6 * p} ${2 * a >= 0 ? '+' : '-'} ${Math.abs(2 * a)} = ${f2} ${isMax ? '< 0' : '> 0'}$ → **${isMax ? 'máximo' : 'mínimo'} relativo**.`,
        `Classifiquem amb la segona derivada: $f''(x) = 6x + 2a$, $\\ f''(${p}) = ${6 * p} ${2 * a >= 0 ? '+' : '-'} ${Math.abs(2 * a)} = ${f2} ${isMax ? '< 0' : '> 0'}$ → **${isMax ? 'màxim' : 'mínim'} relatiu**.`),
      <Plot xr={[p - 4, p + 4]} yr={[f(p) - 12, f(p) + 12]} fns={[{ f, label: `y = f(x), a = ${a}` }]} points={[{ x: p, y: f(p), color: isMax ? 'var(--c3)' : 'var(--c2)', label: isMax ? 'max' : 'min' }]} />,
    ],
  };
}

/** Nivel 3: pendiente de la tangente en el punto de inflexión (como el ejercicio 9) */
function tangentInfl(rng: Rng): Problem {
  const x0 = rng.int(-3, 3), b = -3 * x0, m = rng.int(-6, 6), c = rng.int(-4, 4);
  const a = m + 3 * x0 * x0;
  const f = (x: number) => x ** 3 + b * x * x + a * x + c;
  const y0 = f(x0);
  return {
    statement: tx(`Encuentra $a$ para que la recta tangente a $f(x) = x^3${term(b, 'x^2')} + ax${term(c, '')}$ en su punto de inflexión tenga pendiente $${m}$.`, `Troba $a$ perquè la recta tangent a $f(x) = x^3${term(b, 'x^2')} + ax${term(c, '')}$ al seu punt d’inflexió tingui pendent $${m}$.`),
    fields: [
      { kind: 'number', label: tx('Abscisa del punto de inflexión:', 'Abscissa del punt d’inflexió:'), prefixTex: 'x_0 =', want: x0, wantTex: String(x0) },
      { kind: 'number', label: tx('Valor de $a$:', 'Valor de $a$:'), prefixTex: 'a =', want: a, wantTex: String(a) },
    ],
    steps: [
      tx(`$f'(x) = 3x^2${term(2 * b, 'x')} + a$, $\\quad f''(x) = ${polyTex([6, 2 * b])}$. El parámetro $a$ no aparece en $f''$.`, `$f'(x) = 3x^2${term(2 * b, 'x')} + a$, $\\quad f''(x) = ${polyTex([6, 2 * b])}$. El paràmetre $a$ no apareix a $f''$.`),
      tx(`$f''(x) = 0 \\iff x = ${x0}$, y $f''$ cambia de signo (es lineal): **punto de inflexión en $x_0 = ${x0}$**.`, `$f''(x) = 0 \\iff x = ${x0}$, i $f''$ canvia de signe (és lineal): **punt d’inflexió a $x_0 = ${x0}$**.`),
      tx(`Pendiente de la tangente: $f'(${x0}) = ${3 * x0 * x0}${term(2 * b * x0, '')} + a = ${3 * x0 * x0 + 2 * b * x0} + a$. Imponemos $= ${m}$: $\\ a = ${a}$.`, `Pendent de la tangent: $f'(${x0}) = ${3 * x0 * x0}${term(2 * b * x0, '')} + a = ${3 * x0 * x0 + 2 * b * x0} + a$. Imposem $= ${m}$: $\\ a = ${a}$.`),
      <Plot xr={[x0 - 3, x0 + 3]} yr={[y0 - 10, y0 + 10]} fns={[{ f, label: 'y = f(x)' }, { f: (x) => y0 + m * (x - x0), dash: true, label: 'tangent' }]} points={[{ x: x0, y: y0, color: 'var(--c4)', label: 'PI' }]} />,
    ],
  };
}

export const paramGen: Generator = {
  id: 'param', block: 3, ex: [2, 8, 9],
  title: tx('Problemas con parámetro', 'Problemes amb paràmetre'),
  desc: tx('Elegir el parámetro para que haya una inflexión (1), un extremo (2) o una tangente con pendiente dada en la inflexión (3).', 'Triar el paràmetre perquè hi hagi una inflexió (1), un extrem (2) o una tangent amb pendent donat a la inflexió (3).'),
  gen: (rng, level) => (level === 1 ? infl(rng) : level === 2 ? extremum(rng) : tangentInfl(rng)),
};
