import { tx } from '../../i18n/lang';
import type { Exercise } from '../types';
import { I, S, monoPart, type MonoSpec } from '../shared';
import { NumberLine } from '../../core/NumberLine';
import { Ex2Widget } from '../widgets';

const r = String.raw;
const S2 = Math.SQRT2;

const intro = tx(
  r`**Método:** (1) dominio de $f$; (2) derivada $f'$ factorizada; (3) puntos críticos ($f' = 0$ o $f'$ no existe) y puntos que no están en el dominio; (4) tabla de signos de $f'$. Donde $f' > 0$, $f$ crece; donde $f' < 0$, decrece. Si $f$ es continua en $c$ y $f'$ pasa de $+$ a $-$ hay un **máximo relativo**; de $-$ a $+$, un **mínimo relativo**.`,
  r`**Mètode:** (1) domini de $f$; (2) derivada $f'$ factoritzada; (3) punts crítics ($f' = 0$ o $f'$ no existeix) i punts que no són al domini; (4) taula de signes de $f'$. On $f' > 0$, $f$ creix; on $f' < 0$, decreix. Si $f$ és contínua a $c$ i $f'$ passa de $+$ a $-$ hi ha un **màxim relatiu**; de $-$ a $+$, un **mínim relatiu**.`,
);

// ── 1a ──────────────────────────────────────────────
const f1a = (x: number) => x * x - 16 / x;
const p1a: MonoSpec = {
  id: 'a', fTex: r`x^2 - \dfrac{16}{x}`, f: f1a, d: (x) => 2 * x + 16 / (x * x), dom: [[-6, -0.3], [0.3, 6]],
  steps: [
    tx(r`**Dominio:** $\mathrm{Dom}\, f = \mathbb{R} \setminus \{0\}$ (no podemos dividir por $0$).`, r`**Domini:** $\mathrm{Dom}\, f = \mathbb{R} \setminus \{0\}$ (no podem dividir per $0$).`),
    tx(r`**Derivada:** $$f'(x) = 2x + \frac{16}{x^2} = \frac{2x^3 + 16}{x^2} = \frac{2(x^3 + 8)}{x^2} = \frac{2(x + 2)(x^2 - 2x + 4)}{x^2}$$ (usamos $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$).`, r`**Derivada:** $$f'(x) = 2x + \frac{16}{x^2} = \frac{2x^3 + 16}{x^2} = \frac{2(x^3 + 8)}{x^2} = \frac{2(x + 2)(x^2 - 2x + 4)}{x^2}$$ (fem servir $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$).`),
    tx(r`**Puntos críticos:** $f'(x) = 0 \iff x^3 = -8 \iff x = -2$. El factor $x^2 - 2x + 4$ no se anula nunca ($\Delta = 4 - 16 < 0$) y es siempre positivo; $x^2 > 0$ en el dominio. Además $x = 0$ no está en el dominio, pero **separa** intervalos.`, r`**Punts crítics:** $f'(x) = 0 \iff x^3 = -8 \iff x = -2$. El factor $x^2 - 2x + 4$ no s’anul·la mai ($\Delta = 4 - 16 < 0$) i és sempre positiu; $x^2 > 0$ al domini. A més, $x = 0$ no és al domini, però **separa** intervals.`),
  ],
  crits: [{ v: -2, tex: '-2' }, { v: 0, tex: '0' }],
  rows: [{ tex: 'x + 2', f: (x) => x + 2 }, { tex: 'x^2 - 2x + 4', f: (x) => x * x - 2 * x + 4 }, { tex: 'x^2', f: (x) => x * x }],
  inc: '(-2, 0) U (0, inf)', incTex: r`(-2, 0) \cup (0, +\infty)`,
  dec: '(-inf, -2)', decTex: r`(-\infty, -2)`,
  max: [], min: [{ x: -2, y: 12, xTex: '-2', yTex: '12' }],
  note: tx(r`$f(-2) = 4 - \frac{16}{-2} = 4 + 8 = 12$. En $x = 0$ no hay extremo: $f$ no está definida (asíntota vertical).`, r`$f(-2) = 4 - \frac{16}{-2} = 4 + 8 = 12$. A $x = 0$ no hi ha extrem: $f$ no hi està definida (asímptota vertical).`),
  plot: { xr: [-6, 6], yr: [-20, 40], vlines: [0] },
};

// ── 1b ──────────────────────────────────────────────
const p1b: MonoSpec = {
  id: 'b', fTex: r`x + \sqrt[3]{x}`, f: (x) => x + Math.cbrt(x), d: (x) => 1 + 1 / (3 * Math.cbrt(x * x)), dom: [[-4, -0.2], [0.2, 4]],
  steps: [
    tx(r`**Dominio:** la raíz cúbica existe para todo real: $\mathrm{Dom}\, f = \mathbb{R}$.`, r`**Domini:** l’arrel cúbica existeix per a tot real: $\mathrm{Dom}\, f = \mathbb{R}$.`),
    tx(r`**Derivada** ($\sqrt[3]{x} = x^{1/3}$): $$f'(x) = 1 + \frac13 x^{-2/3} = 1 + \frac{1}{3\sqrt[3]{x^2}}, \qquad x \neq 0.$$ En $x = 0$ la derivada **no existe**: $\frac{f(h) - f(0)}{h} = 1 + \frac{1}{\sqrt[3]{h^2}} \to +\infty$ (tangente vertical).`, r`**Derivada** ($\sqrt[3]{x} = x^{1/3}$): $$f'(x) = 1 + \frac13 x^{-2/3} = 1 + \frac{1}{3\sqrt[3]{x^2}}, \qquad x \neq 0.$$ A $x = 0$ la derivada **no existeix**: $\frac{f(h) - f(0)}{h} = 1 + \frac{1}{\sqrt[3]{h^2}} \to +\infty$ (tangent vertical).`),
    tx(r`**Puntos críticos:** $f'(x) = 0$ no tiene solución, porque $\sqrt[3]{x^2} > 0$ hace que $f'(x) > 1 > 0$. El único punto crítico es $x = 0$ (donde $f'$ no existe).`, r`**Punts crítics:** $f'(x) = 0$ no té solució, perquè $\sqrt[3]{x^2} > 0$ fa que $f'(x) > 1 > 0$. L’únic punt crític és $x = 0$ (on $f'$ no existeix).`),
  ],
  crits: [{ v: 0, tex: '0' }],
  rows: [{ tex: '1', f: () => 1 }, { tex: r`\frac{1}{3\sqrt[3]{x^2}}`, f: (x) => 1 / (3 * Math.cbrt(x * x)) }],
  inc: 'R', incTex: r`\mathbb{R}`, dec: '∅', decTex: r`\varnothing`,
  max: [], min: [],
  note: tx(r`$f'$ es positiva a los dos lados de $0$ y $f$ es **continua** en $0$, así que $f$ es creciente en todo $\mathbb{R}$. El punto crítico $x = 0$ **no** es un extremo (es un punto de tangente vertical).`, r`$f'$ és positiva als dos costats de $0$ i $f$ és **contínua** a $0$, així que $f$ és creixent a tot $\mathbb{R}$. El punt crític $x = 0$ **no** és un extrem (és un punt de tangent vertical).`),
  plot: { xr: [-4, 4], yr: [-5, 5] },
};

