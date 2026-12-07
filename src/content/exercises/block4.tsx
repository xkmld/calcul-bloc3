import { tx } from '../../i18n/lang';
import type { Exercise } from '../types';
import { absPart } from '../shared';
import { SignTable } from '../../core/SignTable';
import { S } from '../shared';

const r = String.raw;

const f10a = (x: number) => 2 * x ** 3 + 3 * x * x - 12 * x + 1;
const d10a = tx(
  r`$f$ es un polinomio: continua en el intervalo cerrado, así que por el **teorema de Weierstrass** tiene máximo y mínimo absolutos, y se alcanzan en un punto crítico interior o en un extremo del intervalo. $$f'(x) = 6x^2 + 6x - 12 = 6(x^2 + x - 2) = 6(x + 2)(x - 1).$$ Puntos críticos: $x = -2$ y $x = 1$.`,
  r`$f$ és un polinomi: contínua a l’interval tancat, així que pel **teorema de Weierstrass** té màxim i mínim absoluts, i s’assoleixen en un punt crític interior o en un extrem de l’interval. $$f'(x) = 6x^2 + 6x - 12 = 6(x^2 + x - 2) = 6(x + 2)(x - 1).$$ Punts crítics: $x = -2$ i $x = 1$.`,
);

const f10b = (x: number) => x - (4 * x) / (x + 1);
const f10c = (x: number) => Math.log(x) / x ** 3;
const f10d = (x: number) => (x + 1) * Math.exp(-x * x);
const S3 = Math.sqrt(3);
const xa = (-1 - S3) / 2, xb = (-1 + S3) / 2;

