// أدوات أنيميشن بسيطة وحتمية: كل حاجة بتتحسب من الوقت t بس (عشان الريندر يطلع مطابق كل مرة).
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = {
  linear: (x) => x,
  out: (x) => 1 - Math.pow(1 - x, 3),
  in: (x) => x * x * x,
  inOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  back: (x) => { const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
};
// تقدّم من 0 لـ 1 بين a و b
const prog = (t, a, b, e = ease.out) => e(clamp((t - a) / (b - a)));
// ظهور واختفاء ناعم: بيرجع {a: الشفافية, i: تقدم الدخول, o: تقدم الخروج}
function window_(t, a, b, fi = 0.5, fo = 0.45) {
  const i = prog(t, a, a + fi);
  const o = prog(t, b - fo, b, ease.inOut);
  return { a: Math.min(i, 1 - o), i, o, on: t >= a && t <= b };
}
const $ = (id) => document.getElementById(id);
function css(el, o) {
  if (typeof el === 'string') el = $(el);
  if (!el) return;
  if (o.opacity !== undefined) el.style.opacity = o.opacity.toFixed(4);
  const tr = [];
  if (o.base) tr.push(o.base);
  if (o.x || o.y) tr.push(`translate(${(o.x || 0).toFixed(2)}px, ${(o.y || 0).toFixed(2)}px)`);
  if (o.s !== undefined) tr.push(`scale(${o.s.toFixed(4)})`);
  if (o.r) tr.push(`rotate(${o.r.toFixed(3)}deg)`);
  el.style.transform = tr.join(' ');
  if (o.blur !== undefined) el.style.filter = o.blur > 0.05 ? `blur(${o.blur.toFixed(2)}px)` : '';
  el.style.visibility = o.opacity !== undefined && o.opacity <= 0.001 ? 'hidden' : 'visible';
}
// كتلة نص بتدخل لفوق وتخرج لفوق مع بلور خفيف
function textBlock(id, t, a, b, top) {
  const w = window_(t, a, b, 0.55, 0.45);
  const el = $(id);
  if (top !== undefined) el.style.top = top + 'px';
  css(el, { opacity: w.a, y: (1 - w.i) * 50 - w.o * 40, s: lerp(0.96, 1, w.i), blur: (1 - w.i) * 8 + w.o * 8 });
  return w;
}
// عشوائية ثابتة (seeded)
function rnd(i, k = 0) {
  const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function mixColor(c1, c2, k) {
  const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return 'rgb(' + a.map((v, i) => Math.round(lerp(v, b[i], k))).join(',') + ')';
}