// ── 1c ──────────────────────────────────────────────
const p1c: MonoSpec = {
  id: 'c', fTex: r`\dfrac{x^2 + 2x + 1}{x^2 + 3}`, f: (x) => (x + 1) ** 2 / (x * x + 3), d: (x) => (2 * (x + 1) * (3 - x)) / (x * x + 3) ** 2, dom: [[-6, 8]],
  steps: [
    tx(r`**Dominio:** $x^2 + 3 > 0$ siempre, así que $\mathrm{Dom}\, f = \mathbb{R}$. Observamos que el numerador es $(x + 1)^2$.`, r`**Domini:** $x^2 + 3 > 0$ sempre, així que $\mathrm{Dom}\, f = \mathbb{R}$. Observem que el numerador és $(x + 1)^2$.`),
    tx(r`**Derivada** (cociente), sacando factor común $2(x + 1)$: $$f'(x) = \frac{2(x + 1)(x^2 + 3) - (x + 1)^2\, 2x}{(x^2 + 3)^2} = \frac{2(x + 1)\left[x^2 + 3 - x^2 - x\right]}{(x^2 + 3)^2} = \frac{2(x + 1)(3 - x)}{(x^2 + 3)^2}$$`, r`**Derivada** (quocient), traient factor comú $2(x + 1)$: $$f'(x) = \frac{2(x + 1)(x^2 + 3) - (x + 1)^2\, 2x}{(x^2 + 3)^2} = \frac{2(x + 1)\left[x^2 + 3 - x^2 - x\right]}{(x^2 + 3)^2} = \frac{2(x + 1)(3 - x)}{(x^2 + 3)^2}$$`),
    tx(r`**Puntos críticos:** $f'(x) = 0 \iff x = -1$ o $x = 3$. El denominador es siempre positivo.`, r`**Punts crítics:** $f'(x) = 0 \iff x = -1$ o $x = 3$. El denominador és sempre positiu.`),
  ],
  crits: [{ v: -1, tex: '-1' }, { v: 3, tex: '3' }],
  rows: [{ tex: 'x + 1', f: (x) => x + 1 }, { tex: '3 - x', f: (x) => 3 - x }, { tex: '(x^2 + 3)^2', f: (x) => (x * x + 3) ** 2 }],
  inc: '(-1, 3)', incTex: '(-1, 3)', dec: '(-inf, -1) U (3, inf)', decTex: r`(-\infty, -1) \cup (3, +\infty)`,
  max: [{ x: 3, y: 4 / 3, xTex: '3', yTex: r`\frac43` }], min: [{ x: -1, y: 0, xTex: '-1', yTex: '0' }],
  note: tx(r`Valores: $f(-1) = \frac{0}{4} = 0$, $\ f(3) = \frac{16}{12} = \frac43$. (Asíntota horizontal $y = 1$.)`, r`Valors: $f(-1) = \frac{0}{4} = 0$, $\ f(3) = \frac{16}{12} = \frac43$. (Asímptota horitzontal $y = 1$.)`),
  plot: { xr: [-8, 10], yr: [-0.4, 1.8], extra: [{ f: () => 1, dash: true, color: 'var(--muted)', width: 1.2 }] },
};

