// =====================================================================
//  التايم لاين الكامل للإعلان — كل التوقيتات بالثواني.
//  عشان تعدّل نص: عدّله في index.html. عشان تعدّل توقيت: عدّل الأرقام هنا.
// =====================================================================
const DURATION = 45;
const FPS = 30;

const back = $('back').getContext('2d');
const fx = $('fx').getContext('2d');
const SKIN = '#F4C7A1', HOT_SKIN = '#E5463A';
const headSkins = Array.from(document.querySelectorAll('#headG .skin'));
const sideLen = { sideR: 623, sideB: 620, sideL: 623 };

function bgs(t) {
  css('bg1', { opacity: 1 - prog(t, 4.6, 5.4, ease.inOut) });
  css('bg2', { opacity: Math.min(prog(t, 4.6, 5.4, ease.inOut), 1 - prog(t, 13.7, 14.4, ease.inOut)) });
  css('bg3', { opacity: Math.min(prog(t, 13.7, 14.4, ease.inOut), 1 - prog(t, 25.8, 26.5, ease.inOut)) });
  css('bg4', { opacity: Math.min(prog(t, 25.8, 26.5, ease.inOut), 1 - prog(t, 32.5, 33.4, ease.inOut)) });
  css('bg5', { opacity: prog(t, 32.5, 33.4, ease.inOut) });
}

// ---------------------------------------------------------------------
// المشهد 1 (0 → 5): الهوك — شخصية بتاكل فلفل حار
// ---------------------------------------------------------------------
function scene1(t) {
  const show = 1 - prog(t, 4.5, 5.2, ease.inOut);
  css('s1', { opacity: show });
  textBlock('t1', t, 0.15, 4.9, 250);
  if (show <= 0) { css('ignite', { opacity: 0 }); return; }

  // حركة الإيد بالفلفل
  let hx, hy, rot;
  const goIn = prog(t, 0.05, 0.9, ease.inOut);
  const goOut = prog(t, 1.2, 1.8, ease.inOut);
  const drop = prog(t, 2.7, 3.5, ease.in);
  hx = lerp(lerp(880, 735, goIn), 905, goOut);
  hy = lerp(lerp(1540, 1125, goIn), 1580, goOut);
  hx = lerp(hx, 1010, drop); hy = lerp(hy, 2150, drop);
  rot = lerp(lerp(-14, 0, goIn), -10, goOut);
  $('chili').setAttribute('transform', `translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${rot.toFixed(2)})`);
  $('arm').setAttribute('d', `M${(hx + 30).toFixed(1)} ${(hy + 20).toFixed(1)} Q ${(hx + 120).toFixed(1)} ${(hy + 300).toFixed(1)} 1010 2060`);
  // القطمة: طرف الفلفلة بيختفي
  $('biteRect').setAttribute('x', t < 1.02 ? -260 : -118);

  // البُق
  const open1 = prog(t, 0.55, 0.95) * (1 - prog(t, 0.98, 1.1));
  const hotOpen = prog(t, 1.95, 2.35, ease.back);
  const chew = t > 1.1 && t < 1.9 ? Math.abs(Math.sin((t - 1.1) * 12)) * 0.35 : 0;
  const mo = Math.max(open1, hotOpen, chew);
  $('mouthHole').setAttribute('ry', (6 + 46 * mo).toFixed(1));
  $('mouthHole').setAttribute('rx', (40 + 22 * mo).toFixed(1));
  $('tongue').setAttribute('cy', (1150 + 30 * hotOpen).toFixed(1));
  $('tongue').setAttribute('opacity', hotOpen.toFixed(3));
  css('mouthOpen', { opacity: clamp(mo * 4) });
  css('mouthClosed', { opacity: 1 - clamp(mo * 4) });

  // السخونية
  const h = prog(t, 1.75, 2.6, ease.inOut);
  const col = mixColor(SKIN, HOT_SKIN, h);
  headSkins.forEach((e) => (e.style.fill = col));
  document.querySelectorAll('#eyeL ellipse, #eyeR ellipse').forEach((e) => e.setAttribute('ry', (42 + 16 * h).toFixed(1)));
  document.querySelectorAll('.pupil').forEach((e) => e.setAttribute('r', (17 - 6 * h).toFixed(1)));
  css('browL', { y: -26 * h, r: -8 * h, base: '' });
  css('browR', { y: -26 * h, r: 8 * h, base: '' });
  $('browL').style.transformOrigin = '465px 950px';
  $('browR').style.transformOrigin = '615px 950px';
  const shake = prog(t, 2.3, 2.7) * (1 - prog(t, 4.2, 4.8));
  css('headG', { x: Math.sin(t * 38) * 5 * shake, y: Math.sin(t * 29) * 2 * shake });
  // عرق
  const sw = prog(t, 2.1, 2.5);
  document.querySelectorAll('#sweat .drop').forEach((d, i) => {
    const ph = ((t * 0.9 + i * 0.37) % 1);
    css(d, { opacity: sw * Math.sin(Math.PI * ph), y: ph * 70 });
  });

  // الشاشة بتولّع
  const ig = prog(t, 3.0, 4.6, ease.inOut);
  css('ignite', { opacity: ig * 0.85 * show, base: `scaleY(${lerp(0.2, 1, ig).toFixed(3)})` });

  // كانفاس: دخان من الودان + شرر + نار
  const sm = prog(t, 2.35, 2.9) * show;
  FX.smoke(fx, t, { x: 320, y: 1050, rise: 420, drift: -200, k: sm, count: 40, size: 1.1, light: true, seed: 3, life0: 1.1 });
  FX.smoke(fx, t, { x: 760, y: 1050, rise: 420, drift: 200, k: sm, count: 40, size: 1.1, light: true, seed: 7, life0: 1.1 });
  FX.sparks(fx, t, { x: 540, y: 1150, k: prog(t, 2.2, 2.6) * show, count: 30, spread: 300, up: 700, seed: 4 });
  FX.sparks(fx, t, { x: 540, y: 850, k: prog(t, 2.5, 3.0) * show, count: 30, spread: 280, up: 600, seed: 8 });
  const fk = prog(t, 2.9, 4.4, ease.inOut);
  FX.fire(fx, t, { cx: 540, baseY: 2010, width: 1500, height: lerp(150, 1350, fk), k: fk * show, count: 520, size: 1.6, seed: 1 });

}

