import { tx } from '../../i18n/lang';
import type { Exercise } from '../types';
import { S } from '../shared';
import { Plot } from '../../core/Plot';
import { SignTable } from '../../core/SignTable';
import { Ex5Widget, Ex6Widget } from '../widgets';

const r = String.raw;

const method = tx(
  r`**Método de optimización:** (1) dibujar y poner nombre a las variables; (2) escribir la cantidad a optimizar; (3) usar la condición (ligadura) para dejarla en **una sola variable** y anotar su dominio; (4) derivar, buscar puntos críticos y comprobar que es el máximo/mínimo **absoluto** en ese dominio.`,
  r`**Mètode d’optimització:** (1) dibuixar i posar nom a les variables; (2) escriure la quantitat a optimitzar; (3) fer servir la condició (lligam) per deixar-la en **una sola variable** i anotar-ne el domini; (4) derivar, buscar punts crítics i comprovar que és el màxim/mínim **absolut** en aquest domini.`,
);

const per = (x: number) => 2 * x + 162 / x + 20;
export const ex5: Exercise = {
  n: 5, block: 2,
  title: tx('El papel más económico', 'El paper més econòmic'),
  intro: tx(r`El área de impresión sobre un papel ha de ser de $81\ \text{cm}^2$, los márgenes superior e inferior han de ser de $3$ cm y los márgenes laterales de $2$ cm. Si el precio de una página es proporcional al perímetro, encuentra qué dimensiones del papel son más económicas.` + '\n\n' + method.es,
    r`L’àrea d’impressió sobre un paper ha de ser de $81\ \text{cm}^2$, els marges superiors i inferiors han de ser de $3$ cm i els marges laterals han de ser de $2$ cm. Si el preu d’una pàgina és proporcional al perímetre, trobeu quines dimensions del paper són més econòmiques.` + '\n\n' + method.ca),
  gens: ['optim'],
  widget: <Ex5Widget />,
  parts: [
    {
      id: '', statement: tx('', ''),
      fields: [
        { kind: 'number', label: tx('**Ancho** del papel (cm), en la dirección de los márgenes laterales de 2 cm:', '**Amplada** del paper (cm), en la direcció dels marges laterals de 2 cm:'), want: 13, wantTex: '13' },
        { kind: 'number', label: tx('**Alto** del papel (cm), en la dirección de los márgenes de 3 cm:', '**Alçada** del paper (cm), en la direcció dels marges de 3 cm:'), want: 15, wantTex: '15' },
      ],
      steps: [
        tx(r`**Variables:** la zona impresa mide $x$ de ancho e $y$ de alto (cm), con $x, y > 0$. **Condición:** $xy = 81 \Rightarrow y = \dfrac{81}{x}$.`, r`**Variables:** la zona impresa fa $x$ d’amplada i $y$ d’alçada (cm), amb $x, y > 0$. **Condició:** $xy = 81 \Rightarrow y = \dfrac{81}{x}$.`),
        tx(r`**El papel** mide $x + 2 + 2 = x + 4$ de ancho e $y + 3 + 3 = y + 6$ de alto. Su perímetro es $$p = 2(x + 4) + 2(y + 6) = 2x + 2y + 20.$$ Precio $= k \cdot p$ con $k > 0$: **minimizar el precio equivale a minimizar el perímetro**.`, r`**El paper** fa $x + 2 + 2 = x + 4$ d’amplada i $y + 3 + 3 = y + 6$ d’alçada. El seu perímetre és $$p = 2(x + 4) + 2(y + 6) = 2x + 2y + 20.$$ Preu $= k \cdot p$ amb $k > 0$: **minimitzar el preu equival a minimitzar el perímetre**.`),
        tx(r`**Una variable:** $$p(x) = 2x + \frac{162}{x} + 20, \qquad x \in (0, +\infty).$$`, r`**Una variable:** $$p(x) = 2x + \frac{162}{x} + 20, \qquad x \in (0, +\infty).$$`),
        S(tx(r`**Derivada:** $$p'(x) = 2 - \frac{162}{x^2} = \frac{2(x^2 - 81)}{x^2} = 0 \iff x^2 = 81 \iff x = 9 \quad (x > 0).$$`, r`**Derivada:** $$p'(x) = 2 - \frac{162}{x^2} = \frac{2(x^2 - 81)}{x^2} = 0 \iff x^2 = 81 \iff x = 9 \quad (x > 0).$$`),
          <SignTable crits={[{ v: 9, tex: '9' }]} rows={[{ tex: 'x^2 - 81 \\ (x>0)', f: (x) => x * x - 81 }]} result={{ tex: "p'(x)", f: (x) => 2 - 162 / (x * x) }} />),
        tx(r`$p$ **decrece** en $(0, 9)$ y **crece** en $(9, +\infty)$, así que $x = 9$ es el **mínimo absoluto** de $p$ en $(0, +\infty)$ (también $p''(x) = \frac{324}{x^3} > 0$). Entonces $y = \frac{81}{9} = 9$: la zona impresa es un cuadrado.`, r`$p$ **decreix** a $(0, 9)$ i **creix** a $(9, +\infty)$, així que $x = 9$ és el **mínim absolut** de $p$ a $(0, +\infty)$ (també $p''(x) = \frac{324}{x^3} > 0$). Aleshores $y = \frac{81}{9} = 9$: la zona impresa és un quadrat.`),
        S(tx(r`**Papel más económico:** $9 + 4 = 13$ cm de ancho por $9 + 6 = 15$ cm de alto (perímetro $56$ cm).`, r`**Paper més econòmic:** $9 + 4 = 13$ cm d’amplada per $9 + 6 = 15$ cm d’alçada (perímetre $56$ cm).`),
          <Plot xr={[0, 30]} yr={[40, 110]} fns={[{ f: (x) => (x > 0 ? per(x) : NaN), label: 'p(x)' }]} points={[{ x: 9, y: 56, color: 'var(--c2)', label: '(9, 56)' }]} height={280} />),
      ],
      check: { f: per, d: (x) => 2 - 162 / (x * x), dom: [[1, 30]] },
    },
  ],
};

