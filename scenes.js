// The pixel pictures, all drawn in code.
const scenes = (() => {
  let g,
    W = 0,
    H = 0,
    night = 0,
    asleep = 0;
  const C = {
    o: '#2b1610',
    red: '#c4472b',
    redL: '#e2694a',
    redD: '#93301c',
    redX: '#6f2214',
    cr: '#fff3dc',
    crD: '#ecd2a6',
    wood: '#b9713c',
    woodL: '#d38d50',
    woodD: '#8a4d26',
    woodX: '#66351a',
    wall: '#fbe3c0',
    wallD: '#f4d3a4',
    cork: '#d9a066',
    corkD: '#c08549',
    org: '#ee9a3f',
    orgD: '#c8701f',
    orgL: '#ffc071',
    ink: '#d8321c',
    paper: '#fffaf0',
    line: '#c9b8a0',
    teal: '#7cc0b4',
    tealL: '#b6e2d6',
    blue: '#4c78b0',
    yel: '#ffd267',
  };
  const cache = {};
  const tone = (c) => {
    if (!night) return c;
    const id = asleep + c;
    if (cache[id]) return cache[id];
    const keep = asleep ? 0.46 : 0.76,
      n = [30, 21, 15],
      v = [1, 3, 5].map((i, k) => Math.round(parseInt(c.slice(i, i + 2), 16) * keep + n[k] * (1 - keep)));
    return (cache[id] = 'rgb(' + v.join(',') + ')');
  };
  const R = (x, y, w, h, c, raw) => {
    g.fillStyle = raw ? c : tone(c);
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  const E = (cx, cy, rx, ry, c, raw) => {
    for (let y = -Math.floor(ry); y <= ry; y++) {
      const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + 0.6))));
      if (w > 0) R(cx - w, cy + y, w * 2, 1, c, raw);
    }
  };
  const OE = (cx, cy, rx, ry, c) => {
    E(cx, cy, rx + 1, ry + 1, C.o);
    E(cx, cy, rx, ry, c);
  };
  const B = (x, y, w, h, c) => {
    R(x, y - 1, w, h + 2, C.o);
    R(x - 1, y, w + 2, h, C.o);
    R(x, y, w, h, c);
  };
  const rnd = (n) => {
    const s = Math.sin(n * 127.1) * 43758.5;
    return s - Math.floor(s);
  };
  const ease = (p) => (p < 0 ? 0 : p > 1 ? 1 : p * p * (3 - 2 * p));

  function desk(y) {
    R(0, y, W, 1, C.o);
    R(0, y + 1, W, 17, C.woodL);
    for (let i = 0; i < W / 9; i++) {
      const x = rnd(i + 3) * W,
        yy = y + 3 + Math.floor(rnd(i + 40) * 13);
      R(x, yy, 8 + rnd(i) * 26, 1, i % 3 ? C.wood : '#e3a467');
    }
    R(0, y + 18, W, 1, C.o);
    R(0, y + 19, W, H, C.wood);
    R(0, y + 19, W, 2, '#cc8248');
    for (let i = 0; i < W / 7; i++)
      R(
        rnd(i + 80) * W,
        y + 23 + Math.floor(rnd(i + 9) * (H - y)),
        10 + rnd(i + 5) * 30,
        1,
        i % 4 ? C.woodD : '#c67d45',
      );
  }
  function win(x, y, t) {
    B(x - 5, y - 5, 98, 88, C.woodD);
    R(x - 4, y - 4, 96, 2, C.woodL);
    R(x - 4, y - 4, 2, 86, C.wood);
    const sky = night
      ? ['#18204d', '#1d2759', '#243066', '#2c3a74', '#354682']
      : ['#f3795a', '#f8925c', '#fcae66', '#fec677', '#ffdc92'];
    for (let i = 0; i < 5; i++) {
      R(x, y + i * 13, 88, 13, sky[i], 1);
      if (i) for (let k = 0; k < 44; k++) R(x + k * 2 + (i % 2), y + i * 13 - 1, 1, 1, sky[i], 1);
    }
    if (night) {
      E(x + 64, y + 18, 8, 8, '#fff0c4', 1);
      E(x + 60, y + 16, 7, 7, sky[1], 1);
      for (let i = 0; i < 12; i++)
        if (Math.sin(t * 2 + i * 2) > -0.6)
          R(x + 5 + rnd(i) * 78, y + 3 + rnd(i + 7) * 40, 1, 1, '#fff6d8', 1);
    } else {
      E(x + 58, y + 44, 13, 13, '#fff0b8', 1);
      E(x + 58, y + 44, 10, 10, '#fffbe2', 1);
      const cx = ((t * 2.2) % 130) - 24;
      R(x + Math.max(0, cx), y + 15, Math.max(0, Math.min(24, 88 - cx, cx + 24)), 3, '#ffe0b0', 1);
      R(x + Math.max(0, cx + 5), y + 12, Math.max(0, Math.min(13, 83 - cx, cx + 18)), 3, '#ffe0b0', 1);
    }
    for (let i = 0; i < 88; i++) {
      const h1 = 17 + Math.sin(i / 14) * 5,
        h2 = 9 + Math.sin(i / 9 + 2) * 3;
      R(x + i, y + 78 - h1, 1, h1, night ? '#27355f' : '#c7684f', 1);
      R(x + i, y + 78 - h2, 1, h2, night ? '#1a2547' : '#8c4340', 1);
    }
    for (let i = 0; i < 6; i++) {
      const hx = x + 6 + i * 14;
      R(hx, y + 66 - (i % 3), 6, 5, night ? '#121a36' : '#6b2f33', 1);
      R(hx + 2, y + 68 - (i % 3), 2, 2, '#ffd267', 1);
    }
    R(x + 42, y, 4, 78, C.woodD);
    R(x + 42, y, 1, 78, C.woodL);
    R(x, y + 78, 88, 1, C.o);
    B(x - 9, y + 81, 106, 5, C.wood);
    R(x - 9, y + 81, 106, 1, C.woodL);
  }
  function bell(x, y, t, ring) {
    const s = Math.sin(t * 1.6) * 1.2 + Math.sin(t * 17) * 5 * ring;
    R(x, y, 1, 9, C.o);
    const bx = x + s * 0.3;
    E(bx, y + 15, 9, 8, C.o);
    E(bx, y + 15, 8, 7, C.teal);
    R(bx - 9, y + 19, 18, 5, C.o);
    R(bx - 8, y + 18, 16, 4, C.teal);
    R(bx - 5, y + 11, 3, 6, C.tealL);
    R(bx + 2, y + 16, 3, 2, C.ink);
    R(bx + 4, y + 14, 2, 2, C.ink);
    for (let i = 0; i < 11; i++) R(bx + (s * i) / 11, y + 23 + i, 1, 1, C.o);
    for (let i = 0; i < 20; i++) {
      const k = bx + s * (1 + i / 9);
      R(k - 4, y + 34 + i, 9, 1, i === 0 || i === 19 ? C.o : C.paper);
      R(k - 4, y + 34 + i, 1, 1, C.o);
      R(k + 4, y + 34 + i, 1, 1, C.o);
      if (i > 3 && i < 16 && i % 3) R(k - 1, y + 34 + i, 3, 1, C.red);
    }
    if (ring > 0.1)
      for (let i = 0; i < 3; i++) {
        const r = 14 + i * 6 + ((t * 14) % 6);
        for (let a = -0.6; a < 0.7; a += 0.16) {
          R(bx + Math.cos(a) * r, y + 16 + Math.sin(a) * r, 1, 1, C.red);
          R(bx - Math.cos(a) * r, y + 16 + Math.sin(a) * r, 1, 1, C.red);
        }
      }
  }
  function face(x, y, mood, t) {
    const blink = t % 3.7 < 0.13;
    if (mood === 'sleep' || mood === 'happy') {
      const u = mood === 'happy' ? 1 : -1;
      [-7, 7].forEach((d) => {
        R(x + d - 2, y - 2, 1, 2, C.o);
        R(x + d + 2, y - 2, 1, 2, C.o);
        R(x + d - 1, y - 2 - (u > 0 ? 1 : -2), 3, 1, C.o);
      });
    } else
      [-7, 7].forEach((d) => {
        if (blink) R(x + d - 2, y, 4, 1, C.o);
        else {
          R(x + d - 1, y - 3, 3, 5, C.o);
          R(x + d - 1, y - 3, 1, 2, C.cr);
        }
      });
    if (mood !== 'sleep') {
      R(x - 14, y + 3, 4, 2, '#f2a88b');
      R(x + 11, y + 3, 4, 2, '#f2a88b');
    }
    if (mood === 'talk') {
      const h = 2 + Math.round(Math.abs(Math.sin(t * 9)) * 5);
      R(x - 4, y + 5, 9, h, C.o);
      if (h > 4) R(x - 2, y + 3 + h, 5, 2, C.redL);
    } else if (mood === 'happy') {
      R(x - 5, y + 5, 11, 2, C.o);
      R(x - 4, y + 7, 9, 2, C.o);
      R(x - 3, y + 7, 7, 2, C.redL);
      R(x - 2, y + 9, 5, 1, C.o);
    } else if (mood === 'oh') {
      R(x - 2, y + 5, 5, 5, C.o);
      R(x - 1, y + 6, 3, 3, C.redD);
    } else R(x - 2, y + 7, 5, 1, C.o);
  }
  function handset(cx, y, tilt) {
    const L = 46;
    const col = (d, pad, c0) => {
      const a = Math.abs(d),
        end = a > 27,
        arch = -(1 - (d * d) / (L * L)) * 5;
      const edge = a > 27 ? Math.max(0, 2 - (L - a)) + Math.max(0, 1 - (a - 28)) : 0;
      const top = y + arch + d * tilt + edge,
        h = end ? 17 - edge * 2 : 9;
      R(cx + d, top - pad, 1, h + pad * 2, c0);
      return [top, h, end];
    };
    for (let d = -L - 1; d <= L + 1; d++) col(Math.max(-L, Math.min(L, d)) === d ? d : d, 1, C.o);
    for (let d = -L; d <= L; d++) {
      const q = col(d, 0, C.red);
      R(cx + d, q[0] + 1, 1, 2, C.redL);
      R(cx + d, q[0] + q[1] - 3, 1, 3, C.redD);
      if (q[2] && Math.abs(d) > 28 && Math.abs(d) < 45) R(cx + d, q[0] + q[1] - 1, 1, 2, C.redX);
    }
  }
  function phone(cx, by, mood, t, lift) {
    const talk = mood === 'talk',
      bob = talk ? Math.round(Math.abs(Math.sin(t * 9))) : 0;
    by -= bob;
    E(cx, by + bob + 3, 58, 4, C.woodD);
    const ry = by - 74 - lift + (talk ? Math.sin(t * 23) * 1.4 : 0),
      tilt = lift > 2 ? 0.1 + (talk ? Math.sin(t * 11) * 0.04 : 0) : 0;
    const ax = cx - 46,
      ay = by - 12,
      bx = cx - 40,
      bY = ry + 14;
    for (let i = 0; i <= 26; i++) {
      const p = i / 26,
        q = 1 - p;
      const px = q * q * ax + 2 * q * p * (cx - 82 - lift * 0.4) + p * p * bx,
        py = q * q * ay + 2 * q * p * (by + 2 - lift) + p * p * bY;
      R(px - 2, py - 1, 5, 3, C.o);
      R(px - 1 + (i % 2), py, 2, 1, i % 2 ? C.redL : C.redD);
    }
    B(cx - 28, by - 60, 7, 10, C.redD);
    B(cx + 21, by - 60, 7, 10, C.redD);
    R(cx - 27, by - 59, 2, 8, C.redL);
    R(cx + 22, by - 59, 2, 8, C.redL);
    for (let i = -1; i <= 54; i++) {
      const p = Math.max(0, Math.min(1, i / 53)),
        hw = Math.round(30 + 20 * Math.pow(p, 1.5) - (i < 3 ? (3 - i) * 2 : 0) + (i > 48 ? 2 : 0));
      R(cx - hw - 1, by - 53 + i, hw * 2 + 2, 1, C.o);
      if (i < 0 || i > 53) continue;
      R(cx - hw, by - 53 + i, hw * 2, 1, i < 2 ? C.redL : i > 47 ? C.redD : C.red);
      if (i > 1 && i < 48) {
        R(cx - hw + 1, by - 53 + i, 3, 1, C.redL);
        R(cx + hw - 6 - Math.round(p * 5), by - 53 + i, 6 + Math.round(p * 5), 1, C.redD);
      }
    }
    R(cx - 48, by + 2, 8, 2, C.o);
    R(cx + 40, by + 2, 8, 2, C.o);
    OE(cx, by - 27, 27, 23, C.crD);
    E(cx, by - 28, 26, 21, C.cr);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + (talk ? Math.sin(t * 2) * 0.25 : 0);
      const hx = cx + Math.cos(a) * 21.5,
        hy = by - 27 + Math.sin(a) * 17.5;
      R(hx - 1, hy - 1, 3, 3, C.crD);
      R(hx, hy, 2, 2, '#c39a68');
    }
    face(cx, by - 29, mood, t);
    handset(cx, ry, tilt);
  }
  function cat(x, y, t, awake) {
    const br = Math.sin(t * 1.7) > 0 ? 1 : 0;
    for (let i = 0; i < 15; i++) {
      const w = (Math.sin(t * 1.3 + i / 5) * 2 * i) / 15;
      R(x + 21 + i, y - 4 + w - (i * i) / 30, 4, 6, C.o);
    }
    for (let i = 0; i < 14; i++) {
      const w = (Math.sin(t * 1.3 + i / 5) * 2 * i) / 15;
      R(x + 21 + i, y - 3 + w - (i * i) / 30, 4, 4, i > 10 ? C.cr : i % 5 < 2 ? C.orgD : C.org);
    }
    OE(x + 4, y - 10 - br, 22, 11 + br, C.org);
    E(x + 2, y - 13 - br, 17, 6, C.orgL);
    [-4, 4, 12].forEach((d) => {
      R(x + d + 2, y - 21 - br, 3, 7, C.orgD);
      R(x + d + 3, y - 14 - br, 2, 3, C.orgD);
    });
    const hy = y - 9 - (awake ? 6 : 0);
    [-21, -7].forEach((d) => {
      for (let i = 0; i < 7; i++) {
        R(x + d - i / 1.4 - 1, hy - 14 + i, i * 1.4 + 3, 1, C.o);
        if (i > 1) R(x + d - i / 1.4, hy - 14 + i, i * 1.4 + 1, 1, i > 3 ? '#f7b59b' : C.org);
      }
    });
    OE(x - 14, hy, 13, 9, C.org);
    E(x - 14, hy + 4, 7, 4, C.cr);
    R(x - 15, hy - 9, 2, 4, C.orgD);
    R(x - 19, hy - 8, 2, 3, C.orgD);
    R(x - 11, hy - 8, 2, 3, C.orgD);
    if (awake) {
      const b = t % 4.3 < 0.14;
      [-20, -9].forEach((d) => {
        if (b) R(x + d, hy, 3, 1, C.o);
        else {
          R(x + d, hy - 2, 3, 4, C.o);
          R(x + d, hy - 2, 1, 1, C.cr);
        }
      });
    } else
      [-21, -10].forEach((d) => {
        R(x + d, hy, 1, 1, C.o);
        R(x + d + 1, hy + 1, 3, 1, C.o);
        R(x + d + 4, hy, 1, 1, C.o);
      });
    // headphones, like the ones in the logo
    for (let k = 0; k < 2; k++)
      for (let i = 0; i <= 50; i++) {
        const a = Math.PI * (1 + i / 50),
          px = x - 14 + Math.cos(a) * 14,
          py = hy - 1 + Math.sin(a) * 11;
        if (k) R(px - 1, py - 1, 2, 2, C.teal);
        else R(px - 2, py - 2, 4, 4, C.o);
      }
    [-15, 14].forEach((d) => {
      OE(x - 14 + d, hy + 1, 3, 5, C.teal);
      R(x - 14 + d - 2, hy - 2, 1, 5, C.tealL);
    });
    R(x - 15, hy + 3, 3, 2, '#e0705a');
    R(x - 14, hy + 5, 1, 1, C.o);
    E(x - 12, y, 5, 2, C.o);
    E(x - 12, y, 4, 2, C.cr);
  }
  function mug(x, y, t) {
    E(x + 8, y + 2, 13, 2, C.woodD);
    B(x + 15, y - 12, 6, 8, C.blue);
    R(x + 16, y - 10, 3, 4, C.woodL);
    B(x, y - 16, 16, 17, C.blue);
    R(x + 1, y - 15, 3, 14, '#7ba3d2');
    R(x + 12, y - 15, 4, 15, '#36598a');
    R(x + 1, y - 16, 14, 2, C.woodX);
    R(x, y - 8, 16, 3, C.cr);
    for (let k = 0; k < 3; k++)
      for (let i = 0; i < 9; i++) {
        const p = (i + t * 7 + k * 3) % 14;
        if (p < 11)
          R(
            x + 3 + k * 4 + Math.sin(p / 2.4 + k) * 2,
            y - 19 - p * 1.5,
            1,
            2,
            night ? '#8d7f70' : '#fff6e4',
            1,
          );
      }
  }
  function ring(cx, cy, rx, ry, p) {
    const N = 90;
    for (let i = 0; i < N * p; i++) {
      const a = -2.3 + (i / N) * 6.7,
        w = 1 + Math.sin(i / 9) * 0.05 + (i / N) * 0.08;
      R(cx + Math.cos(a) * rx * w - 1, cy + Math.sin(a) * ry * w - 1, 3, 3, C.ink);
    }
  }
  // The page on the board. n is how much of the call is written so far, from 0 to 5 lines.
  function board(x, y, n) {
    B(x, y, 104, 54, C.woodD);
    R(x, y, 104, 2, C.woodL);
    R(x + 4, y + 4, 96, 46, C.cork);
    for (let i = 0; i < 110; i++)
      R(x + 4 + rnd(i) * 95, y + 4 + rnd(i + 50) * 45, 1 + (i % 2), 1, i % 3 ? C.corkD : '#e8b77e');
    const px = x + 18,
      py = y + 8,
      w = 68,
      h = 39;
    if (!n) {
      for (let k = 0; k < w; k += 3) {
        R(px + k, py, 2, 1, C.woodD);
        R(px + k, py + h - 1, 2, 1, C.woodD);
      }
      for (let k = 0; k < h; k += 3) {
        R(px, py + k, 1, 2, C.woodD);
        R(px + w, py + k, 1, 2, C.woodD);
      }
      return;
    }
    B(px, py, w, h, C.paper);
    R(px, py + h - 2, w, 2, C.crD);
    [px + 4, px + w - 4].forEach((q) => {
      E(q, py + 1, 3, 3, C.o);
      E(q, py + 1, 2, 2, C.ink);
    });
    [40, 27, 36, 44, 30].forEach((len, i) => {
      const p = Math.max(0, Math.min(1, n - i));
      if (p > 0) {
        R(px + 5, py + 7 + i * 6, 8, 2, i === 1 ? C.o : C.red);
        R(px + 16, py + 7 + i * 6, len * p, 2, i === 4 ? C.o : '#a08c78');
      }
    });
  }
  function slip(x, y, t, i) {
    const h = Math.sin(t * 6 + i * 2) > 0 ? 9 : 7;
    B(x, y, 14, h, C.paper);
    R(x + 2, y + 2, 9, 1, C.line);
    R(x + 2, y + 4, 6 + (i % 3) * 2, 1, C.line);
  }
  function wall(y) {
    R(0, 0, W, y, asleep ? '#231a13' : night ? '#2a2119' : C.wall, 1);
  }

  function laptop(t) {
    const T = t % 8,
      x = 26,
      y = 14,
      w = 164,
      h = 100;
    R(0, 0, W, H, night ? '#4a392b' : C.wallD, 1);
    desk(126);
    E(x + w / 2, 134, 104, 4, C.woodD);
    B(x - 6, y - 6, w + 12, h + 12, '#5a4a42');
    R(x - 5, y - 5, w + 10, 2, '#8a756a');
    R(x, y, w, h, C.paper);
    for (let i = 0; i < 9; i++) {
      R(x - 7 - i * 1.4, y + h + 7 + i, w + 14 + i * 2.8, 1, i === 8 ? C.o : i < 1 ? C.o : '#cdb9a4');
    }
    for (let r = 0; r < 3; r++)
      for (let k = 0; k < 22; k++) R(x + 2 + k * 7.3, y + h + 9 + r * 2, 5, 1, '#84705f');
    R(x, y, w, 8, C.crD);
    [C.ink, C.yel, C.teal].forEach((c, i) => R(x + 4 + i * 5, y + 3, 3, 3, c));
    R(x + 8, y + 16, 62, 74, '#f7c5a8');
    E(x + 39, y + 78, 20, 4, '#dd9478');
    R(x + 30, y + 40, 18, 38, C.blue);
    R(x + 33, y + 28, 12, 12, C.blue);
    R(x + 32, y + 42, 4, 34, '#7ba3d2');
    R(x + 28, y + 22, 7, 8, '#7da66f');
    R(x + 40, y + 17, 7, 12, '#5d8a56');
    R(x + 36, y + 13, 5, 16, '#7da66f');
    R(x + 80, y + 20, 50, 5, C.o);
    R(x + 80, y + 30, 22, 4, C.red);
    for (let i = 0; i < 4; i++) R(x + 80, y + 40 + i * 5, 70 - i * 11, 2, C.line);
    const up = ease((T - 6.6) / 0.5),
      bY = y + 76 - up * 41,
      bX = x + 112 - up * 4;
    R(bX, bY, 40, 12, C.blue);
    R(bX + 8, bY + 5, 24, 2, C.cr);
    const p = ease((T - 1) / 1.1);
    if (T > 1 && T < 6.4) ring(x + 132, y + 82, 27, 12, p);
    const a = -2.3 + p * 6.7;
    const mx = T < 1 ? x + 60 + (x + 114 - x - 60) * ease(T) : T < 2.2 ? x + 132 + Math.cos(a) * 28 : x + 142,
      my = T < 1 ? y + 50 + 22 * ease(T) : T < 2.2 ? y + 82 + Math.sin(a) * 13 : y + 90;
    for (let i = 0; i < 11; i++) {
      R(mx - 1, my + i - 1, Math.min(i, 8) + 3, 1, C.o);
    }
    for (let i = 1; i < 9; i++) R(mx, my + i, Math.max(1, i - 1), 1, C.cr);
    const f = ease((T - 2.6) / 0.7),
      out = ease((T - 7.4) / 0.5),
      tx = 214 + (1 - f) * 90 + out * 90,
      ty = 20;
    if (T > 2.6) {
      B(tx, ty, 70, 92, C.paper);
      R(tx, ty + 89, 70, 3, C.crD);
      E(tx + 35, ty, 4, 4, C.o);
      E(tx + 35, ty, 3, 3, C.ink);
      const l = (T - 3.3) * 46;
      R(tx + 7, ty + 10, Math.max(0, Math.min(52, l)), 4, C.o);
      R(tx + 7, ty + 17, Math.max(0, Math.min(36, l - 40)), 4, C.o);
      R(tx + 7, ty + 27, 56, 30, '#f7ead6');
      R(tx + 32, ty + 42, 20, 8, C.blue);
      ring(tx + 42, ty + 46, 15, 8, 1);
      R(tx + 7, ty + 63, Math.max(0, Math.min(54, l - 60)), 2, C.line);
      R(tx + 7, ty + 68, Math.max(0, Math.min(40, l - 90)), 2, C.line);
      if (T > 5.4) {
        const c = T > 5.9 ? C.red : C.redL;
        R(tx + 7, ty + 75, 56, 11, c);
        for (let i = 0; i < 4; i++) {
          R(tx + 29 + i, ty + 79 + i, 2, 2, C.cr);
        }
        for (let i = 0; i < 6; i++) R(tx + 33 + i, ty + 82 - i, 2, 2, C.cr);
      }
    }
  }

  function whisper(t) {
    const T = t % 7,
      by = 128;
    R(0, 0, W, H, night ? '#4a392b' : C.wallD, 1);
    desk(by - 8);
    const d = T < 1.2 ? 0 : T < 5.6 ? ease((T - 1.2) / 0.5) : 1 - ease((T - 5.6) / 0.6),
      cx = 84;
    phone(cx, by + 2, d > 0.5 ? 'sleep' : 'talk', t, d > 0.02 ? 0 : 0);
    if (d < 0.4)
      for (let i = 0; i < 3; i++) {
        const p = (t * 0.6 + i / 3) % 1;
        slip(cx - 58 - p * 26, 36 - p * 22 + i * 5, t, i);
      }
    const cy = by - 8 - (1 - d) * 140;
    if (d > 0) {
      for (let i = 0; i < 88; i++) {
        const q = i / 87,
          hw = Math.round(60 * Math.pow(Math.sin(((0.05 + q * 0.95) * Math.PI) / 2), 0.4));
        const yy = cy - 78 + i;
        if (yy < -2) continue;
        R(cx - hw - 1, yy, hw * 2 + 2, 1, C.o);
        const st = Math.floor(i / 11) % 3;
        for (let k = -hw; k < hw; k += 4)
          R(
            cx + k,
            yy,
            Math.min(4, hw - k),
            1,
            st === 0
              ? (((k + 200) >> 2) + i) % 3
                ? C.blue
                : '#7ba3d2'
              : st === 1
                ? (((k + 200) >> 2) + (i >> 1)) % 2
                  ? C.cr
                  : C.crD
                : (((k + 200) >> 2) + i) % 3
                  ? C.redL
                  : C.red,
          );
      }
      E(cx, cy - 82, 9, 8, C.o);
      E(cx, cy - 82, 8, 7, C.cr);
      R(cx - 5, cy - 85, 3, 3, C.crD);
      R(cx + 2, cy - 81, 3, 3, C.crD);
    }
    cat(236, by + 5, t, true);
    const n = ease((T - 1.9) / 0.4) * (1 - ease((T - 6.4) / 0.4));
    if (n > 0.02) {
      const nx = 166,
        ny = 22 + (1 - n) * -90;
      for (let i = 0; i < 46; i++) R(nx, ny + i, 76, 1, C.yel);
      R(nx - 1, ny, 1, 46, C.o);
      R(nx + 76, ny, 1, 46, C.o);
      R(nx, ny - 1, 76, 1, C.o);
      R(nx, ny + 46, 76, 1, C.o);
      R(nx, ny + 43, 76, 3, '#e8b23f');
      const l = (T - 2.4) * 48;
      [
        [0, 58],
        [1, 48],
        [2, 30],
      ].forEach((q) => {
        const m = Math.max(0, Math.min(q[1], l - q[0] * 52));
        for (let k = 0; k < m; k += 2)
          R(nx + 8 + k, ny + 10 + q[0] * 11 + Math.round(Math.sin(k * 0.9 + q[0]) * 2), 2, 2, C.o);
      });
    }
  }

  function write(t) {
    const T = t % 8,
      by = 128,
      x = 112,
      y = by + 6,
      n = ease((T - 0.5) / 3.4),
      out = ease((T - 6.6) / 0.7);
    R(0, 0, W, H, night ? '#4a392b' : C.wallD, 1);
    desk(by - 8);
    for (let i = 0; i < 3; i++) {
      const px = 196 + i * 32,
        late = i === 2 ? ease((T - 5.2) / 0.4) : 1;
      if (late > 0) {
        const py = 18 + (1 - late) * -50;
        B(px, py, 24, 32, C.paper);
        E(px + 12, py, 2, 2, C.ink);
        R(px + 4, py + 6, 11, 2, i === 1 ? C.blue : C.red);
        for (let k = 0; k < 5; k++) R(px + 4, py + 11 + k * 4, 16 - rnd(i * 5 + k) * 7, 1, C.line);
      }
    }
    E(x, y - 1, 48, 4, C.woodD);
    const up = 10 + n * 46 - out * 46,
      tap = n > 0 && n < 1 ? Math.floor(t * 9) % 9 : -1;
    B(x - 26, y - 46 - up, 52, up + 8, C.paper);
    for (let i = 0; i < Math.floor((up - 6) / 5); i++)
      R(x - 20, y - 41 - up + i * 5, i % 4 ? 38 - rnd(i) * 14 : 20, 2, i % 4 ? C.line : C.red);
    B(x - 42, y - 43, 84, 8, '#4a342c');
    R(x - 42, y - 43, 84, 2, '#75594c');
    [-47, 43].forEach((d) => B(x + d, y - 42, 4, 6, C.crD));
    B(x - 40, y - 34, 80, 32, C.teal);
    R(x - 40, y - 34, 80, 3, C.tealL);
    R(x - 40, y - 6, 80, 4, '#4b8f84');
    B(x - 14, y - 30, 28, 4, C.cr);
    for (let q = 0; q < 3; q++)
      for (let k = 0; k < 9; k++) {
        const d = (q * 4 + k) % 9 === tap ? 1 : 0;
        R(x - 34 + k * 8, y - 23 + q * 6 + d, 5, 4, C.o);
        R(x - 34 + k * 8, y - 23 + q * 6 + d, 5, 3, C.cr);
      }
    cat(236, by + 5, t, true);
  }

  // Where the phone stands, so its cord can start there.
  const spot = (w) => ({ cx: w < 330 ? Math.round(w * 0.36) : Math.round(w / 2) - 8, by: 144 });
  // mood: 'lost' (nobody is recording), 'talk', 'listen', 'happy' or 'sleep'
  function hero(t, s) {
    const small = W < 330,
      by = 142,
      cx = spot(W).cx,
      on = s.mood === 'talk' || s.mood === 'listen',
      off = s.mood === 'happy' || s.mood === 'sleep';
    const wx = small ? -70 : Math.max(16, cx - 200),
      bx = small ? W - 107 : Math.min(W - 130, cx + 94),
      boY = small ? 6 : 30;
    wall(H);
    if (!small) win(wx, 18, t);
    board(bx, boY, s.lines);
    desk(by - 8);
    if (!small) {
      bell(wx + 22, 13, t, s.chime || 0);
      if (W > 400) mug(bx + 66, by + 3, t);
      cat(wx + 62, by + 5, t, on || s.mood === 'happy');
    }
    // The words blow out of the window, until someone records them.
    if (s.mood === 'lost' || s.mood === 'talk')
      for (let i = 0; i < 7; i++) {
        const p = (t * (on ? 0.3 : 0.13) + i / 7) % 1,
          sx = cx + (on ? 26 : -30),
          sy = by - 98,
          ex = on ? bx + 34 : small ? -20 : wx + 40,
          ey = on ? boY + 22 : 48;
        if (on && i % 2) continue;
        const x = sx + (ex - sx) * p + Math.sin(p * 9 + i) * (on ? 2 : 6),
          y =
            sy +
            (ey - sy) * p -
            Math.sin(p * Math.PI) * (on ? 12 : 26) +
            Math.sin(p * 14 + i * 2) * (on ? 2 : 5);
        if (p < 0.95) slip(x, Math.max(2, y), t, i);
      }
    phone(cx, by + 2, s.mood === 'lost' ? 'talk' : s.mood === 'listen' ? '' : s.mood, t, off ? 0 : 14);
    if (asleep)
      for (let i = 0; i < 3; i++) {
        const p = (t * 0.35 + i / 3) % 1,
          x = cx + 40 + p * 14,
          y = by - 86 - p * 26,
          z = 3 + Math.round(p * 3);
        R(x, y, z, 1, '#f3e3bd', 1);
        R(x, y + z, z, 1, '#f3e3bd', 1);
        for (let k = 0; k < z; k++) R(x + z - 1 - k, y + k, 1, 1, '#f3e3bd', 1);
      }
  }

  return {
    spot,
    draw(ctx, name, w, h, t, s) {
      g = ctx;
      W = w;
      H = h;
      asleep = name === 'night' ? 1 : 0;
      night = asleep || (s.dark ? 1 : 0);
      if (name === 'hero') hero(t, s);
      if (name === 'night') hero(t, { mood: 'sleep', lines: 5 });
      if (name === 'laptop') laptop(t);
      if (name === 'whisper') whisper(t);
      if (name === 'write') write(t);
    },
  };
})();
