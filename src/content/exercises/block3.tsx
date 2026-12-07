import { tx } from '../../i18n/lang';
import type { Exercise } from '../types';
import { I, S, concPart, convexNote, type ConcSpec } from '../shared';
import { Plot } from '../../core/Plot';
import { NumberLine } from '../../core/NumberLine';
import { Ex8Widget } from '../widgets';

const r = String.raw;
const dec = (v: number, d = 3) => v.toFixed(d).replace('.', '{,}');

// ── 7a ──────────────────────────────────────────────
const p7a: ConcSpec = {
  id: 'a', fTex: r`\dfrac{x^2 + 4}{x^2 - 1}`, f: (x) => (x * x + 4) / (x * x - 1), d2: (x) => (10 * (3 * x * x + 1)) / (x * x - 1) ** 3,
  steps: [
    tx(r`**Dominio:** $\mathbb{R} \setminus \{-1, 1\}$. Del ejercicio 3a: $f'(x) = \dfrac{-10x}{(x^2 - 1)^2}$.`, r`**Domini:** $\mathbb{R} \setminus \{-1, 1\}$. De l’exercici 3a: $f'(x) = \dfrac{-10x}{(x^2 - 1)^2}$.`),
    tx(r`**Segunda derivada** (cociente; la derivada de $(x^2 - 1)^2$ es $2(x^2 - 1)\cdot 2x$): $$f''(x) = \frac{-10(x^2 - 1)^2 + 10x \cdot 2(x^2 - 1)\, 2x}{(x^2 - 1)^4} = \frac{(x^2 - 1)\left[-10(x^2 - 1) + 40x^2\right]}{(x^2 - 1)^4} = \frac{10(3x^2 + 1)}{(x^2 - 1)^3}$$`, r`**Segona derivada** (quocient; la derivada de $(x^2 - 1)^2$ és $2(x^2 - 1)\cdot 2x$): $$f''(x) = \frac{-10(x^2 - 1)^2 + 10x \cdot 2(x^2 - 1)\, 2x}{(x^2 - 1)^4} = \frac{(x^2 - 1)\left[-10(x^2 - 1) + 40x^2\right]}{(x^2 - 1)^4} = \frac{10(3x^2 + 1)}{(x^2 - 1)^3}$$`),
    tx(r`$f''(x) \neq 0$ siempre ($3x^2 + 1 > 0$). Su signo es el de $(x^2 - 1)^3 = (x - 1)^3(x + 1)^3$, que cambia en $x = \pm 1$ (fuera del dominio).`, r`$f''(x) \neq 0$ sempre ($3x^2 + 1 > 0$). El seu signe és el de $(x^2 - 1)^3 = (x - 1)^3(x + 1)^3$, que canvia a $x = \pm 1$ (fora del domini).`),
  ],
  crits: [{ v: -1, tex: '-1' }, { v: 1, tex: '1' }],
  rows: [{ tex: '10(3x^2 + 1)', f: (x) => 10 * (3 * x * x + 1) }, { tex: '(x + 1)^3', f: (x) => (x + 1) ** 3 }, { tex: '(x - 1)^3', f: (x) => (x - 1) ** 3 }],
  convex: '(-inf,-1) U (1,inf)', convexTex: r`(-\infty, -1) \cup (1, +\infty)`, concave: '(-1, 1)', concaveTex: '(-1, 1)',
  infl: [],
  note: tx(r`La curvatura cambia en $x = \pm 1$, pero **no** son puntos de inflexión: no pertenecen al dominio (son asíntotas verticales).`, r`La curvatura canvia a $x = \pm 1$, però **no** són punts d’inflexió: no pertanyen al domini (són asímptotes verticals).`),
  plot: { xr: [-5, 5], yr: [-14, 14], vlines: [-1, 1] },
};