// ── 1d (y 3b) ──────────────────────────────────────
const den1d = (x: number) => x * x - 3 * x + 4;
export const spec1d = (id: string): MonoSpec => ({
  id, fTex: r`\dfrac{x^2}{x^2 - 3x + 4}`, f: (x) => (x * x) / den1d(x), d: (x) => (x * (8 - 3 * x)) / den1d(x) ** 2, dom: [[-6, 8]],
  steps: [
    tx(r`**Dominio:** el denominador $x^2 - 3x + 4$ tiene $\Delta = 9 - 16 < 0$: no se anula nunca (y es positivo). $\mathrm{Dom}\, f = \mathbb{R}$.`, r`**Domini:** el denominador $x^2 - 3x + 4$ té $\Delta = 9 - 16 < 0$: no s’anul·la mai (i és positiu). $\mathrm{Dom}\, f = \mathbb{R}$.`),
    tx(r`**Derivada** (cociente): $$f'(x) = \frac{2x(x^2 - 3x + 4) - x^2(2x - 3)}{(x^2 - 3x + 4)^2} = \frac{2x^3 - 6x^2 + 8x - 2x^3 + 3x^2}{(x^2 - 3x + 4)^2} = \frac{x(8 - 3x)}{(x^2 - 3x + 4)^2}$$`, r`**Derivada** (quocient): $$f'(x) = \frac{2x(x^2 - 3x + 4) - x^2(2x - 3)}{(x^2 - 3x + 4)^2} = \frac{2x^3 - 6x^2 + 8x - 2x^3 + 3x^2}{(x^2 - 3x + 4)^2} = \frac{x(8 - 3x)}{(x^2 - 3x + 4)^2}$$`),
    tx(r`**Puntos críticos:** $f'(x) = 0 \iff x = 0$ o $x = \frac83$.`, r`**Punts crítics:** $f'(x) = 0 \iff x = 0$ o $x = \frac83$.`),
  ],
  crits: [{ v: 0, tex: '0' }, { v: 8 / 3, tex: r`\frac83` }],
  rows: [{ tex: 'x', f: (x) => x }, { tex: '8 - 3x', f: (x) => 8 - 3 * x }, { tex: '(x^2 - 3x + 4)^2', f: (x) => den1d(x) ** 2 }],
  inc: '(0, 8/3)', incTex: r`\left(0, \tfrac83\right)`, dec: '(-inf, 0) U (8/3, inf)', decTex: r`(-\infty, 0) \cup \left(\tfrac83, +\infty\right)`,
  max: [{ x: 8 / 3, y: 16 / 7, xTex: r`\frac83`, yTex: r`\frac{16}{7}` }], min: [{ x: 0, y: 0, xTex: '0', yTex: '0' }],
  note: tx(r`Valores: $f(0) = 0$ y $$f\left(\tfrac83\right) = \frac{64/9}{64/9 - 8 + 4} = \frac{64/9}{28/9} = \frac{64}{28} = \frac{16}{7}.$$`, r`Valors: $f(0) = 0$ i $$f\left(\tfrac83\right) = \frac{64/9}{64/9 - 8 + 4} = \frac{64/9}{28/9} = \frac{64}{28} = \frac{16}{7}.$$`),
  plot: { xr: [-6, 10], yr: [-0.4, 2.8], extra: [{ f: () => 1, dash: true, color: 'var(--muted)', width: 1.2 }] },
});

export const ex1: Exercise = {
  n: 1, block: 1,
  title: tx('Crecimiento y extremos (I)', 'Creixement i extrems (I)'),
  intro: tx(r`Encuentra los intervalos de crecimiento, de decrecimiento y los extremos relativos de las funciones:` + '\n\n' + intro.es, r`Trobeu els intervals de creixement, de decreixement i els extrems relatius de les funcions:` + '\n\n' + intro.ca),
  gens: ['mono'],
  parts: [monoPart(p1a), monoPart(p1b), monoPart(p1c), monoPart(spec1d('d'))],
};