const area = (b: number) => (b / 2) * Math.sqrt(36 - 6 * b);
export const ex6: Exercise = {
  n: 6, block: 2,
  title: tx('Triángulo isósceles de área máxima', 'Triangle isòsceles d’àrea màxima'),
  intro: tx(r`Encuentra las dimensiones del triángulo isósceles de área máxima y perímetro $12$ cm.`, r`Trobeu les dimensions del triangle isòsceles d’àrea màxima i perímetre $12$ cm.`),
  gens: ['optim'],
  widget: <Ex6Widget />,
  parts: [
    {
      id: '', statement: tx('', ''),
      fields: [
        { kind: 'number', label: tx('Base $b$ (el lado desigual), en cm:', 'Base $b$ (el costat desigual), en cm:'), prefixTex: 'b =', want: 4, wantTex: '4' },
        { kind: 'number', label: tx('Cada uno de los dos lados iguales $a$, en cm:', 'Cadascun dels dos costats iguals $a$, en cm:'), prefixTex: 'a =', want: 4, wantTex: '4' },
        { kind: 'number', label: tx('Área máxima (cm²):', 'Àrea màxima (cm²):'), prefixTex: 'A =', want: 4 * Math.sqrt(3), wantTex: '4\\sqrt3', tol: 1e-3 },
      ],
      steps: [
        tx(r`**Variables:** lados iguales $a$, base $b$. **Condición:** $2a + b = 12 \Rightarrow a = 6 - \dfrac{b}{2}$. Para que exista el triángulo, $b < 2a = 12 - b$, es decir, $b \in (0, 6)$.`, r`**Variables:** costats iguals $a$, base $b$. **Condició:** $2a + b = 12 \Rightarrow a = 6 - \dfrac{b}{2}$. Perquè existeixi el triangle, $b < 2a = 12 - b$, és a dir, $b \in (0, 6)$.`),
        tx(r`**Altura** (Pitágoras con media base): $$h = \sqrt{a^2 - \frac{b^2}{4}} = \sqrt{36 - 6b + \frac{b^2}{4} - \frac{b^2}{4}} = \sqrt{36 - 6b}.$$`, r`**Altura** (Pitàgores amb mitja base): $$h = \sqrt{a^2 - \frac{b^2}{4}} = \sqrt{36 - 6b + \frac{b^2}{4} - \frac{b^2}{4}} = \sqrt{36 - 6b}.$$`),
        tx(r`**Área en una variable:** $$A(b) = \frac{b \cdot h}{2} = \frac{b}{2}\sqrt{36 - 6b}, \qquad b \in (0, 6).$$`, r`**Àrea en una variable:** $$A(b) = \frac{b \cdot h}{2} = \frac{b}{2}\sqrt{36 - 6b}, \qquad b \in (0, 6).$$`),
        S(tx(r`**Derivada:** $$A'(b) = \frac12\sqrt{36 - 6b} + \frac{b}{2}\cdot\frac{-6}{2\sqrt{36 - 6b}} = \frac{(36 - 6b) - 3b}{2\sqrt{36 - 6b}} = \frac{36 - 9b}{2\sqrt{36 - 6b}}$$ $A'(b) = 0 \iff b = 4$.`, r`**Derivada:** $$A'(b) = \frac12\sqrt{36 - 6b} + \frac{b}{2}\cdot\frac{-6}{2\sqrt{36 - 6b}} = \frac{(36 - 6b) - 3b}{2\sqrt{36 - 6b}} = \frac{36 - 9b}{2\sqrt{36 - 6b}}$$ $A'(b) = 0 \iff b = 4$.`),
          <SignTable crits={[{ v: 4, tex: '4' }]} rows={[{ tex: '36 - 9b', f: (x) => 36 - 9 * x }]} result={{ tex: "A'(b)", f: (x) => (36 - 9 * x) / (2 * Math.sqrt(36 - 6 * x)) }} />),
        tx(r`$A$ crece en $(0, 4)$ y decrece en $(4, 6)$: $b = 4$ da el **máximo absoluto** en $(0, 6)$.`, r`$A$ creix a $(0, 4)$ i decreix a $(4, 6)$: $b = 4$ dona el **màxim absolut** a $(0, 6)$.`),
        S(tx(r`**Dimensiones:** $b = 4$ y $a = 6 - 2 = 4$: el triángulo es **equilátero** de lado $4$ cm. Altura $h = \sqrt{12} = 2\sqrt3$ y área $A = \frac{4 \cdot 2\sqrt3}{2} = 4\sqrt3 \approx 6{,}93\ \text{cm}^2$.`, r`**Dimensions:** $b = 4$ i $a = 6 - 2 = 4$: el triangle és **equilàter** de costat $4$ cm. Altura $h = \sqrt{12} = 2\sqrt3$ i àrea $A = \frac{4 \cdot 2\sqrt3}{2} = 4\sqrt3 \approx 6{,}93\ \text{cm}^2$.`),
          <Plot xr={[-0.5, 6.5]} yr={[-1, 8.5]} fns={[{ f: (b) => (b > 0 && b < 6 ? area(b) : NaN), label: 'A(b)' }]} points={[{ x: 4, y: 4 * Math.sqrt(3), color: 'var(--c3)', label: '(4, 4√3)' }]} height={280} />),
      ],
      check: { f: area, d: (b) => (36 - 9 * b) / (2 * Math.sqrt(36 - 6 * b)), dom: [[0.2, 5.8]] },
    },
  ],
};