// ── 7b ──────────────────────────────────────────────
const p7b: ConcSpec = {
  id: 'b', fTex: r`\dfrac{x^2 + x}{x - 1}`, f: (x) => (x * x + x) / (x - 1), d2: (x) => 4 / (x - 1) ** 3,
  steps: [
    tx(r`**Dominio:** $\mathbb{R} \setminus \{1\}$. Dividiendo: $f(x) = x + 2 + \dfrac{2}{x - 1}$ (así se deriva mucho más fácil).`, r`**Domini:** $\mathbb{R} \setminus \{1\}$. Dividint: $f(x) = x + 2 + \dfrac{2}{x - 1}$ (així es deriva molt més fàcilment).`),
    tx(r`$$f'(x) = 1 - \frac{2}{(x - 1)^2}, \qquad f''(x) = \frac{4}{(x - 1)^3}.$$ (Coincide con el 4b: $1 - \frac{2}{(x-1)^2} = \frac{x^2 - 2x - 1}{(x - 1)^2}$.)`, r`$$f'(x) = 1 - \frac{2}{(x - 1)^2}, \qquad f''(x) = \frac{4}{(x - 1)^3}.$$ (Coincideix amb el 4b: $1 - \frac{2}{(x-1)^2} = \frac{x^2 - 2x - 1}{(x - 1)^2}$.)`),
    tx(r`$f''$ no se anula nunca; su signo es el de $(x - 1)^3$, es decir, el de $x - 1$.`, r`$f''$ no s’anul·la mai; el seu signe és el de $(x - 1)^3$, és a dir, el de $x - 1$.`),
  ],
  crits: [{ v: 1, tex: '1' }],
  rows: [{ tex: '4', f: () => 4 }, { tex: '(x - 1)^3', f: (x) => (x - 1) ** 3 }],
  convex: '(1, inf)', convexTex: r`(1, +\infty)`, concave: '(-inf, 1)', concaveTex: r`(-\infty, 1)`,
  infl: [],
  note: tx(r`En $x = 1$ cambia la curvatura pero no está en el dominio: **no hay inflexión**. Cuadra con el 4b: el máximo relativo está en la rama cóncava y el mínimo en la convexa.`, r`A $x = 1$ canvia la curvatura però no és al domini: **no hi ha inflexió**. Quadra amb el 4b: el màxim relatiu és a la branca còncava i el mínim a la convexa.`),
  plot: { xr: [-6, 8], yr: [-10, 18], vlines: [1], extra: [{ f: (x) => x + 2, dash: true, color: 'var(--muted)', width: 1.2 }] },
};