// ---------------------------------------------------------------------
// المشهد 2 (5 → 14): الشمس
// ---------------------------------------------------------------------
function scene2(t) {
  const a = prog(t, 4.8, 5.9, ease.inOut) * (1 - prog(t, 13.6, 14.4, ease.inOut));
  const mv = prog(t, 10.8, 11.9, ease.inOut);
  const r = lerp(lerp(300, 380, prog(t, 4.8, 6.5, ease.out)), 250, mv) * lerp(1, 1.08, prog(t, 13.6, 14.4));
  const y = lerp(1190, 880, mv);
  FX.sun(back, t, { x: 540, y, r, a });

  textBlock('t2a', t, 5.3, 8.0, 250);
  const w = textBlock('t2b', t, 8.05, 11.0, 230);
  const num = document.querySelector('#t2b .num');
  css(num, { s: lerp(0.7, 1, prog(t, 8.25, 8.9, ease.back)) });
  textBlock('t2c', t, 11.25, 14.0, 250);

  const e = prog(t, 11.6, 12.4, ease.out) * (1 - prog(t, 13.5, 14.1, ease.inOut));
  css('s2', { opacity: e });
  css('earth', { opacity: e, y: (1 - e) * 60 });
  $('beams').setAttribute('stroke-dashoffset', (-t * 140).toFixed(1));
  css('beams', { opacity: prog(t, 12.0, 12.6) });
}