// ── 2 ───────────────────────────────────────────────
const P0 = (x: number) => x ** 3 / 3 - (3 * x * x) / 2 - 4 * x;
export const ex2: Exercise = {
  n: 2, block: 1,
  title: tx('Polinomio con parámetro $A$', 'Polinomi amb paràmetre $A$'),
  intro: tx(r`Consideramos la función polinómica $P(x) = \dfrac{x^3}{3} - \dfrac{3x^2}{2} - 4x + A$, donde $A$ es un parámetro.`, r`Considerem la funció polinòmica $P(x) = \dfrac{x^3}{3} - \dfrac{3x^2}{2} - 4x + A$, on $A$ és un paràmetre.`),
  gens: ['mono', 'param'],
  widget: <Ex2Widget />,
  parts: [
    {
      id: 'a',
      statement: tx('Encuentra los intervalos de crecimiento y de decrecimiento de $P$.', 'Trobeu els intervals de creixement i de decreixement de la funció $P$.'),
      fields: [
        { kind: 'interval', label: tx('Crecimiento (intervalos abiertos):', 'Creixement (intervals oberts):'), want: I('(-inf,-1) U (4,inf)') },
        { kind: 'interval', label: tx('Decrecimiento (intervalos abiertos):', 'Decreixement (intervals oberts):'), want: I('(-1,4)') },
      ],
      steps: [
        tx(r`$P$ es un polinomio: dominio $\mathbb{R}$ y derivable en todo punto. El parámetro $A$ es una constante: **desaparece al derivar**. $$P'(x) = x^2 - 3x - 4 = (x + 1)(x - 4)$$`, r`$P$ és un polinomi: domini $\mathbb{R}$ i derivable a tot punt. El paràmetre $A$ és una constant: **desapareix en derivar**. $$P'(x) = x^2 - 3x - 4 = (x + 1)(x - 4)$$`),
        tx(r`Puntos críticos: $x = -1$ y $x = 4$. Una parábola con coeficiente principal positivo es **negativa entre las raíces** y positiva fuera.`, r`Punts crítics: $x = -1$ i $x = 4$. Una paràbola amb coeficient principal positiu és **negativa entre les arrels** i positiva fora.`),
        tx(r`$$\begin{array}{c|ccccc} x & (-\infty, -1) & -1 & (-1, 4) & 4 & (4, +\infty) \\ \hline P'(x) & + & 0 & - & 0 & + \\ P & \nearrow & & \searrow & & \nearrow \end{array}$$ **Crece** en $(-\infty, -1) \cup (4, +\infty)$ y **decrece** en $(-1, 4)$, sea cual sea $A$.`, r`$$\begin{array}{c|ccccc} x & (-\infty, -1) & -1 & (-1, 4) & 4 & (4, +\infty) \\ \hline P'(x) & + & 0 & - & 0 & + \\ P & \nearrow & & \searrow & & \nearrow \end{array}$$ **Creix** a $(-\infty, -1) \cup (4, +\infty)$ i **decreix** a $(-1, 4)$, sigui quin sigui $A$.`),
      ],
    },
    {
      id: 'b',
      statement: tx('Determina los extremos relativos.', 'Determineu els extrems relatius.'),
      fields: [
        { kind: 'number', label: tx('Abscisa del **máximo** relativo:', 'Abscissa del **màxim** relatiu:'), prefixTex: 'x =', want: -1, wantTex: '-1' },
        { kind: 'number', label: tx('Valor del máximo (escribe solo el número que se suma a $A$):', 'Valor del màxim (escriu només el nombre que se suma a $A$):'), prefixTex: 'P(-1) = A +', want: 13 / 6, wantTex: r`\frac{13}{6}` },
        { kind: 'number', label: tx('Abscisa del **mínimo** relativo:', 'Abscissa del **mínim** relatiu:'), prefixTex: 'x =', want: 4, wantTex: '4' },
        { kind: 'number', label: tx('Valor del mínimo (lo que se suma a $A$):', 'Valor del mínim (el que se suma a $A$):'), prefixTex: 'P(4) = A +', want: -56 / 3, wantTex: r`-\frac{56}{3}` },
      ],
      steps: [
        tx(r`Por la tabla de (a): en $x = -1$, $P'$ pasa de $+$ a $-$ → **máximo relativo**; en $x = 4$ pasa de $-$ a $+$ → **mínimo relativo**.`, r`Per la taula de (a): a $x = -1$, $P'$ passa de $+$ a $-$ → **màxim relatiu**; a $x = 4$ passa de $-$ a $+$ → **mínim relatiu**.`),
        tx(r`$$P(-1) = -\frac13 - \frac32 + 4 + A = \frac{-2 - 9 + 24}{6} + A = A + \frac{13}{6}$$`, r`$$P(-1) = -\frac13 - \frac32 + 4 + A = \frac{-2 - 9 + 24}{6} + A = A + \frac{13}{6}$$`),
        tx(r`$$P(4) = \frac{64}{3} - 24 - 16 + A = \frac{64 - 120}{3} + A = A - \frac{56}{3}$$`, r`$$P(4) = \frac{64}{3} - 24 - 16 + A = \frac{64 - 120}{3} + A = A - \frac{56}{3}$$`),
        tx(r`**Máximo relativo** en $\left(-1,\ A + \frac{13}{6}\right)$ y **mínimo relativo** en $\left(4,\ A - \frac{56}{3}\right)$. Cambiar $A$ solo **desplaza la gráfica verticalmente** (mueve el deslizador de arriba).`, r`**Màxim relatiu** a $\left(-1,\ A + \frac{13}{6}\right)$ i **mínim relatiu** a $\left(4,\ A - \frac{56}{3}\right)$. Canviar $A$ només **desplaça la gràfica verticalment** (mou el lliscador de dalt).`),
      ],
    },
    {
      id: 'c',
      statement: tx(r`¿Para qué valores de $A$ podemos asegurar que la ecuación $P(x) = 0$ tiene como mínimo una solución en el intervalo $(-\infty, 0)$?`, r`Per a quins valors de $A$ podem assegurar que l’equació $P(x) = 0$ té com a mínim una solució a l’interval $(-\infty, 0)$?`),
      fields: [{ kind: 'interval', label: tx('Valores de $A$:', 'Valors de $A$:'), want: I('[-13/6, inf)') }],
      steps: [
        tx(r`Estudiamos los valores que toma $P$ en $(-\infty, 0)$. Por (a): $P$ **crece** en $(-\infty, -1]$ y **decrece** en $[-1, 0)$, así que su valor más grande en $(-\infty, 0)$ es el máximo $P(-1) = A + \frac{13}{6}$.`, r`Estudiem els valors que pren $P$ a $(-\infty, 0)$. Per (a): $P$ **creix** a $(-\infty, -1]$ i **decreix** a $[-1, 0)$, així que el seu valor més gran a $(-\infty, 0)$ és el màxim $P(-1) = A + \frac{13}{6}$.`),
        tx(r`Además $\displaystyle\lim_{x \to -\infty} P(x) = -\infty$ (manda $\frac{x^3}{3}$). Como $P$ es continua, en $(-\infty, -1]$ toma **todos** los valores de $(-\infty,\ A + \frac{13}{6}]$ (teorema de los valores intermedios / Bolzano).`, r`A més $\displaystyle\lim_{x \to -\infty} P(x) = -\infty$ (mana $\frac{x^3}{3}$). Com que $P$ és contínua, a $(-\infty, -1]$ pren **tots** els valors de $(-\infty,\ A + \frac{13}{6}]$ (teorema dels valors intermedis / Bolzano).`),
        tx(r`Por tanto $0$ es un valor de $P$ en $(-\infty, 0)$ si y solo si el máximo es $\geq 0$: $$A + \frac{13}{6} \geq 0 \iff A \geq -\frac{13}{6}.$$ Si $A < -\frac{13}{6}$, entonces $P(x) \le P(-1) < 0$ en todo $(-\infty, 0)$ y no hay solución.`, r`Per tant $0$ és un valor de $P$ a $(-\infty, 0)$ si i només si el màxim és $\geq 0$: $$A + \frac{13}{6} \geq 0 \iff A \geq -\frac{13}{6}.$$ Si $A < -\frac{13}{6}$, aleshores $P(x) \le P(-1) < 0$ a tot $(-\infty, 0)$ i no hi ha solució.`),
        tx(r`**Nota:** si solo usamos Bolzano con $P(0) = A$ y $P(-\infty) = -\infty$ obtenemos la condición suficiente $A > 0$, pero no todos los valores: para $-\frac{13}{6} \le A \le 0$ también hay solución (en $x = -1$ cuando $A = -\frac{13}{6}$). **Respuesta:** $A \in \left[-\frac{13}{6}, +\infty\right)$.`, r`**Nota:** si només fem servir Bolzano amb $P(0) = A$ i $P(-\infty) = -\infty$ obtenim la condició suficient $A > 0$, però no tots els valors: per a $-\frac{13}{6} \le A \le 0$ també hi ha solució (a $x = -1$ quan $A = -\frac{13}{6}$). **Resposta:** $A \in \left[-\frac{13}{6}, +\infty\right)$.`),
        <NumberLine set={I('[-13/6, inf)')} labels={{ [String(-13 / 6)]: '−13/6' }} />,
      ],
    },
    {
      id: 'd',
      statement: tx(r`¿Para qué valores de $A$ la ecuación $P(x) = 0$ tiene una solución en el intervalo $[4, \infty)$?`, r`Per a quins valors de $A$ l’equació $P(x) = 0$ té una solució a l’interval $[4, \infty)$?`),
      fields: [{ kind: 'interval', label: tx('Valores de $A$:', 'Valors de $A$:'), want: I('(-inf, 56/3]') }],
      steps: [
        tx(r`En $[4, +\infty)$, $P$ es **estrictamente creciente** (por (a)), parte de su mínimo $P(4) = A - \frac{56}{3}$ y $\displaystyle\lim_{x \to +\infty} P(x) = +\infty$.`, r`A $[4, +\infty)$, $P$ és **estrictament creixent** (per (a)), parteix del seu mínim $P(4) = A - \frac{56}{3}$ i $\displaystyle\lim_{x \to +\infty} P(x) = +\infty$.`),
        tx(r`Al ser continua, toma exactamente los valores de $\left[A - \frac{56}{3}, +\infty\right)$, cada uno **una sola vez** (es inyectiva por ser estrictamente creciente).`, r`Com que és contínua, pren exactament els valors de $\left[A - \frac{56}{3}, +\infty\right)$, cadascun **una sola vegada** (és injectiva per ser estrictament creixent).`),
        tx(r`$0$ está en ese conjunto $\iff A - \frac{56}{3} \le 0 \iff A \le \frac{56}{3}$. En ese caso la solución en $[4, \infty)$ es **única**.`, r`$0$ és en aquest conjunt $\iff A - \frac{56}{3} \le 0 \iff A \le \frac{56}{3}$. En aquest cas la solució a $[4, \infty)$ és **única**.`),
        <NumberLine set={I('(-inf, 56/3]')} labels={{ [String(56 / 3)]: '56/3' }} />,
      ],
      check: { f: P0, d: (x) => x * x - 3 * x - 4, dom: [[-5, 7]] },
    },
  ],
};