// ── 7c ──────────────────────────────────────────────
const S17 = Math.sqrt(17);
const x1 = (-3 - S17) / 4, x2 = (-3 + S17) / 4;
const f7c = (x: number) => (x - 1) / Math.sqrt(x * x + 1);
const p7c: ConcSpec = {
  id: 'c', fTex: r`\dfrac{x - 1}{\sqrt{x^2 + 1}}`, f: f7c, d2: (x) => (1 - 3 * x - 2 * x * x) / (x * x + 1) ** 2.5,
  steps: [
    tx(r`**Dominio:** $x^2 + 1 > 0$ siempre: $\mathbb{R}$.`, r`**Domini:** $x^2 + 1 > 0$ sempre: $\mathbb{R}$.`),
    tx(r`**Primera derivada** (cociente; $(\sqrt{x^2 + 1})' = \frac{x}{\sqrt{x^2 + 1}}$), multiplicando arriba y abajo por $\sqrt{x^2 + 1}$: $$f'(x) = \frac{\sqrt{x^2 + 1} - (x - 1)\frac{x}{\sqrt{x^2 + 1}}}{x^2 + 1} = \frac{(x^2 + 1) - x^2 + x}{(x^2 + 1)^{3/2}} = \frac{x + 1}{(x^2 + 1)^{3/2}}$$`, r`**Primera derivada** (quocient; $(\sqrt{x^2 + 1})' = \frac{x}{\sqrt{x^2 + 1}}$), multiplicant a dalt i a baix per $\sqrt{x^2 + 1}$: $$f'(x) = \frac{\sqrt{x^2 + 1} - (x - 1)\frac{x}{\sqrt{x^2 + 1}}}{x^2 + 1} = \frac{(x^2 + 1) - x^2 + x}{(x^2 + 1)^{3/2}} = \frac{x + 1}{(x^2 + 1)^{3/2}}$$`),
    tx(r`**Segunda derivada** ($\left[(x^2 + 1)^{3/2}\right]' = \frac32 (x^2 + 1)^{1/2}\, 2x = 3x\sqrt{x^2 + 1}$): $$f''(x) = \frac{(x^2 + 1)^{3/2} - (x + 1)\, 3x\sqrt{x^2 + 1}}{(x^2 + 1)^3} = \frac{(x^2 + 1) - 3x^2 - 3x}{(x^2 + 1)^{5/2}} = \frac{1 - 3x - 2x^2}{(x^2 + 1)^{5/2}}$$`, r`**Segona derivada** ($\left[(x^2 + 1)^{3/2}\right]' = \frac32 (x^2 + 1)^{1/2}\, 2x = 3x\sqrt{x^2 + 1}$): $$f''(x) = \frac{(x^2 + 1)^{3/2} - (x + 1)\, 3x\sqrt{x^2 + 1}}{(x^2 + 1)^3} = \frac{(x^2 + 1) - 3x^2 - 3x}{(x^2 + 1)^{5/2}} = \frac{1 - 3x - 2x^2}{(x^2 + 1)^{5/2}}$$`),
    tx(r`**Ceros de $f''$:** $2x^2 + 3x - 1 = 0 \iff x = \dfrac{-3 \pm \sqrt{9 + 8}}{4} = \dfrac{-3 \pm \sqrt{17}}{4}$, es decir, $x_1 \approx ${dec(x1)}$ y $x_2 \approx ${dec(x2)}$. El denominador es positivo, y $1 - 3x - 2x^2$ es una parábola hacia abajo: **positiva entre las raíces**.`,
      r`**Zeros de $f''$:** $2x^2 + 3x - 1 = 0 \iff x = \dfrac{-3 \pm \sqrt{9 + 8}}{4} = \dfrac{-3 \pm \sqrt{17}}{4}$, és a dir, $x_1 \approx ${dec(x1)}$ i $x_2 \approx ${dec(x2)}$. El denominador és positiu, i $1 - 3x - 2x^2$ és una paràbola cap avall: **positiva entre les arrels**.`),
  ],
  crits: [{ v: x1, tex: 'x_1' }, { v: x2, tex: 'x_2' }],
  rows: [{ tex: '1 - 3x - 2x^2', f: (x) => 1 - 3 * x - 2 * x * x }, { tex: '(x^2 + 1)^{5/2}', f: (x) => (x * x + 1) ** 2.5 }],
  convex: '((-3-sqrt(17))/4, (-3+sqrt(17))/4)', convexTex: r`\left(\tfrac{-3 - \sqrt{17}}{4}, \tfrac{-3 + \sqrt{17}}{4}\right)`,
  concave: '(-inf, (-3-sqrt(17))/4) U ((-3+sqrt(17))/4, inf)', concaveTex: r`\left(-\infty, \tfrac{-3 - \sqrt{17}}{4}\right) \cup \left(\tfrac{-3 + \sqrt{17}}{4}, +\infty\right)`,
  infl: [
    { x: x1, y: f7c(x1), xTex: r`\tfrac{-3 - \sqrt{17}}{4}`, yTex: `${dec(f7c(x1))}\\ldots` },
    { x: x2, y: f7c(x2), xTex: r`\tfrac{-3 + \sqrt{17}}{4}`, yTex: `${dec(f7c(x2))}\\ldots` },
  ],
  note: tx(r`$f$ es continua en $x_1$ y $x_2$ y $f''$ cambia de signo: son **puntos de inflexión** (ordenadas aproximadas). Asíntotas horizontales $y = 1$ ($+\infty$) e $y = -1$ ($-\infty$).`, r`$f$ és contínua a $x_1$ i $x_2$ i $f''$ canvia de signe: són **punts d’inflexió** (ordenades aproximades). Asímptotes horitzontals $y = 1$ ($+\infty$) i $y = -1$ ($-\infty$).`),
  plot: { xr: [-7, 7], yr: [-1.8, 1.4], extra: [{ f: () => 1, dash: true, color: 'var(--muted)', width: 1.2 }, { f: () => -1, dash: true, color: 'var(--muted)', width: 1.2 }] },
};