// ---------------------------------------------------------------------
// المشهد 3 (14 → 26): النار — مثلث الحريق، الدخان، الثواني الأولى
// ---------------------------------------------------------------------
function scene3(t) {
  const tri = 1 - prog(t, 20.3, 20.9, ease.inOut);
  css('s3', { opacity: t < 14 ? 0 : tri });
  ['sideR', 'sideB', 'sideL'].forEach((id, i) => {
    const L = sideLen[id];
    const d = prog(t, 14.4 + i * 0.42, 14.85 + i * 0.42, ease.inOut);
    const el = $(id);
    el.setAttribute('stroke-dasharray', `${L} ${L}`);
    el.setAttribute('stroke-dashoffset', (L * (1 - d)).toFixed(1));
  });
  // شيل الأكسجين
  const rm = prog(t, 18.7, 19.3, ease.inOut);
  $('sideL').setAttribute('stroke', mixColor('#C8102E', '#5A6478', rm));
  css('sideL', { opacity: 1 - rm * 0.75, x: -50 * rm, y: -10 * rm });

  const lbl = (id, at, extra = {}) => {
    const p = prog(t, at, at + 0.45, ease.back);
    const a = Math.min(clamp((t - at) / 0.25), tri);
    css(id, { opacity: a * (extra.dim ? 1 - extra.dim * 0.7 : 1), base: 'translate(-50%,-50%)', s: lerp(0.6, 1, p), x: extra.x || 0 });
  };
  lbl('lblHeat', 15.7);
  lbl('lblFuel', 16.3);
  lbl('lblOxy', 16.9, { dim: rm, x: -50 * rm });
  $('lblOxy').style.textDecoration = rm > 0.5 ? 'line-through' : 'none';
  $('lblOxy').style.textDecorationThickness = '6px';

  // اللهب في النص بيولع وبعدين ينطفي
  const flame = prog(t, 17.3, 18.1, ease.inOut) * (1 - prog(t, 19.0, 19.9, ease.inOut));
  FX.fire(fx, t, { cx: 540, baseY: 1300, width: 200, height: 340, k: flame, count: 240, size: 0.75, seed: 5 });
  FX.smoke(fx, t, { x: 540, y: 1200, rise: 380, k: prog(t, 19.2, 19.7) * (1 - prog(t, 20.3, 21.0)), count: 30, light: true, seed: 12, life0: 1.3 });

  textBlock('t3a', t, 14.1, 18.45, 250);
  textBlock('t3b', t, 18.65, 20.85, 250);

  // الدخان بيقتل أكتر من اللهب
  const sk = prog(t, 20.6, 21.7, ease.inOut) * (1 - prog(t, 23.1, 23.9, ease.inOut));
  FX.fire(fx, t, { cx: 540, baseY: 2000, width: 1400, height: 420, k: sk * 0.75, count: 320, size: 1.3, seed: 6 });
  FX.smoke(fx, t, { x: 540, y: 1900, w: 1300, rise: 1150, drift: 0, k: sk, count: 150, size: 3.2, light: true, seed: 15, life0: 3.2 });
  FX.smoke(fx, t, { x: 540, y: 1950, w: 1300, rise: 900, k: sk, count: 90, size: 3.6, light: false, seed: 19, life0: 3.6 });
  textBlock('t3c', t, 20.9, 23.5, 250);

  // ساعة الإيقاف
  const wa = window_(t, 23.5, 26.2, 0.55, 0.5);
  css('watch', { opacity: wa.a, s: lerp(0.85, 1, wa.i), base: '' });
  $('watch').style.transformOrigin = '540px 1180px';
  const ang = Math.max(0, t - 23.7) * 140; // درجة
  const rad = ((ang - 90) * Math.PI) / 180;
  const R = 200;
  $('watchHand').setAttribute('x2', (540 + Math.cos(rad) * 185).toFixed(1));
  $('watchHand').setAttribute('y2', (1180 + Math.sin(rad) * 185).toFixed(1));
  const ex = 540 + Math.cos(rad) * R, ey = 1180 + Math.sin(rad) * R;
  $('watchArc').setAttribute('d', ang <= 0.5 ? '' : `M540 1180 L540 ${1180 - R} A${R} ${R} 0 ${ang % 360 > 180 ? 1 : 0} 1 ${ex.toFixed(1)} ${ey.toFixed(1)} Z`);
  textBlock('t3d', t, 23.6, 26.1, 250);
}

// ---------------------------------------------------------------------
// المشهد 4 (26 → 33): من شرارة لحريقة
// ---------------------------------------------------------------------
function scene4(t) {
  const out = 1 - prog(t, 32.4, 33.4, ease.inOut);
  const sa = prog(t, 26.0, 26.5) * out;
  const g = prog(t, 27.2, 31.8, ease.inOut);
  const pulse = 0.85 + 0.15 * Math.sin(t * 6);
  FX.glow(fx, 540, lerp(1500, 1700, g), 46 * pulse, sa * (1 - g * 0.7));
  FX.sparks(fx, t, { x: 540, y: 1500, k: sa * (0.35 + 0.65 * g), count: 50, spread: lerp(120, 500, g), up: lerp(300, 900, g), seed: 30, w: lerp(0, 900, g) });
  FX.fire(fx, t, {
    cx: 540, baseY: lerp(1540, 2010, g), width: lerp(110, 1600, g), height: lerp(110, 1250, g),
    k: clamp(prog(t, 26.6, 27.4) * (0.35 + 0.65 * g)) * out, count: 600, size: lerp(0.45, 1.7, g), seed: 2,
  });
  FX.smoke(fx, t, { x: 540, y: lerp(1400, 1000, g), w: lerp(100, 1200, g), rise: 700, k: prog(t, 29, 31) * out * 0.8, count: 70, size: 2.6, seed: 33, life0: 2.5 });

  textBlock('t4a', t, 26.4, 29.3, 260);
  textBlock('t4b', t, 29.45, 32.9, 260);
}

