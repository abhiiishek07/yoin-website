// Things to try: a pretend call you can play, and a page you can draw on.
{
  const $ = (id) => document.getElementById(id);

  // The pretend call: click a sentence to hear it, or look for a word.
  if ($('talk')) {
    const box = $('talk'),
      lines = [...box.querySelectorAll('.say')],
      bar = $('bar'),
      find = $('find'),
      voice = new Audio();
    let stop;
    const quiet = () => {
      clearTimeout(stop);
      voice.pause();
      lines.forEach((l) => l.classList.remove('on'));
    };
    lines.forEach((l, i) =>
      l.addEventListener('click', () => {
        const same = l.classList.contains('on');
        quiet();
        if (same) return;
        document.dispatchEvent(new Event('quiet'));
        const text = l.querySelector('.t').textContent;
        l.classList.add('on');
        bar.style.setProperty('--at', 12 + i * 19 + '%');
        voice.src = `assets/line-${i + 1}.m4a`;
        // If the sound can't play, the line still lights up for about as long.
        voice.play().catch((e) => {
          if (e.name !== 'AbortError') stop = setTimeout(quiet, 900 + text.length * 62);
        });
      }),
    );
    voice.addEventListener('ended', quiet);
    document.addEventListener('hush', quiet);
    const mark = () => {
      const q = find.value.trim().toLowerCase();
      let n = 0;
      lines.forEach((l) => {
        const t = l.querySelector('.t'),
          text = t.textContent,
          i = q ? text.toLowerCase().indexOf(q) : -1;
        if (i < 0) t.textContent = text;
        else {
          n++;
          const m = document.createElement('mark');
          m.textContent = text.slice(i, i + q.length);
          t.replaceChildren(text.slice(0, i), m, text.slice(i + q.length));
        }
      });
      $('found').textContent = q ? (n ? n + ' found' : 'Not said') : '';
    };
    find.addEventListener('input', mark);
    mark();
  }

  // Drawing on the shop page.
  if ($('page')) {
    const CIRCLE = 'M578 414C574 376 640 372 692 377C760 384 774 432 712 447C648 461 576 455 582 406';
    let ink = '',
      drawing = false;
    const page = $('page'),
      show = () => document.querySelectorAll('.ink').forEach((p) => p.setAttribute('d', ink || 'M0 0'));
    const dot = (e) => {
      const r = page.getBoundingClientRect();
      return `${(((e.clientX - r.left) / r.width) * 800).toFixed(0)} ${(((e.clientY - r.top) / r.height) * 470).toFixed(0)}`;
    };
    page.addEventListener('pointerdown', (e) => {
      drawing = true;
      try {
        page.setPointerCapture(e.pointerId);
      } catch {
        /* fine without */
      }
      ink = (ink === CIRCLE ? '' : ink) + `M${dot(e)}L${dot(e)}`;
      show();
    });
    page.addEventListener('pointermove', (e) => {
      if (drawing) {
        ink += 'L' + dot(e);
        show();
      }
    });
    ['pointerup', 'pointercancel'].forEach((n) =>
      page.addEventListener(n, () => {
        drawing = false;
      }),
    );
    $('auto').addEventListener('click', () => {
      ink = CIRCLE;
      show();
    });
    $('clear').addEventListener('click', () => {
      ink = '';
      show();
    });
    ink = CIRCLE;
    show();
    document.querySelectorAll('.copy button').forEach((b) =>
      b.addEventListener('click', async () => {
        const name = b.textContent;
        if (name === 'Copied') return;
        try {
          await navigator.clipboard.writeText(
            'Maya said: “This button feels lost. Can it go up, next to the price?”\nMy note: Check it on a phone too.',
          );
          b.textContent = 'Copied';
        } catch {
          b.textContent = 'Not allowed';
        }
        setTimeout(() => {
          b.textContent = name;
        }, 1400);
      }),
    );
  }
}