export const ex7: Exercise = {
  n: 7, block: 3,
  title: tx('Concavidad, convexidad e inflexión', 'Concavitat, convexitat i inflexió'),
  intro: tx(r`Determina los intervalos de concavidad, de convexidad y los puntos de inflexión de:`, r`Determineu els intervals de concavitat, de convexitat i els punts d’inflexió de:`),
  gens: ['conc'],
  parts: [concPart(p7a), concPart(p7b), concPart(p7c)],
};

// ── 8 ───────────────────────────────────────────────
export const ex8: Exercise = {
  n: 8, block: 3,
  title: tx('$3x^4 + ax^2 - 7$ según $a$', '$3x^4 + ax^2 - 7$ segons $a$'),
  intro: tx(r`Considera la función $f(x) = 3x^4 + ax^2 - 7$, $x \in \mathbb{R}$, donde $a$ es un parámetro real.` + '\n\n' + r`Derivadas: $$f'(x) = 12x^3 + 2ax = 2x(6x^2 + a), \qquad f''(x) = 36x^2 + 2a.$$`, r`Considereu la funció $f(x) = 3x^4 + ax^2 - 7$, $x \in \mathbb{R}$, on $a$ és un paràmetre real.` + '\n\n' + r`Derivades: $$f'(x) = 12x^3 + 2ax = 2x(6x^2 + a), \qquad f''(x) = 36x^2 + 2a.$$`),
  gens: ['param', 'conc'],
  widget: <Ex8Widget />,
  parts: [
    {
      id: 'a',
      statement: tx('Encuentra los valores del parámetro $a$ para que $f$ sea convexa.', 'Trobeu els valors del paràmetre $a$ perquè $f$ sigui convexa.'),
      fields: [{ kind: 'interval', label: tx('Valores de $a$:', 'Valors de $a$:'), want: I('[0, inf)') }],
      steps: [
        convexNote,
        tx(r`$f$ es convexa en todo $\mathbb{R}$ si $f''(x) \geq 0$ para todo $x$ (anulándose como mucho en puntos aislados). $f''(x) = 36x^2 + 2a$ es una parábola con **mínimo en $x = 0$**, donde vale $f''(0) = 2a$.`, r`$f$ és convexa a tot $\mathbb{R}$ si $f''(x) \geq 0$ per a tot $x$ (anul·lant-se com a molt en punts aïllats). $f''(x) = 36x^2 + 2a$ és una paràbola amb **mínim a $x = 0$**, on val $f''(0) = 2a$.`),
        tx(r`Si $a > 0$: $f'' \geq 2a > 0$ ✓. Si $a = 0$: $f'' = 36x^2 \geq 0$, solo se anula en $x = 0$ ✓ ($f = 3x^4 - 7$ es convexa). Si $a < 0$: $f''(0) = 2a < 0$ y $f$ es cóncava cerca de $0$ ✗.`, r`Si $a > 0$: $f'' \geq 2a > 0$ ✓. Si $a = 0$: $f'' = 36x^2 \geq 0$, només s’anul·la a $x = 0$ ✓ ($f = 3x^4 - 7$ és convexa). Si $a < 0$: $f''(0) = 2a < 0$ i $f$ és còncava a prop de $0$ ✗.`),
        S(tx(r`**Respuesta:** $a \geq 0$, es decir, $a \in [0, +\infty)$.`, r`**Resposta:** $a \geq 0$, és a dir, $a \in [0, +\infty)$.`), <NumberLine set={I('[0, inf)')} />),
      ],
    },
    {
      id: 'b',
      statement: tx('Encuentra los valores de $a$ para que $f$ tenga al menos un punto de inflexión.', 'Trobeu els valors de $a$ perquè $f$ tingui almenys un punt d’inflexió.'),
      fields: [{ kind: 'interval', label: tx('Valores de $a$:', 'Valors de $a$:'), want: I('(-inf, 0)') }],
      steps: [
        tx(r`Hace falta que $f''$ **cambie de signo**. $f''(x) = 0 \iff x^2 = -\dfrac{a}{18}$.`, r`Cal que $f''$ **canviï de signe**. $f''(x) = 0 \iff x^2 = -\dfrac{a}{18}$.`),
        tx(r`Si $a \geq 0$, por (a) $f'' \geq 0$ siempre: no cambia de signo, no hay inflexión (con $a = 0$, $f''(0) = 0$ pero **no** hay inflexión en $0$).`, r`Si $a \geq 0$, per (a) $f'' \geq 0$ sempre: no canvia de signe, no hi ha inflexió (amb $a = 0$, $f''(0) = 0$ però **no** hi ha inflexió a $0$).`),
        tx(r`Si $a < 0$: $f''$ tiene dos raíces simples $x = \pm\sqrt{-a/18}$ y es negativa entre ellas y positiva fuera: **dos puntos de inflexión**.`, r`Si $a < 0$: $f''$ té dues arrels simples $x = \pm\sqrt{-a/18}$ i és negativa entre elles i positiva fora: **dos punts d’inflexió**.`),
        S(tx(r`**Respuesta:** $a < 0$, es decir, $a \in (-\infty, 0)$.`, r`**Resposta:** $a < 0$, és a dir, $a \in (-\infty, 0)$.`), <NumberLine set={I('(-inf, 0)')} />),
      ],
    },
    {
      id: 'c',
      statement: tx('Encuentra los valores de $a$ tales que $f$ tenga un máximo relativo.', 'Trobeu els valors de $a$ tals que $f$ tingui un màxim relatiu.'),
      fields: [{ kind: 'interval', label: tx('Valores de $a$:', 'Valors de $a$:'), want: I('(-inf, 0)') }],
      steps: [
        tx(r`Puntos críticos: $f'(x) = 2x(6x^2 + a) = 0 \iff x = 0$ o $x^2 = -\dfrac{a}{6}$.`, r`Punts crítics: $f'(x) = 2x(6x^2 + a) = 0 \iff x = 0$ o $x^2 = -\dfrac{a}{6}$.`),
        tx(r`Si $a \geq 0$: el único punto crítico es $x = 0$, y $6x^2 + a \geq 0$ hace que $f'$ tenga el signo de $x$: $-$ antes de $0$, $+$ después → **mínimo**. No hay máximo relativo.`, r`Si $a \geq 0$: l’únic punt crític és $x = 0$, i $6x^2 + a \geq 0$ fa que $f'$ tingui el signe de $x$: $-$ abans de $0$, $+$ després → **mínim**. No hi ha màxim relatiu.`),
        tx(r`Si $a < 0$: hay tres puntos críticos, $0$ y $\pm\sqrt{-a/6}$. En $x = 0$: $f''(0) = 2a < 0$ → **máximo relativo** (los otros dos son mínimos).`, r`Si $a < 0$: hi ha tres punts crítics, $0$ i $\pm\sqrt{-a/6}$. A $x = 0$: $f''(0) = 2a < 0$ → **màxim relatiu** (els altres dos són mínims).`),
        S(tx(r`**Respuesta:** $a < 0$. (Mueve el deslizador de arriba para verlo.)`, r`**Resposta:** $a < 0$. (Mou el lliscador de dalt per veure-ho.)`), <NumberLine set={I('(-inf, 0)')} />),
      ],
    },
  ],
};

