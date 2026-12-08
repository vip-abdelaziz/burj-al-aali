// مؤثرات الكانفاس: نار، دخان، شرر، شمس. كلها دوال في الوقت t (حتمية).
const FX = (() => {
  function sprite(r, stops) {
    const c = document.createElement('canvas');
    c.width = c.height = r * 2;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(r, r, 0, r, r, r);
    stops.forEach(([o, col]) => gr.addColorStop(o, col));
    g.fillStyle = gr;
    g.fillRect(0, 0, r * 2, r * 2);
    return c;
  }
  const S = {
    white: sprite(64, [[0, 'rgba(255,250,220,1)'], [0.4, 'rgba(255,230,150,0.6)'], [1, 'rgba(255,200,80,0)']]),
    yellow: sprite(64, [[0, 'rgba(255,210,90,1)'], [0.5, 'rgba(255,160,30,0.5)'], [1, 'rgba(255,120,0,0)']]),
    orange: sprite(64, [[0, 'rgba(255,120,20,1)'], [0.5, 'rgba(240,70,10,0.45)'], [1, 'rgba(200,16,46,0)']]),
    red: sprite(64, [[0, 'rgba(200,16,46,0.9)'], [0.6, 'rgba(150,10,30,0.35)'], [1, 'rgba(100,0,20,0)']]),
    smoke: sprite(64, [[0, 'rgba(60,60,66,0.9)'], [0.6, 'rgba(45,45,50,0.45)'], [1, 'rgba(30,30,34,0)']]),
    smokeLight: sprite(64, [[0, 'rgba(150,150,158,0.8)'], [0.6, 'rgba(120,120,128,0.35)'], [1, 'rgba(90,90,100,0)']]),
    sun: sprite(64, [[0, 'rgba(255,240,170,0.9)'], [0.5, 'rgba(255,170,40,0.35)'], [1, 'rgba(255,120,0,0)']]),
  };
  const draw = (ctx, img, x, y, size, alpha) => {
    if (alpha <= 0.002 || size <= 0.5) return;
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.drawImage(img, x - size / 2, y - size / 2, size, size);
  };

  // نار: cx مركز، baseY القاعدة، width العرض، height الارتفاع، k الكثافة 0..1
  function fire(ctx, t, { cx = 540, baseY = 1950, width = 600, height = 600, k = 1, count = 420, size = 1, seed = 0 }) {
    if (k <= 0.001) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < count; i++) {
      const r1 = rnd(i, 1 + seed), r2 = rnd(i, 2 + seed), r3 = rnd(i, 3 + seed), r4 = rnd(i, 4 + seed), r5 = rnd(i, 5 + seed);
      const dens = clamp((k - r3 * 0.9) * 6);
      if (dens <= 0) continue;
      const life = 0.75 + r1 * 0.8;
      const age = (((t + r2 * 37) % life) + life) % life / life;
      const spread = (r4 - 0.5) * width;
      const x = cx + spread * (1 - age * 0.75) + Math.sin(t * 4 + i) * 18 * age;
      const y = baseY - age * height * (0.55 + 0.45 * r5) * (1 - Math.abs(spread) / width * 0.6);
      const sz = (70 + 90 * r5) * size * (1 - age * 0.8) * (0.6 + 0.4 * k);
      const fade = Math.sin(Math.PI * Math.min(1, age * 1.15)) * dens;
      const img = age < 0.18 ? S.white : age < 0.42 ? S.yellow : age < 0.7 ? S.orange : S.red;
      draw(ctx, img, x, y, sz, fade * 0.55);
    }
    ctx.restore();
  }

  // دخان بيطلع من نقطة أو من شريط عرضي
  function smoke(ctx, t, { x = 540, y = 1000, w = 0, rise = 500, drift = 0, k = 1, count = 60, size = 1, light = false, seed = 9, life0 = 1.6 }) {
    if (k <= 0.001) return;
    ctx.save();
    for (let i = 0; i < count; i++) {
      const r1 = rnd(i, 11 + seed), r2 = rnd(i, 12 + seed), r3 = rnd(i, 13 + seed), r4 = rnd(i, 14 + seed);
      const dens = clamp((k - r3 * 0.9) * 5);
      if (dens <= 0) continue;
      const life = life0 + r1 * life0 * 0.8;
      const age = (((t + r2 * 53) % life) + life) % life / life;
      const px = x + (r4 - 0.5) * w + drift * age + Math.sin(t * 1.5 + i * 2.1) * 30 * age;
      const py = y - rise * age;
      const sz = (60 + 120 * age) * size * (0.7 + 0.6 * r1);
      const a = Math.sin(Math.PI * age) * 0.55 * dens;
      draw(ctx, light ? S.smokeLight : S.smoke, px, py, sz, a);
    }
    ctx.restore();
  }

  // شرر طاير
  function sparks(ctx, t, { x = 540, y = 1000, k = 1, count = 40, spread = 260, up = 520, seed = 21, w = 0 }) {
    if (k <= 0.001) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (let i = 0; i < count; i++) {
      const r1 = rnd(i, 1 + seed), r2 = rnd(i, 2 + seed), r3 = rnd(i, 3 + seed), r4 = rnd(i, 4 + seed);
      if (r3 > k) continue;
      const life = 0.6 + r1 * 0.7;
      const age = (((t + r2 * 29) % life) + life) % life / life;
      const vx = (r4 - 0.5) * spread * 2;
      const vy = -up * (0.5 + r1 * 0.5);
      const sx = x + (rnd(i, 7 + seed) - 0.5) * w;
      const px = sx + vx * age, py = y + vy * age + 300 * age * age;
      const dx = vx * 0.05, dy = (vy + 600 * age) * 0.05;
      const a = (1 - age) * Math.min(1, age * 8);
      ctx.globalAlpha = a;
      ctx.strokeStyle = age < 0.4 ? '#FFF3C4' : '#FFB23F';
      ctx.lineWidth = 6 * (1 - age * 0.5);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - dx, py - dy);
      ctx.stroke();
    }
    ctx.restore();
  }

  // الشمس
  function sun(ctx, t, { x = 540, y = 1180, r = 380, a = 1 }) {
    if (a <= 0.001 || r < 2) return;
    ctx.save();
    ctx.globalAlpha = a;
    // هالة
    let g = ctx.createRadialGradient(x, y, r * 0.8, x, y, r * 2.3);
    g.addColorStop(0, 'rgba(255,140,20,0.55)');
    g.addColorStop(0.4, 'rgba(230,60,20,0.18)');
    g.addColorStop(1, 'rgba(200,16,46,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8);
    // أشعة بتلف ببطء
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * 0.08);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 18; i++) {
      const ang = (i / 18) * Math.PI * 2;
      const len = r * (1.45 + 0.18 * Math.sin(t * 1.3 + i * 1.7));
      ctx.fillStyle = 'rgba(255,170,60,0.07)';
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang - 0.09) * r * 0.9, Math.sin(ang - 0.09) * r * 0.9);
      ctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
      ctx.lineTo(Math.cos(ang + 0.09) * r * 0.9, Math.sin(ang + 0.09) * r * 0.9);
      ctx.fill();
    }
    ctx.restore();
    // ألسنة على الحافة
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 7; i++) {
      const ang = rnd(i, 40) * Math.PI * 2 + t * 0.05;
      const h = r * (0.12 + 0.1 * (0.5 + 0.5 * Math.sin(t * 1.1 + i * 2.3)));
      const ax = x + Math.cos(ang - 0.12) * r, ay = y + Math.sin(ang - 0.12) * r;
      const bx = x + Math.cos(ang + 0.12) * r, by = y + Math.sin(ang + 0.12) * r;
      const cx2 = x + Math.cos(ang) * (r + h * 2), cy2 = y + Math.sin(ang) * (r + h * 2);
      ctx.strokeStyle = 'rgba(255,120,30,0.55)';
      ctx.lineWidth = r * 0.035;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(cx2, cy2, bx, by);
      ctx.stroke();
    }
    ctx.restore();
    // الجسم
    g = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.05, x, y, r);
    g.addColorStop(0, '#FFF6C8');
    g.addColorStop(0.35, '#FFD25A');
    g.addColorStop(0.7, '#FF8A1A');
    g.addColorStop(0.93, '#F0501A');
    g.addColorStop(1, '#D8301E');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    // حبيبات السطح
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 260; i++) {
      const rho = Math.sqrt(rnd(i, 50)) * r;
      const th = rnd(i, 51) * Math.PI * 2 + t * 0.06;
      const px = x + Math.cos(th) * rho, py = y + Math.sin(th) * rho * 0.98;
      const fl = 0.5 + 0.5 * Math.sin(t * (1 + rnd(i, 52) * 2) + i);
      draw(ctx, S.sun, px, py, r * (0.12 + 0.12 * rnd(i, 53)), 0.18 * fl * a);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = a;
    // ظل الحافة
    g = ctx.createRadialGradient(x, y, r * 0.75, x, y, r);
    g.addColorStop(0, 'rgba(160,20,10,0)');
    g.addColorStop(1, 'rgba(150,15,10,0.45)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
    ctx.restore();
  }

  // شرارة واحدة متوهجة
  function glow(ctx, x, y, size, a) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    draw(ctx, S.orange, x, y, size * 2.6, a * 0.7);
    draw(ctx, S.yellow, x, y, size * 1.4, a);
    draw(ctx, S.white, x, y, size * 0.7, a);
    ctx.restore();
  }

  return { fire, smoke, sparks, sun, glow };
})();