// ---------------------------------------------------------------------
// المشهد 5 (33 → 45): البراند و CTA
// ---------------------------------------------------------------------
function scene5(t) {
  // جمر خفيف في الخلفية
  FX.sparks(fx, t, { x: 540, y: 1980, k: prog(t, 33.2, 34.2) * 0.35, count: 40, spread: 60, up: 420, seed: 50, w: 1100 });

  // اللوجو والاسم
  const li = prog(t, 33.0, 34.2, ease.out);
  const mv = prog(t, 34.9, 35.8, ease.inOut);
  const hdrOut = 1 - prog(t, 42.95, 43.45, ease.inOut);
  const logo = $('logo');
  logo.style.top = '490px';
  css(logo, { opacity: li * hdrOut, base: 'translateX(-50%)', y: lerp((1 - li) * 40, -370, mv), s: lerp(lerp(0.86, 1, li), 0.54, mv) });
  const ni = prog(t, 33.5, 34.5, ease.out);
  const bn = $('bname');
  bn.style.top = '960px';
  bn.style.transformOrigin = '50% 0';
  css(bn, { opacity: ni * hdrOut, y: lerp((1 - ni) * 40, -425, mv), s: lerp(1, 0.72, mv) });

  // الخدمات
  const p1 = window_(t, 35.6, 38.3, 0.4, 0.45);
  css('p1', { opacity: p1.a, y: -p1.o * 40 });
  document.querySelectorAll('#p1 .chip').forEach((c, i) => {
    const at = 35.75 + i * 0.32;
    const p = prog(t, at, at + 0.45, ease.back);
    css(c, { opacity: clamp((t - at) / 0.25), s: lerp(0.7, 1, p) });
    c.classList.toggle('on', t > at + 0.25);
  });
  const pt = prog(t, 37.0, 37.5);
  css(document.querySelector('#p1 .ptxt'), { opacity: pt, y: (1 - pt) * 30 });

  // المعايير والتغطية
  const p2 = window_(t, 38.3, 41.2, 0.3, 0.45);
  css('p2', { opacity: p2.a, y: -p2.o * 40 });
  [['c1', 38.4], ['c2', 39.3]].forEach(([id, at]) => {
    const p = prog(t, at, at + 0.55, ease.out);
    css(id, { opacity: p, x: (1 - p) * 80 });
  });

  // CTA
  const p3 = window_(t, 41.2, 43.5, 0.3, 0.45);
  css('p3', { opacity: p3.a, y: -p3.o * 40 });
  [['cta1', 41.3], ['ctaOr', 41.7], ['cta2', 41.85], ['phone', 42.2]].forEach(([id, at]) => {
    const p = prog(t, at, at + 0.5, ease.back);
    css(id, { opacity: clamp((t - at) / 0.3), s: lerp(0.85, 1, p) });
  });

  // الفريم الأخير
  const ec = prog(t, 43.55, 44.3, ease.out);
  css('endcard', { opacity: ec, y: (1 - ec) * 40, s: lerp(0.95, 1, ec) });
}

function seek(t) {
  fx.clearRect(0, 0, 1080, 1920);
  back.clearRect(0, 0, 1080, 1920);
  bgs(t);
  scene1(t);
  scene2(t);
  scene3(t);
  scene4(t);
  scene5(t);
  $('hud').textContent = t.toFixed(2) + 's';
}

// ---------------------------------------------------------------------
// تشغيل: ?render=1 للريندر، غير كده معاينة في المتصفح (مسافة = إيقاف، الأسهم = تقديم/ترجيع)
// ---------------------------------------------------------------------
window.DURATION = DURATION;
window.FPS = FPS;
window.seek = seek;
window.ready = Promise.all([
  document.fonts.ready,
  ...Array.from(document.images).map((im) => (im.complete ? 1 : new Promise((r) => (im.onload = im.onerror = r)))),
]);

const params = new URLSearchParams(location.search);
if (!params.has('render')) {
  const stage = $('stage');
  const fit = () => {
    const s = Math.min(innerWidth / 1080, innerHeight / 1920);
    stage.style.transform = `scale(${s})`;
    document.body.style.height = '100vh';
  };
  fit();
  addEventListener('resize', fit);
  $('hud').style.display = 'block';
  let t0 = performance.now() - (parseFloat(params.get('t')) || 0) * 1000;
  let paused = false, cur = 0;
  addEventListener('keydown', (e) => {
    if (e.code === 'Space') { paused = !paused; t0 = performance.now() - cur * 1000; }
    if (e.code === 'ArrowRight') t0 -= 1000;
    if (e.code === 'ArrowLeft') t0 += 1000;
  });
  window.ready.then(() => {
    const loop = () => {
      if (!paused) cur = ((performance.now() - t0) / 1000) % DURATION;
      seek(cur);
      requestAnimationFrame(loop);
    };
    loop();
  });
} else {
  seek(0);
}
