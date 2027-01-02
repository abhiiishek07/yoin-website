// Every page uses this file: the moving pictures, the phone call, the cord, day and night, and the download button.

// The newest Apple-checked version, always at this address. Leave it empty and the button says it isn't open yet.
const DOWNLOAD = 'https://github.com/abhiiishek07/yoin-website/releases/latest/download/Yoin.dmg';

{
  const $ = (id) => document.getElementById(id),
    still = matchMedia('(prefers-reduced-motion: reduce)');
  let mood = 'lost',
    rang = -9,
    lines = 0;

  // Day or night: the same as the visitor's computer, until they choose. The small script at the top of each page sets it before anything shows.
  const root = document.documentElement,
    mac = matchMedia('(prefers-color-scheme: dark)'),
    sw = $('theme');
  const chosen = (v) => {
    try {
      if (v) localStorage.setItem('theme', v);
      return localStorage.getItem('theme');
    } catch {
      return v;
    }
  };
  const look = (v) => {
    root.dataset.theme = v;
    const next = v === 'dark' ? 'Switch to day' : 'Switch to night';
    sw.setAttribute('aria-label', next);
    sw.title = next;
    document.querySelector('meta[name=theme-color]').content = v === 'dark' ? '#2a2119' : '#fbe3c0';
  };
  look(root.dataset.theme || 'light');
  sw.addEventListener('click', () => {
    const v = root.dataset.theme === 'dark' ? 'light' : 'dark';
    chosen(v);
    look(v);
    last = -1e9;
  });
  mac.addEventListener('change', () => {
    if (!chosen()) look(mac.matches ? 'dark' : 'light');
  });

  // The telephone on the first page. Until you press Record it, the words blow away. Then they are written down as they are said.
  if ($('record')) {
    const button = $('record'),
      said = $('said'),
      count = $('count'),
      voice = new Audio();
    let turn = 0;
    const script = [...document.querySelectorAll('#talk .say')].map((l) => [
      l.querySelector('b').textContent,
      l.querySelector('.t').textContent,
    ]);
    const line = (who, text) => {
      said.replaceChildren();
      if (who) {
        const b = document.createElement('b');
        b.textContent = who;
        if (who !== 'You') b.className = 'who';
        said.append(b, ' ');
      }
      const words = text.split(' ').map((w) => {
        const s = document.createElement('span');
        s.textContent = w + ' ';
        s.style.visibility = 'hidden';
        return s;
      });
      said.append(...words);
      $('heard').textContent = `${who} ${text}`;
      return words;
    };
    // Shows the words in time with the voice. If the sound can't play, they still come out at talking speed.
    const speak = (words, mine, file) =>
      new Promise((done) => {
        let sound = false,
          over = false;
        const start = performance.now(),
          guess = words.length * 270,
          from = Math.floor(lines);
        if (file) {
          voice.src = file;
          voice.onended = () => {
            over = true;
          };
          voice.play().then(
            () => {
              sound = true;
            },
            () => {},
          );
        }
        const step = () => {
          if (turn !== mine) return done();
          const p = over
              ? 1
              : sound && voice.duration
                ? (voice.currentTime / voice.duration) * 1.08
                : file && performance.now() - start < 400
                  ? 0
                  : (performance.now() - start) / guess,
            end = sound && voice.duration ? over : p >= 1;
          words.forEach((w, i) => {
            if (end || i < p * words.length) w.style.visibility = '';
          });
          lines = from + (end ? 1 : Math.max(0.01, Math.min(0.99, p)));
          if (end) done();
          else setTimeout(step, 40);
        };
        step();
      });
    const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
    const stop = (text) => {
      turn++;
      voice.pause();
      mood = 'happy';
      if (text) said.textContent = text;
      button.textContent = 'Play it again';
      button.classList.remove('on');
      count.textContent = '';
      count.classList.remove('on');
    };
    button.addEventListener('click', async () => {
      if (mood === 'talk' || mood === 'listen')
        return stop('Stopped. What they said so far is on the board.');
      document.dispatchEvent(new Event('hush'));
      const mine = ++turn;
      lines = 0;
      mood = 'listen';
      button.textContent = 'Stop';
      button.classList.add('on');
      count.textContent = 'Recording';
      count.classList.add('on');
      for (let i = 0; i < script.length; i++) {
        const [who, text] = script[i];
        mood = who === 'You' ? 'listen' : 'talk';
        await speak(line(who, text), mine, `assets/line-${i + 1}.m4a`);
        if (turn !== mine) return;
        mood = 'listen';
        rang = performance.now() / 1000;
        await wait(650);
        if (turn !== mine) return;
      }
      await speak(line('', 'You talked. Yoin wrote it all down.'), mine);
      if (turn === mine) stop();
    });
    document.addEventListener('quiet', () => {
      if (mood === 'talk' || mood === 'listen') stop('Stopped. What they said so far is on the board.');
    });
  }

  // Only the pictures on the screen are painted, about 20 times a second.
  const shown = new Map(),
    eye = new IntersectionObserver((es) => es.forEach((e) => shown.set(e.target, e.isIntersecting)), {
      rootMargin: '100px',
    });
  const canvases = [...document.querySelectorAll('canvas[data-scene]')];
  canvases.forEach((c) => {
    eye.observe(c);
    shown.set(c, true);
  });
  const dot = () => (innerWidth < 1180 ? 2 : 3); // how large one pixel of the big pictures is
  let last = -1e9;
  const paint = (now) => {
    requestAnimationFrame(paint);
    if (now - last < (still.matches ? 250 : 48)) return;
    last = now;
    for (const c of canvases)
      if (shown.get(c) && c.clientWidth) {
        const name = c.dataset.scene,
          wide = name === 'hero' || name === 'night',
          w = wide ? Math.round(c.clientWidth / dot()) : 300,
          h = wide ? 184 : 150;
        if (c.width !== w || c.height !== h) {
          c.width = w;
          c.height = h;
        }
        scenes.draw(c.getContext('2d'), name, w, h, still.matches ? 4.6 : now / 1000, {
          mood,
          lines,
          dark: root.dataset.theme === 'dark',
          chime: Math.max(0, 1 - (now / 1000 - rang) / 1.4),
        });
      }
  };

  // The phone's cord runs down the page between the words and the pictures.
  const lay = () => {
    const hero = $('call');
    if (!hero) return;
    const main = $('main'),
      W = main.clientWidth,
      top = main.getBoundingClientRect().top,
      at = (e) => {
        const r = e.getBoundingClientRect();
        return { x: r.left, r: r.right, y: r.top - top, b: r.bottom - top };
      };
    const k = dot(),
      first = at(hero.querySelector('canvas')),
      end = at($('get').querySelector('canvas')),
      p = scenes.spot(Math.round(W / k));
    const wide = document.querySelector('.wide').getBoundingClientRect(),
      side = wide.left > 40 ? wide.left - 32 : wide.left / 2;
    const runs = [...document.querySelectorAll('[data-cord]')].map((s) => {
      const a = at(s),
        tell = s.querySelector('.tell'),
        thing = s.querySelector('.thing');
      let x = s.dataset.cord === 'right' || (s.dataset.cord === 'end' && W >= 660) ? W - side : side;
      if (tell) {
        const l = at(tell),
          q = at(thing),
          one = l.x < q.x ? l : q,
          two = one === l ? q : l;
        if (two.x >= one.r) x = (one.r + two.x) / 2;
      }
      return { x, y: a.y };
    });
    const x0 = (p.cx - 47) * k,
      y0 = first.y + (p.by - 3) * k,
      bend = 44;
    let x = x0,
      d = `M${x0 + 12} ${y0}Q${x0} ${y0} ${x0} ${y0 + 22}`;
    runs[0].y += 30;
    runs.forEach((q) => {
      d += `V${q.y - bend}C${x} ${q.y + 8} ${q.x} ${q.y - 8} ${q.x} ${q.y + bend}`;
      x = q.x;
    });
    const ye = end.y + (p.by - 3) * k,
      way = x > W / 2 ? 1 : -1,
      xe = (p.cx + way * 47) * k;
    d +=
      Math.abs(x - xe) < 80
        ? `V${ye - 40}Q${x} ${ye} ${xe - way * 12} ${ye}`
        : `V${ye - 10}Q${x} ${ye + 34} ${x - way * 40} ${ye + 34}H${xe + way * 34}Q${xe + way * 6} ${ye + 34} ${xe - way * 12} ${ye}`;
    const s = $('cord');
    s.setAttribute('viewBox', `0 0 ${W} ${main.offsetHeight}`);
    s.style.height = main.offsetHeight + 'px';
    s.querySelectorAll('path').forEach((q) => q.setAttribute('d', d));
  };
  lay();
  if ($('call')) {
    new ResizeObserver(lay).observe($('main'));
    document.fonts?.ready.then(lay);
  }
  paint(performance.now());

  // On the real site the links lose their ".html". Opened from a folder, they need it.
  if (location.hostname === 'useyoin.com') {
    document.querySelectorAll('a[href$=".html"], a[href*=".html#"]').forEach((a) => {
      a.setAttribute('href', '/' + a.getAttribute('href').replace(/(index)?\.html(?=#|$)/, ''));
    });
  }
  // How many free keys are left, counted by Polar. Without an answer the page stays as it is written.
  if (document.querySelector('[data-gone]'))
    fetch('https://keys.useyoin.com/')
      .then((r) => (r.ok ? r.json() : null))
      .then((k) => {
        if (!Number.isInteger(k?.left)) return;
        document.querySelectorAll('[data-left]').forEach((p) => {
          p.textContent = k.left === 1 ? 'Last free key' : `${k.left} free keys left`;
          p.hidden = k.left < 1;
        });
        if (k.left < 1) document.querySelectorAll('[data-gone]').forEach((p) => (p.textContent = p.dataset.gone));
      })
      .catch(() => {});
  document.querySelectorAll('.download').forEach((a) => {
    if (DOWNLOAD) a.href = DOWNLOAD;
    else {
      a.textContent = 'Download opens soon';
      a.setAttribute('aria-disabled', 'true');
    }
  });
}
