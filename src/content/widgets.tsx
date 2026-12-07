import { useState } from 'react';
import { Plot } from '../core/Plot';
import { Tex } from '../core/Tex';
import { useT } from '../i18n/lang';

const fmt = (v: number, d = 3) => (+v.toFixed(d)).toString().replace('-', '−');

function Slider({ label, min, max, step, value, onChange }: { label: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void }) {
  return (
    <div className="row gap wrap center">
      <Tex tex={label} />
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} className="slider" />
      <b>{fmt(value, 2)}</b>
    </div>
  );
}

/** Ej. 2: P(x) = x³/3 − 3x²/2 − 4x + A, el parámetro A desplaza la gráfica */
export function Ex2Widget() {
  const { lang } = useT();
  const es = lang === 'es';
  const [A, setA] = useState(0);
  const P = (x: number) => x ** 3 / 3 - (3 * x * x) / 2 - 4 * x + A;
  const max = A + 13 / 6, min = A - 56 / 3;
  return (
    <div className="widget">
      <Slider label="A =" min={-25} max={12} step={0.5} value={A} onChange={setA} />
      <Plot xr={[-5, 8]} yr={[-35, 25]} fns={[{ f: P, label: 'y = P(x)' }]}
        shadeX={[{ a: -50, b: 0, color: 'var(--c2)' }, { a: 4, b: 50, color: 'var(--c3)' }]}
        points={[{ x: -1, y: max, color: 'var(--c3)', label: 'max' }, { x: 4, y: min, color: 'var(--c2)', label: 'min' }]} />
      <div className="small center">
        <Tex tex={`P(-1) = A + \\tfrac{13}{6} \\approx ${fmt(max, 2)}`} /> {max >= 0 ? '≥ 0 ✓' : '< 0 ✗'} · {' '}
        <Tex tex={`P(4) = A - \\tfrac{56}{3} \\approx ${fmt(min, 2)}`} /> {min <= 0 ? '≤ 0 ✓' : '> 0 ✗'}
      </div>
      <p className="small muted">
        {es
          ? 'Cambiar A sube o baja la gráfica. Franja sombreada de la izquierda: x < 0 (apartado c, hace falta P(−1) ≥ 0). Franja de la derecha: x ≥ 4 (apartado d, hace falta P(4) ≤ 0).'
          : 'Canviar A puja o baixa la gràfica. Franja ombrejada de l’esquerra: x < 0 (apartat c, cal P(−1) ≥ 0). Franja de la dreta: x ≥ 4 (apartat d, cal P(4) ≤ 0).'}
      </p>
    </div>
  );
}

/** Ej. 5: hoja con zona impresa de 81 cm² y márgenes 3 (arriba/abajo) y 2 (laterales) */
export function Ex5Widget() {
  const { lang } = useT();
  const es = lang === 'es';
  const [x, setX] = useState(4);
  const y = 81 / x;
  const W = x + 4, H = y + 6;
  const per = (t: number) => 2 * t + 162 / t + 20;
  const k = 150 / Math.max(W, H, 15);
  return (
    <div className="widget">
      <Slider label="x =" min={1.5} max={30} step={0.1} value={x} onChange={setX} />
      <div className="row gap wrap center">
        <svg viewBox="0 0 170 170" style={{ width: 190, maxWidth: '45%' }}>
          <rect x={10} y={10} width={W * k} height={H * k} style={{ fill: 'var(--bg2)', stroke: 'var(--fg)', strokeWidth: 1.5 }} />
          <rect x={10 + 2 * k} y={10 + 3 * k} width={x * k} height={y * k} style={{ fill: 'var(--accent-soft)', stroke: 'var(--accent)', strokeWidth: 1.2 }} />
        </svg>
        <div className="small">
          <div>{es ? 'Zona impresa' : 'Zona impresa'}: <b>{fmt(x, 2)} × {fmt(y, 2)}</b> = 81 cm²</div>
          <div>{es ? 'Papel' : 'Paper'}: <b>{fmt(W, 2)} × {fmt(H, 2)}</b> cm</div>
          <div>{es ? 'Perímetro' : 'Perímetre'}: <b>{fmt(per(x), 2)}</b> cm</div>
        </div>
      </div>
      <Plot xr={[0, 30]} yr={[40, 120]} fns={[{ f: (t) => (t > 0 ? per(t) : NaN), label: 'p(x) = 2x + 162/x + 20' }]} points={[{ x, y: per(x), color: 'var(--c3)' }]} height={260} />
      <p className="small muted">{es ? 'Mueve x (ancho de la zona impresa) y busca el perímetro mínimo.' : 'Mou x (amplada de la zona impresa) i busca el perímetre mínim.'}</p>
    </div>
  );
}