// ── 3 ───────────────────────────────────────────────
const f3a = (x: number) => (x * x + 4) / (x * x - 1);
const p3a: MonoSpec = {
  id: 'a', fTex: r`\dfrac{x^2 + 4}{x^2 - 1}`, f: f3a, d: (x) => (-10 * x) / (x * x - 1) ** 2, dom: [[-5, -1.2], [-0.8, 0.8], [1.2, 5]],
  steps: [
    tx(r`**Dominio:** $x^2 - 1 = 0 \iff x = \pm 1$. $\ \mathrm{Dom}\, f = \mathbb{R} \setminus \{-1, 1\}$.`, r`**Domini:** $x^2 - 1 = 0 \iff x = \pm 1$. $\ \mathrm{Dom}\, f = \mathbb{R} \setminus \{-1, 1\}$.`),
    tx(r`**Derivada** (cociente): $$f'(x) = \frac{2x(x^2 - 1) - (x^2 + 4)\,2x}{(x^2 - 1)^2} = \frac{2x\left[x^2 - 1 - x^2 - 4\right]}{(x^2 - 1)^2} = \frac{-10x}{(x^2 - 1)^2}$$`, r`**Derivada** (quocient): $$f'(x) = \frac{2x(x^2 - 1) - (x^2 + 4)\,2x}{(x^2 - 1)^2} = \frac{2x\left[x^2 - 1 - x^2 - 4\right]}{(x^2 - 1)^2} = \frac{-10x}{(x^2 - 1)^2}$$`),
    tx(r`**Puntos críticos:** $f'(x) = 0 \iff x = 0$. El denominador es positivo en el dominio, así que el signo de $f'$ es el de $-10x$. Los puntos $x = \pm 1$ no están en el dominio pero separan intervalos.`, r`**Punts crítics:** $f'(x) = 0 \iff x = 0$. El denominador és positiu al domini, així que el signe de $f'$ és el de $-10x$. Els punts $x = \pm 1$ no són al domini però separen intervals.`),
  ],
  crits: [{ v: -1, tex: '-1' }, { v: 0, tex: '0' }, { v: 1, tex: '1' }],
  rows: [{ tex: '-10x', f: (x) => -10 * x }, { tex: '(x^2 - 1)^2', f: (x) => (x * x - 1) ** 2 }],
  inc: '(-inf, -1) U (-1, 0)', incTex: r`(-\infty, -1) \cup (-1, 0)`, dec: '(0, 1) U (1, inf)', decTex: r`(0, 1) \cup (1, +\infty)`,
  max: [{ x: 0, y: -4, xTex: '0', yTex: '-4' }], min: [],
  note: tx(r`$f(0) = \frac{4}{-1} = -4$. El máximo relativo es **negativo**: es "relativo" (local); en $(-\infty, -1)$ y $(1, +\infty)$ la función toma valores mayores.`, r`$f(0) = \frac{4}{-1} = -4$. El màxim relatiu és **negatiu**: és "relatiu" (local); a $(-\infty, -1)$ i $(1, +\infty)$ la funció pren valors més grans.`),
  plot: { xr: [-5, 5], yr: [-14, 14], vlines: [-1, 1], extra: [{ f: () => 1, dash: true, color: 'var(--muted)', width: 1.2 }] },
};

const p3b = spec1d('b');
p3b.steps = [tx(r`Es **la misma función que el ejercicio 1d)**. Repetimos el estudio.`, r`És **la mateixa funció que l’exercici 1d)**. Repetim l’estudi.`), ...p3b.steps];