export const ex10: Exercise = {
  n: 10, block: 4,
  title: tx('Máximo y mínimo absolutos', 'Màxim i mínim absoluts'),
  intro: tx(r`Estudia, en cada caso, el máximo y el mínimo absoluto de $f$ en $I$ (si existen).` + '\n\n' + r`**Método (intervalo cerrado $[a, b]$ y $f$ continua):** los candidatos son los **puntos críticos dentro de $(a, b)$** y los **extremos $a$, $b$**; se evalúa $f$ en todos y se comparan. Si el intervalo no es acotado, hay que mirar también el **límite** en el infinito.`,
    r`Estudieu, en cada cas, el màxim i el mínim absolut de $f$ a $I$ (si existeixen).` + '\n\n' + r`**Mètode (interval tancat $[a, b]$ i $f$ contínua):** els candidats són els **punts crítics dins de $(a, b)$** i els **extrems $a$, $b$**; s’avalua $f$ a tots i es comparen. Si l’interval no és fitat, cal mirar també el **límit** a l’infinit.`),
  gens: ['absext'],
  parts: [
    absPart({
      id: 'a1', statement: tx(r`$f(x) = 2x^3 + 3x^2 - 12x + 1$, $\quad I = [-4, 1]$.`, r`$f(x) = 2x^3 + 3x^2 - 12x + 1$, $\quad I = [-4, 1]$.`),
      f: f10a,
      steps: [d10a, tx(r`En $I = [-4, 1]$: $x = -2$ es interior y $x = 1$ coincide con el extremo derecho.`, r`A $I = [-4, 1]$: $x = -2$ és interior i $x = 1$ coincideix amb l’extrem dret.`)],
      cands: [{ xTex: '-4', yTex: '-128 + 48 + 48 + 1 = -31' }, { xTex: '-2', yTex: '-16 + 12 + 24 + 1 = 21' }, { xTex: '1', yTex: '2 + 3 - 12 + 1 = -6' }],
      max: [{ x: -2, y: 21, xTex: '-2', yTex: '21' }], min: [{ x: -4, y: -31, xTex: '-4', yTex: '-31' }],
      plot: { xr: [-4.8, 2.8], yr: [-36, 28], shade: [-4, 1] },
    }),
    absPart({
      id: 'a2', statement: tx(r`$f(x) = 2x^3 + 3x^2 - 12x + 1$, $\quad I = [-3, 2]$.`, r`$f(x) = 2x^3 + 3x^2 - 12x + 1$, $\quad I = [-3, 2]$.`),
      f: f10a,
      steps: [d10a, tx(r`En $I = [-3, 2]$ los dos puntos críticos, $-2$ y $1$, son interiores.`, r`A $I = [-3, 2]$ els dos punts crítics, $-2$ i $1$, són interiors.`)],
      cands: [{ xTex: '-3', yTex: '-54 + 27 + 36 + 1 = 10' }, { xTex: '-2', yTex: '21' }, { xTex: '1', yTex: '-6' }, { xTex: '2', yTex: '16 + 12 - 24 + 1 = 5' }],
      max: [{ x: -2, y: 21, xTex: '-2', yTex: '21' }], min: [{ x: 1, y: -6, xTex: '1', yTex: '-6' }],
      concl: tx('Ahora los extremos absolutos coinciden con los relativos. ', 'Ara els extrems absoluts coincideixen amb els relatius. '),
      plot: { xr: [-4.8, 2.8], yr: [-36, 28], shade: [-3, 2] },
    }),
    absPart({
      id: 'b', statement: tx(r`$f(x) = x - \dfrac{4x}{x + 1}$, $\quad I = [0, 3]$.`, r`$f(x) = x - \dfrac{4x}{x + 1}$, $\quad I = [0, 3]$.`),
      f: f10b,
      steps: [
        tx(r`$f$ solo falla en $x = -1 \notin [0, 3]$: es **continua en $[0, 3]$** (Weierstrass: hay máximo y mínimo absolutos).`, r`$f$ només falla a $x = -1 \notin [0, 3]$: és **contínua a $[0, 3]$** (Weierstrass: hi ha màxim i mínim absoluts).`),
        tx(r`$\left(\frac{4x}{x + 1}\right)' = \frac{4(x + 1) - 4x}{(x + 1)^2} = \frac{4}{(x + 1)^2}$, así que $$f'(x) = 1 - \frac{4}{(x + 1)^2} = \frac{(x + 1)^2 - 4}{(x + 1)^2} = \frac{(x - 1)(x + 3)}{(x + 1)^2}.$$ Puntos críticos: $x = 1 \in [0, 3]$ y $x = -3 \notin [0, 3]$.`, r`$\left(\frac{4x}{x + 1}\right)' = \frac{4(x + 1) - 4x}{(x + 1)^2} = \frac{4}{(x + 1)^2}$, així que $$f'(x) = 1 - \frac{4}{(x + 1)^2} = \frac{(x + 1)^2 - 4}{(x + 1)^2} = \frac{(x - 1)(x + 3)}{(x + 1)^2}.$$ Punts crítics: $x = 1 \in [0, 3]$ i $x = -3 \notin [0, 3]$.`),
      ],
      cands: [{ xTex: '0', yTex: '0' }, { xTex: '1', yTex: '1 - 2 = -1' }, { xTex: '3', yTex: '3 - 3 = 0' }],
      max: [{ x: 0, y: 0, xTex: '0', yTex: '0' }, { x: 3, y: 0, xTex: '3', yTex: '0' }], min: [{ x: 1, y: -1, xTex: '1', yTex: '-1' }],
      concl: tx('El máximo se alcanza en **dos** puntos. ', 'El màxim s’assoleix en **dos** punts. '),
      plot: { xr: [-0.6, 4], yr: [-1.6, 1.2], shade: [0, 3] },
    }),
    absPart({
      id: 'c', statement: tx(r`$f(x) = \dfrac{\log x}{x^3}$, $\quad I = [1, +\infty)$. ($\log$ = logaritmo neperiano.)`, r`$f(x) = \dfrac{\log x}{x^3}$, $\quad I = [1, +\infty)$. ($\log$ = logaritme neperià.)`),
      f: f10c, tol: 1e-4,
      steps: [
        tx(r`El intervalo **no es acotado**: Weierstrass no se aplica directamente. Estudiamos la monotonía. $$f'(x) = \frac{\frac1x \cdot x^3 - \log x \cdot 3x^2}{x^6} = \frac{x^2(1 - 3\log x)}{x^6} = \frac{1 - 3\log x}{x^4}.$$`, r`L’interval **no és fitat**: Weierstrass no s’aplica directament. Estudiem la monotonia. $$f'(x) = \frac{\frac1x \cdot x^3 - \log x \cdot 3x^2}{x^6} = \frac{x^2(1 - 3\log x)}{x^6} = \frac{1 - 3\log x}{x^4}.$$`),
        S(tx(r`$f'(x) = 0 \iff \log x = \frac13 \iff x = e^{1/3} \approx 1{,}396$. $f$ **crece** en $[1, e^{1/3}]$ y **decrece** en $[e^{1/3}, +\infty)$.`, r`$f'(x) = 0 \iff \log x = \frac13 \iff x = e^{1/3} \approx 1{,}396$. $f$ **creix** a $[1, e^{1/3}]$ i **decreix** a $[e^{1/3}, +\infty)$.`),
          <SignTable crits={[{ v: Math.exp(1 / 3), tex: 'e^{1/3}' }]} rows={[{ tex: '1 - 3\\log x', f: (x) => (x > 0 ? 1 - 3 * Math.log(x) : NaN) }]} result={{ tex: "f'(x)", f: (x) => (x > 0 ? (1 - 3 * Math.log(x)) / x ** 4 : NaN) }} />),
        tx(r`**Límite en el infinito** (L'Hôpital, $\frac{\infty}{\infty}$): $\displaystyle\lim_{x \to +\infty} \frac{\log x}{x^3} = \lim_{x \to +\infty} \frac{1/x}{3x^2} = \lim_{x \to +\infty} \frac{1}{3x^3} = 0$. Además $f(x) > 0$ para $x > 1$.`, r`**Límit a l’infinit** (L'Hôpital, $\frac{\infty}{\infty}$): $\displaystyle\lim_{x \to +\infty} \frac{\log x}{x^3} = \lim_{x \to +\infty} \frac{1/x}{3x^2} = \lim_{x \to +\infty} \frac{1}{3x^3} = 0$. A més $f(x) > 0$ per a $x > 1$.`),
      ],
      cands: [{ xTex: '1', yTex: '0' }, { xTex: 'e^{1/3}', yTex: r`\frac{1/3}{e} = \frac{1}{3e} \approx 0{,}123` }, { xTex: r`x \to +\infty`, yTex: r`\to 0 \ (\text{no se alcanza / no s’assoleix})` }],
      max: [{ x: Math.exp(1 / 3), y: 1 / (3 * Math.E), xTex: 'e^{1/3}', yTex: r`\frac{1}{3e}` }], min: [{ x: 1, y: 0, xTex: '1', yTex: '0' }],
      concl: tx(r`Como $f \geq 0$ en $I$ y $f(1) = 0$, el mínimo es $0$. `, r`Com que $f \geq 0$ a $I$ i $f(1) = 0$, el mínim és $0$. `),
      plot: { xr: [0.5, 6], yr: [-0.05, 0.16], shade: [1, 100] },
    }),
    absPart({
      id: 'd', statement: tx(r`$f(x) = (x + 1)e^{-x^2}$, $\quad I = \mathbb{R}$.`, r`$f(x) = (x + 1)e^{-x^2}$, $\quad I = \mathbb{R}$.`),
      f: f10d, tol: 1e-4,
      steps: [
        tx(r`$$f'(x) = e^{-x^2} + (x + 1)e^{-x^2}(-2x) = e^{-x^2}\left(1 - 2x - 2x^2\right).$$ $f'(x) = 0 \iff 2x^2 + 2x - 1 = 0 \iff x = \dfrac{-2 \pm \sqrt{4 + 8}}{4} = \dfrac{-1 \pm \sqrt3}{2}.$`, r`$$f'(x) = e^{-x^2} + (x + 1)e^{-x^2}(-2x) = e^{-x^2}\left(1 - 2x - 2x^2\right).$$ $f'(x) = 0 \iff 2x^2 + 2x - 1 = 0 \iff x = \dfrac{-2 \pm \sqrt{4 + 8}}{4} = \dfrac{-1 \pm \sqrt3}{2}.$`),
        S(tx(r`Sean $x_1 = \frac{-1 - \sqrt3}{2} \approx -1{,}366$ y $x_2 = \frac{-1 + \sqrt3}{2} \approx 0{,}366$. $f$ decrece en $(-\infty, x_1)$, crece en $(x_1, x_2)$ y decrece en $(x_2, +\infty)$.`, r`Siguin $x_1 = \frac{-1 - \sqrt3}{2} \approx -1{,}366$ i $x_2 = \frac{-1 + \sqrt3}{2} \approx 0{,}366$. $f$ decreix a $(-\infty, x_1)$, creix a $(x_1, x_2)$ i decreix a $(x_2, +\infty)$.`),
          <SignTable crits={[{ v: xa, tex: 'x_1' }, { v: xb, tex: 'x_2' }]} rows={[{ tex: 'e^{-x^2}', f: (x) => Math.exp(-x * x) }, { tex: '1 - 2x - 2x^2', f: (x) => 1 - 2 * x - 2 * x * x }]} result={{ tex: "f'(x)", f: (x) => Math.exp(-x * x) * (1 - 2 * x - 2 * x * x) }} />),
        tx(r`**Límites:** $\displaystyle\lim_{x \to \pm\infty} (x + 1)e^{-x^2} = \lim_{x \to \pm\infty} \frac{x + 1}{e^{x^2}} = 0$ (la exponencial gana). Entonces: en $(-\infty, x_1)$ $f$ baja desde $0$ hasta $f(x_1) < 0$; en $(x_2, +\infty)$ baja desde $f(x_2) > 0$ hacia $0$. Ningún valor supera $f(x_2)$ ni queda por debajo de $f(x_1)$.`, r`**Límits:** $\displaystyle\lim_{x \to \pm\infty} (x + 1)e^{-x^2} = \lim_{x \to \pm\infty} \frac{x + 1}{e^{x^2}} = 0$ (l’exponencial guanya). Aleshores: a $(-\infty, x_1)$ $f$ baixa des de $0$ fins a $f(x_1) < 0$; a $(x_2, +\infty)$ baixa des de $f(x_2) > 0$ cap a $0$. Cap valor supera $f(x_2)$ ni queda per sota de $f(x_1)$.`),
        tx(r`**Valores** ($x_1 + 1 = \frac{1 - \sqrt3}{2}$, $\ x_1^2 = \frac{2 + \sqrt3}{2}$; $\ x_2 + 1 = \frac{1 + \sqrt3}{2}$, $\ x_2^2 = \frac{2 - \sqrt3}{2}$).`, r`**Valors** ($x_1 + 1 = \frac{1 - \sqrt3}{2}$, $\ x_1^2 = \frac{2 + \sqrt3}{2}$; $\ x_2 + 1 = \frac{1 + \sqrt3}{2}$, $\ x_2^2 = \frac{2 - \sqrt3}{2}$).`),
      ],
      cands: [
        { xTex: r`x \to -\infty`, yTex: r`\to 0` },
        { xTex: r`x_1 = \frac{-1 - \sqrt3}{2}`, yTex: r`\frac{1 - \sqrt3}{2}\, e^{-\frac{2 + \sqrt3}{2}} \approx -0{,}0566` },
        { xTex: r`x_2 = \frac{-1 + \sqrt3}{2}`, yTex: r`\frac{1 + \sqrt3}{2}\, e^{-\frac{2 - \sqrt3}{2}} \approx 1{,}1948` },
        { xTex: r`x \to +\infty`, yTex: r`\to 0` },
      ],
      max: [{ x: xb, y: f10d(xb), xTex: r`\frac{-1 + \sqrt3}{2}`, yTex: r`\frac{1 + \sqrt3}{2}\, e^{\frac{\sqrt3 - 2}{2}}` }],
      min: [{ x: xa, y: f10d(xa), xTex: r`\frac{-1 - \sqrt3}{2}`, yTex: r`\frac{1 - \sqrt3}{2}\, e^{-\frac{2 + \sqrt3}{2}}` }],
      plot: { xr: [-4, 4], yr: [-0.4, 1.5] },
    }),
  ],
};