// ── 9 ───────────────────────────────────────────────
const f9 = (x: number) => x ** 5 + x ** 4 + 4 * x ** 3 - 4 * x + 1;
export const ex9: Exercise = {
  n: 9, block: 3,
  title: tx('Tangente en el punto de inflexión', 'Tangent al punt d’inflexió'),
  intro: tx(r`Encuentra los valores del parámetro $a$ para que la recta tangente a la gráfica de $f(x) = x^5 + x^4 + 4x^3 + ax + 1$ en los puntos de inflexión tenga pendiente $-4$.`, r`Trobeu els valors del paràmetre $a$ per tal que la recta tangent a la gràfica de la funció $f(x) = x^5 + x^4 + 4x^3 + ax + 1$ en els punts d’inflexió tingui pendent $-4$.`),
  gens: ['param'],
  parts: [
    {
      id: '', statement: tx('', ''),
      fields: [
        { kind: 'list', label: tx('Abscisas de los puntos de inflexión:', 'Abscisses dels punts d’inflexió:'), want: [0], wantTex: '0' },
        { kind: 'number', label: tx('Valor de $a$:', 'Valor de $a$:'), prefixTex: 'a =', want: -4, wantTex: '-4' },
      ],
      steps: [
        tx(r`El término $ax$ desaparece en la segunda derivada, así que **los puntos de inflexión no dependen de $a$**: $$f'(x) = 5x^4 + 4x^3 + 12x^2 + a, \qquad f''(x) = 20x^3 + 12x^2 + 24x = 4x(5x^2 + 3x + 6).$$`, r`El terme $ax$ desapareix a la segona derivada, així que **els punts d’inflexió no depenen de $a$**: $$f'(x) = 5x^4 + 4x^3 + 12x^2 + a, \qquad f''(x) = 20x^3 + 12x^2 + 24x = 4x(5x^2 + 3x + 6).$$`),
        tx(r`$5x^2 + 3x + 6$ tiene $\Delta = 9 - 120 < 0$: es siempre **positivo**. Así que $f''$ tiene el signo de $x$: cambia de signo **solo en $x = 0$**. Único punto de inflexión: $x = 0$ (punto $(0, 1)$).`, r`$5x^2 + 3x + 6$ té $\Delta = 9 - 120 < 0$: és sempre **positiu**. Així que $f''$ té el signe de $x$: canvia de signe **només a $x = 0$**. Únic punt d’inflexió: $x = 0$ (punt $(0, 1)$).`),
        tx(r`La pendiente de la tangente en $x = 0$ es $f'(0) = a$. Imponemos $f'(0) = -4$: $$a = -4.$$`, r`El pendent de la tangent a $x = 0$ és $f'(0) = a$. Imposem $f'(0) = -4$: $$a = -4.$$`),
        S(tx(r`Con $a = -4$: $f(x) = x^5 + x^4 + 4x^3 - 4x + 1$ y la tangente en el punto de inflexión es $y = 1 - 4x$ (la curva **cruza** la tangente, como pasa siempre en una inflexión).`, r`Amb $a = -4$: $f(x) = x^5 + x^4 + 4x^3 - 4x + 1$ i la tangent al punt d’inflexió és $y = 1 - 4x$ (la corba **travessa** la tangent, com passa sempre en una inflexió).`),
          <Plot xr={[-2, 2]} yr={[-6, 8]} fns={[{ f: f9, label: 'y = f(x), a = −4' }, { f: (x) => 1 - 4 * x, label: 'y = 1 − 4x', dash: true }]} points={[{ x: 0, y: 1, color: 'var(--c4)', label: 'PI (0, 1)' }]} />),
      ],
      check: { f: f9, d: (x) => 5 * x ** 4 + 4 * x ** 3 + 12 * x * x - 4, dom: [[-2, 2]] },
    },
  ],
};