const p3c: MonoSpec = {
  id: 'c', fTex: r`e^{-x}(x^2 - 2x + 1)`, f: (x) => Math.exp(-x) * (x - 1) ** 2, d: (x) => Math.exp(-x) * (x - 1) * (3 - x), dom: [[-2, 8]],
  steps: [
    tx(r`**Dominio:** $\mathbb{R}$. Observamos que $x^2 - 2x + 1 = (x - 1)^2$, así que $f(x) = e^{-x}(x - 1)^2 \geq 0$.`, r`**Domini:** $\mathbb{R}$. Observem que $x^2 - 2x + 1 = (x - 1)^2$, així que $f(x) = e^{-x}(x - 1)^2 \geq 0$.`),
    tx(r`**Derivada** (producto; $(e^{-x})' = -e^{-x}$): $$f'(x) = -e^{-x}(x - 1)^2 + e^{-x}\,2(x - 1) = e^{-x}(x - 1)\left[-(x - 1) + 2\right] = e^{-x}(x - 1)(3 - x)$$`, r`**Derivada** (producte; $(e^{-x})' = -e^{-x}$): $$f'(x) = -e^{-x}(x - 1)^2 + e^{-x}\,2(x - 1) = e^{-x}(x - 1)\left[-(x - 1) + 2\right] = e^{-x}(x - 1)(3 - x)$$`),
    tx(r`**Puntos críticos:** $e^{-x} > 0$ siempre, así que $f'(x) = 0 \iff x = 1$ o $x = 3$.`, r`**Punts crítics:** $e^{-x} > 0$ sempre, així que $f'(x) = 0 \iff x = 1$ o $x = 3$.`),
  ],
  crits: [{ v: 1, tex: '1' }, { v: 3, tex: '3' }],
  rows: [{ tex: 'e^{-x}', f: (x) => Math.exp(-x) }, { tex: 'x - 1', f: (x) => x - 1 }, { tex: '3 - x', f: (x) => 3 - x }],
  inc: '(1, 3)', incTex: '(1, 3)', dec: '(-inf, 1) U (3, inf)', decTex: r`(-\infty, 1) \cup (3, +\infty)`,
  max: [{ x: 3, y: 4 * Math.exp(-3), xTex: '3', yTex: r`\frac{4}{e^3}` }], min: [{ x: 1, y: 0, xTex: '1', yTex: '0' }],
  note: tx(r`Valores: $f(1) = 0$ y $f(3) = 4e^{-3} \approx 0{,}199$.`, r`Valors: $f(1) = 0$ i $f(3) = 4e^{-3} \approx 0{,}199$.`),
  plot: { xr: [-0.6, 8], yr: [-0.3, 1.6] },
};

export const ex3: Exercise = {
  n: 3, block: 1,
  title: tx('Crecimiento y extremos (II)', 'Creixement i extrems (II)'),
  intro: tx(r`Encuentra los intervalos de crecimiento, de decrecimiento y los extremos relativos de las funciones:`, r`Trobeu els intervals de creixement, de decreixement i els extrems relatius de les funcions:`),
  gens: ['mono'],
  parts: [monoPart(p3a), monoPart(p3b), monoPart(p3c)],
};

// ── 4 ───────────────────────────────────────────────
const p4a: MonoSpec = {
  id: 'a', fTex: r`x^2 + \dfrac{16}{x^2}`, f: (x) => x * x + 16 / (x * x), d: (x) => 2 * x - 32 / x ** 3, dom: [[-6, -0.5], [0.5, 6]],
  critPts: { v: [-2, 2], tex: '-2,\\ 2' },
  steps: [
    tx(r`**Dominio:** $\mathbb{R} \setminus \{0\}$.`, r`**Domini:** $\mathbb{R} \setminus \{0\}$.`),
    tx(r`**Derivada:** $$f'(x) = 2x - \frac{32}{x^3} = \frac{2x^4 - 32}{x^3} = \frac{2(x^4 - 16)}{x^3} = \frac{2(x - 2)(x + 2)(x^2 + 4)}{x^3}$$`, r`**Derivada:** $$f'(x) = 2x - \frac{32}{x^3} = \frac{2x^4 - 32}{x^3} = \frac{2(x^4 - 16)}{x^3} = \frac{2(x - 2)(x + 2)(x^2 + 4)}{x^3}$$`),
    tx(r`**Puntos críticos:** $f'(x) = 0 \iff x^4 = 16 \iff x = \pm 2$ ($x^2 + 4 > 0$). $f'$ existe en todo el dominio, así que **los puntos críticos son $x = -2$ y $x = 2$**. ($x = 0$ no es crítico: no está en el dominio.)`, r`**Punts crítics:** $f'(x) = 0 \iff x^4 = 16 \iff x = \pm 2$ ($x^2 + 4 > 0$). $f'$ existeix a tot el domini, així que **els punts crítics són $x = -2$ i $x = 2$**. ($x = 0$ no és crític: no és al domini.)`),
  ],
  crits: [{ v: -2, tex: '-2' }, { v: 0, tex: '0' }, { v: 2, tex: '2' }],
  rows: [{ tex: 'x + 2', f: (x) => x + 2 }, { tex: 'x - 2', f: (x) => x - 2 }, { tex: 'x^2 + 4', f: (x) => x * x + 4 }, { tex: 'x^3', f: (x) => x ** 3 }],
  inc: '(-2, 0) U (2, inf)', incTex: r`(-2, 0) \cup (2, +\infty)`, dec: '(-inf, -2) U (0, 2)', decTex: r`(-\infty, -2) \cup (0, 2)`,
  max: [], min: [{ x: -2, y: 8, xTex: '-2', yTex: '8' }, { x: 2, y: 8, xTex: '2', yTex: '8' }],
  note: tx(r`$f(\pm 2) = 4 + \frac{16}{4} = 8$. La función es **par** ($f(-x) = f(x)$): la gráfica es simétrica respecto del eje $OY$. Por la desigualdad $a^2 + b^2 \ge 2ab$: $x^2 + \frac{16}{x^2} \ge 8$, así que $8$ es incluso el mínimo absoluto.`, r`$f(\pm 2) = 4 + \frac{16}{4} = 8$. La funció és **parell** ($f(-x) = f(x)$): la gràfica és simètrica respecte de l’eix $OY$. Per la desigualtat $a^2 + b^2 \ge 2ab$: $x^2 + \frac{16}{x^2} \ge 8$, així que $8$ és fins i tot el mínim absolut.`),
  plot: { xr: [-6, 6], yr: [-2, 30], vlines: [0] },
};