/** Ej. 6: triángulo isósceles de perímetro 12 con base b */
export function Ex6Widget() {
  const { lang } = useT();
  const es = lang === 'es';
  const [b, setB] = useState(2);
  const a = 6 - b / 2, h = Math.sqrt(Math.max(0, 36 - 6 * b));
  const area = (t: number) => (t > 0 && t < 6 ? (t / 2) * Math.sqrt(36 - 6 * t) : NaN);
  const k = 24;
  return (
    <div className="widget">
      <Slider label="b =" min={0.1} max={5.9} step={0.05} value={b} onChange={setB} />
      <div className="row gap wrap center">
        <svg viewBox="0 0 170 160" style={{ width: 190, maxWidth: '45%' }}>
          <polygon points={`${85 - (b / 2) * k},150 ${85 + (b / 2) * k},150 85,${150 - h * k}`} style={{ fill: 'var(--accent-soft)', stroke: 'var(--accent)', strokeWidth: 1.5 }} />
          <line x1={85} x2={85} y1={150} y2={150 - h * k} style={{ stroke: 'var(--muted)', strokeDasharray: '4 3' }} />
        </svg>
        <div className="small">
          <div>{es ? 'Base' : 'Base'} b = <b>{fmt(b, 2)}</b> · {es ? 'lados iguales' : 'costats iguals'} a = <b>{fmt(a, 2)}</b></div>
          <div>{es ? 'Altura' : 'Altura'} h = <b>{fmt(h, 3)}</b></div>
          <div>{es ? 'Área' : 'Àrea'} = <b>{fmt(area(b), 3)}</b> cm²</div>
        </div>
      </div>
      <Plot xr={[-0.5, 6.5]} yr={[-1, 8.5]} fns={[{ f: area, label: 'A(b) = (b/2)·√(36 − 6b)' }]} points={[{ x: b, y: area(b), color: 'var(--c3)' }]} height={260} />
      <p className="small muted">{es ? 'Mueve la base b: el área máxima se alcanza cuando el triángulo es equilátero.' : 'Mou la base b: l’àrea màxima s’assoleix quan el triangle és equilàter.'}</p>
    </div>
  );
}

/** Ej. 8: f(x) = 3x⁴ + ax² − 7 y su segunda derivada */
export function Ex8Widget() {
  const { lang } = useT();
  const es = lang === 'es';
  const [a, setA] = useState(-6);
  const f = (x: number) => 3 * x ** 4 + a * x * x - 7;
  const f2 = (x: number) => 36 * x * x + 2 * a;
  const msg = a < 0
    ? (es ? 'a < 0: f″ cambia de signo en ±√(−a/18) → 2 puntos de inflexión; f′ se anula en 0 y ±√(−a/6) → máximo relativo en x = 0.' : 'a < 0: f″ canvia de signe a ±√(−a/18) → 2 punts d’inflexió; f′ s’anul·la a 0 i ±√(−a/6) → màxim relatiu a x = 0.')
    : (es ? 'a ≥ 0: f″ ≥ 0 en todo ℝ → f convexa, sin inflexión; único extremo: mínimo en x = 0.' : 'a ≥ 0: f″ ≥ 0 a tot ℝ → f convexa, sense inflexió; únic extrem: mínim a x = 0.');
  const pts = a < 0 ? [-1, 1].map((s) => { const x = s * Math.sqrt(-a / 18); return { x, y: f(x), color: 'var(--c4)', label: 'PI' }; }) : [];
  return (
    <div className="widget">
      <Slider label="a =" min={-12} max={8} step={0.5} value={a} onChange={setA} />
      <Plot xr={[-2.2, 2.2]} yr={[-20, 14]} fns={[{ f, label: 'y = f(x)' }, { f: f2, label: "y = f''(x)", dash: true }]} points={[...pts, { x: 0, y: -7, color: a < 0 ? 'var(--c3)' : 'var(--c2)', label: a < 0 ? 'max' : 'min' }]} />
      <p className="small muted">{msg}</p>
    </div>
  );
}