const f4b = (x: number) => (x * x + x) / (x - 1);
const p4b: MonoSpec = {
  id: 'b', fTex: r`\dfrac{x^2 + x}{x - 1}`, f: f4b, d: (x) => (x * x - 2 * x - 1) / (x - 1) ** 2, dom: [[-5, 0.8], [1.2, 6]],
  critPts: { v: [1 - S2, 1 + S2], tex: r`1 - \sqrt2,\ 1 + \sqrt2` },
  steps: [
    tx(r`**Dominio:** $\mathbb{R} \setminus \{1\}$.`, r`**Domini:** $\mathbb{R} \setminus \{1\}$.`),
    tx(r`**Derivada** (cociente): $$f'(x) = \frac{(2x + 1)(x - 1) - (x^2 + x)}{(x - 1)^2} = \frac{2x^2 - x - 1 - x^2 - x}{(x - 1)^2} = \frac{x^2 - 2x - 1}{(x - 1)^2}$$`, r`**Derivada** (quocient): $$f'(x) = \frac{(2x + 1)(x - 1) - (x^2 + x)}{(x - 1)^2} = \frac{2x^2 - x - 1 - x^2 - x}{(x - 1)^2} = \frac{x^2 - 2x - 1}{(x - 1)^2}$$`),
    tx(r`**Puntos críticos:** $x^2 - 2x - 1 = 0 \iff x = \frac{2 \pm \sqrt{4 + 4}}{2} = 1 \pm \sqrt2$. Es decir, $x_1 = 1 - \sqrt2 \approx -0{,}414$ y $x_2 = 1 + \sqrt2 \approx 2{,}414$.`, r`**Punts crítics:** $x^2 - 2x - 1 = 0 \iff x = \frac{2 \pm \sqrt{4 + 4}}{2} = 1 \pm \sqrt2$. És a dir, $x_1 = 1 - \sqrt2 \approx -0{,}414$ i $x_2 = 1 + \sqrt2 \approx 2{,}414$.`),
    tx(r`**Truco para los valores:** dividiendo, $x^2 + x = (x - 1)(x + 2) + 2$, así que $f(x) = x + 2 + \dfrac{2}{x - 1}$. Entonces $$f(1 - \sqrt2) = 3 - \sqrt2 + \frac{2}{-\sqrt2} = 3 - 2\sqrt2, \qquad f(1 + \sqrt2) = 3 + \sqrt2 + \frac{2}{\sqrt2} = 3 + 2\sqrt2.$$`, r`**Truc per als valors:** dividint, $x^2 + x = (x - 1)(x + 2) + 2$, així que $f(x) = x + 2 + \dfrac{2}{x - 1}$. Aleshores $$f(1 - \sqrt2) = 3 - \sqrt2 + \frac{2}{-\sqrt2} = 3 - 2\sqrt2, \qquad f(1 + \sqrt2) = 3 + \sqrt2 + \frac{2}{\sqrt2} = 3 + 2\sqrt2.$$`),
  ],
  crits: [{ v: 1 - S2, tex: r`1 - \sqrt2` }, { v: 1, tex: '1' }, { v: 1 + S2, tex: r`1 + \sqrt2` }],
  rows: [{ tex: r`x - (1 - \sqrt2)`, f: (x) => x - 1 + S2 }, { tex: r`x - (1 + \sqrt2)`, f: (x) => x - 1 - S2 }, { tex: '(x - 1)^2', f: (x) => (x - 1) ** 2 }],
  inc: '(-inf, 1-sqrt(2)) U (1+sqrt(2), inf)', incTex: r`(-\infty, 1 - \sqrt2) \cup (1 + \sqrt2, +\infty)`,
  dec: '(1-sqrt(2), 1) U (1, 1+sqrt(2))', decTex: r`(1 - \sqrt2, 1) \cup (1, 1 + \sqrt2)`,
  max: [{ x: 1 - S2, y: 3 - 2 * S2, xTex: r`1 - \sqrt2`, yTex: r`3 - 2\sqrt2` }], min: [{ x: 1 + S2, y: 3 + 2 * S2, xTex: r`1 + \sqrt2`, yTex: r`3 + 2\sqrt2` }],
  note: tx(r`¡El máximo relativo ($\approx 0{,}17$) es **menor** que el mínimo relativo ($\approx 5{,}83$)! No hay contradicción: están en ramas distintas, separadas por la asíntota $x = 1$. (Asíntota oblicua $y = x + 2$, a trazos.)`, r`El màxim relatiu ($\approx 0{,}17$) és **més petit** que el mínim relatiu ($\approx 5{,}83$)! No hi ha contradicció: són en branques diferents, separades per l’asímptota $x = 1$. (Asímptota obliqua $y = x + 2$, a traços.)`),
  plot: { xr: [-6, 8], yr: [-10, 18], vlines: [1], extra: [{ f: (x) => x + 2, dash: true, color: 'var(--muted)', width: 1.2 }] },
};

const p4c: MonoSpec = {
  id: 'c', fTex: r`x^3(1 - x)^2`, f: (x) => x ** 3 * (1 - x) ** 2, d: (x) => x * x * (1 - x) * (3 - 5 * x), dom: [[-2, 2]],
  critPts: { v: [0, 3 / 5, 1], tex: r`0,\ \frac35,\ 1` },
  steps: [
    tx(r`**Dominio:** $\mathbb{R}$ (polinomio).`, r`**Domini:** $\mathbb{R}$ (polinomi).`),
    tx(r`**Derivada** (producto), sacando factor común $x^2(1 - x)$: $$f'(x) = 3x^2(1 - x)^2 + x^3 \cdot 2(1 - x)(-1) = x^2(1 - x)\left[3(1 - x) - 2x\right] = x^2(1 - x)(3 - 5x)$$`, r`**Derivada** (producte), traient factor comú $x^2(1 - x)$: $$f'(x) = 3x^2(1 - x)^2 + x^3 \cdot 2(1 - x)(-1) = x^2(1 - x)\left[3(1 - x) - 2x\right] = x^2(1 - x)(3 - 5x)$$`),
    tx(r`**Puntos críticos:** $x = 0$, $x = \frac35$ y $x = 1$. Ojo: el factor $x^2$ **no cambia de signo** en $0$.`, r`**Punts crítics:** $x = 0$, $x = \frac35$ i $x = 1$. Compte: el factor $x^2$ **no canvia de signe** a $0$.`),
  ],
  crits: [{ v: 0, tex: '0' }, { v: 0.6, tex: r`\frac35` }, { v: 1, tex: '1' }],
  rows: [{ tex: 'x^2', f: (x) => x * x }, { tex: '1 - x', f: (x) => 1 - x }, { tex: '3 - 5x', f: (x) => 3 - 5 * x }],
  inc: '(-inf, 3/5) U (1, inf)', incTex: r`\left(-\infty, \tfrac35\right) \cup (1, +\infty)`, dec: '(3/5, 1)', decTex: r`\left(\tfrac35, 1\right)`,
  max: [{ x: 0.6, y: 108 / 3125, xTex: r`\frac35`, yTex: r`\frac{108}{3125}` }], min: [{ x: 1, y: 0, xTex: '1', yTex: '0' }],
  note: tx(r`$f\left(\frac35\right) = \frac{27}{125} \cdot \frac{4}{25} = \frac{108}{3125} \approx 0{,}035$, $\ f(1) = 0$. En $x = 0$ hay un punto crítico que **no es extremo**: $f'$ es positiva a ambos lados (tangente horizontal pero la función sigue creciendo). Como $f$ es continua y crece a ambos lados de $0$, también crece "a través" de $0$: por eso escribimos $\left(-\infty, \frac35\right)$ entero.`, r`$f\left(\frac35\right) = \frac{27}{125} \cdot \frac{4}{25} = \frac{108}{3125} \approx 0{,}035$, $\ f(1) = 0$. A $x = 0$ hi ha un punt crític que **no és extrem**: $f'$ és positiva als dos costats (tangent horitzontal però la funció continua creixent). Com que $f$ és contínua i creix als dos costats de $0$, també creix "a través" de $0$: per això escrivim $\left(-\infty, \frac35\right)$ sencer.`),
  plot: { xr: [-0.5, 1.4], yr: [-0.08, 0.1] },
};

const p4d: MonoSpec = {
  id: 'd', fTex: r`\left(\dfrac{x - 2}{x + 2}\right)^3`, f: (x) => ((x - 2) / (x + 2)) ** 3, d: (x) => (12 * (x - 2) ** 2) / (x + 2) ** 4, dom: [[-8, -2.5], [-1.5, 8]],
  critPts: { v: [2], tex: '2' },
  steps: [
    tx(r`**Dominio:** $\mathbb{R} \setminus \{-2\}$.`, r`**Domini:** $\mathbb{R} \setminus \{-2\}$.`),
    tx(r`**Derivada** (regla de la cadena): $$f'(x) = 3\left(\frac{x - 2}{x + 2}\right)^2 \cdot \frac{(x + 2) - (x - 2)}{(x + 2)^2} = 3\,\frac{(x - 2)^2}{(x + 2)^2} \cdot \frac{4}{(x + 2)^2} = \frac{12(x - 2)^2}{(x + 2)^4}$$`, r`**Derivada** (regla de la cadena): $$f'(x) = 3\left(\frac{x - 2}{x + 2}\right)^2 \cdot \frac{(x + 2) - (x - 2)}{(x + 2)^2} = 3\,\frac{(x - 2)^2}{(x + 2)^2} \cdot \frac{4}{(x + 2)^2} = \frac{12(x - 2)^2}{(x + 2)^4}$$`),
    tx(r`**Puntos críticos:** $f'(x) = 0 \iff x = 2$. Pero $f'(x) \geq 0$ en todo el dominio (cuadrado entre potencia cuarta): **no cambia de signo**.`, r`**Punts crítics:** $f'(x) = 0 \iff x = 2$. Però $f'(x) \geq 0$ a tot el domini (quadrat entre potència quarta): **no canvia de signe**.`),
  ],
  crits: [{ v: -2, tex: '-2' }, { v: 2, tex: '2' }],
  rows: [{ tex: '12(x - 2)^2', f: (x) => 12 * (x - 2) ** 2 }, { tex: '(x + 2)^4', f: (x) => (x + 2) ** 4 }],
  inc: '(-inf, -2) U (-2, inf)', incTex: r`(-\infty, -2) \cup (-2, +\infty)`, dec: '∅', decTex: r`\varnothing`,
  max: [], min: [],
  note: tx(r`El único punto crítico, $x = 2$ (con $f(2) = 0$), **no es extremo**: tangente horizontal y la función sigue creciendo. No hay extremos locales. Ojo: **no** podemos decir que $f$ crece en $\mathbb{R} \setminus \{-2\}$ "de golpe": $f(-3) = 125 > f(0) = -1$. Crece en cada intervalo por separado.`, r`L’únic punt crític, $x = 2$ (amb $f(2) = 0$), **no és extrem**: tangent horitzontal i la funció continua creixent. No hi ha extrems locals. Compte: **no** podem dir que $f$ creix a $\mathbb{R} \setminus \{-2\}$ "de cop": $f(-3) = 125 > f(0) = -1$. Creix a cada interval per separat.`),
  plot: { xr: [-10, 10], yr: [-8, 8], vlines: [-2], extra: [{ f: () => 1, dash: true, color: 'var(--muted)', width: 1.2 }] },
};

export const ex4: Exercise = {
  n: 4, block: 1,
  title: tx('Puntos críticos y extremos locales', 'Punts crítics i extrems locals'),
  intro: tx(r`Encuentra los puntos críticos y los extremos locales de las funciones. (Un **punto crítico** es un punto del dominio donde $f'(x) = 0$ o $f'$ no existe.)`, r`Trobeu els punts crítics i els extrems locals de les funcions. (Un **punt crític** és un punt del domini on $f'(x) = 0$ o $f'$ no existeix.)`),
  gens: ['mono'],
  parts: [monoPart(p4a), monoPart(p4b), monoPart(p4c), monoPart(p4d)],
};
