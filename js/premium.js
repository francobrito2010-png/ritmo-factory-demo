/* Estilo Apple Premium — comportamientos. Sin dependencias. Se activa por atributos data-rp-*.
   Cargar con <script src="premium.js" defer></script>. Tras insertar HTML nuevo: RP.init(nodo). */
(() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  document.documentElement.classList.add('rp-js');

  /* Iconos: caja 24, trazo 1.5, puntas redondas. <i data-rp-icon="lupa"></i> */
  const ICONOS = {
    lupa: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    cerrar: '<path d="m6.5 6.5 11 11m0-11-11 11"/>',
    diagonal: '<path d="M7 17 17 7M8.5 7H17v8.5"/>',
    flecha: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
    atras: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
    menu: '<path d="M4 9h16M4 15h10"/>',
    tendencia: '<path d="m3.5 16.5 5.5-6 4 3.5 7-7.5M15 6.5h5v5"/>',
    corazon: '<path d="M12 19.5S4 15 4 9.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 8 1.7c0 5.7-8 10.2-8 10.2Z"/>',
    gota: '<path d="M12 3.5s6 6.2 6 10.7a6 6 0 0 1-12 0C6 9.700 12 3.500 12 3.500Z"/>',
    sol: '<circle cx="12" cy="12" r="3.800"/><path d="M12 3v1.800M12 19.200V21M3 12h1.800M19.200 12H21M5.600 5.600l1.300 1.300M17.100 17.100l1.300 1.300M18.400 5.600l-1.300 1.300M6.900 17.100l-1.300 1.300"/>',
    luna: '<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10Z"/>',
    viento: '<path d="M3.500 9h10a2.500 2.500 0 1 0-2.400-3.200M3.500 13h14a2.700 2.700 0 1 1-2.600 3.400M3.500 17h6.500"/>',
    reloj: '<circle cx="12" cy="12" r="8"/><path d="M12 7.500V12l3 2"/>',
    pin: '<path d="M12 20.500s6.500-5.700 6.500-10.500a6.500 6.500 0 0 0-13 0c0 4.800 6.500 10.500 6.500 10.500Z"/><circle cx="12" cy="10" r="2.200"/>',
    usuario: '<circle cx="12" cy="8" r="3.500"/><path d="M5 19.500c.6-3.600 3.400-5.500 7-5.500s6.400 1.900 7 5.500"/>',
    carrito: '<path d="M3.500 5h2.300l2 10h9.700l2-7.500H6.500"/><circle cx="9" cy="19" r="1.200"/><circle cx="16.500" cy="19" r="1.200"/>',
    play: '<path d="M8.500 6v12l9.500-6-9.500-6Z"/>',
    onda: '<path d="M4 10.500v3M8 7.500v9M12 4.500v15M16 8.500v7M20 10.500v3"/>',
    toque: '<path d="M10 13V6.500a1.700 1.700 0 0 1 3.400 0V12l3.900.9a2 2 0 0 1 1.500 2.300l-.4 2.300a3.500 3.500 0 0 1-3.400 3h-2.600a4 4 0 0 1-3.200-1.600L6 14.900a1.500 1.500 0 0 1 2.300-1.900L10 14.500M7.300 8.500a4.500 4.500 0 1 1 8.800 0"/>',
    ajustes: '<path d="M4 8h8M17 8h3M4 16h3M12 16h8"/><circle cx="14.500" cy="8" r="2.300"/><circle cx="9.500" cy="16" r="2.300"/>',
    calendario: '<rect x="4" y="5.500" width="16" height="14.500" rx="3.500"/><path d="M4 10.500h16M8.500 3.500v3.500M15.500 3.500v3.500"/>',
    telefono: '<path d="M8.500 4.500 6 4.800A2 2 0 0 0 4.300 7 15 15 0 0 0 17 19.700a2 2 0 0 0 2.200-1.700l.3-2.500-4-1.800-1.700 1.800a11 11 0 0 1-5.300-5.300l1.800-1.700-1.800-4Z"/>',
    mensaje: '<path d="M12 4.500c4.700 0 8.200 3.100 8.200 7s-3.500 7-8.200 7c-1 0-2-.1-2.900-.4L4.500 19.500l1.300-3.600a6.500 6.500 0 0 1-2-4.400c0-3.900 3.500-7 8.200-7Z"/>',
    estrella: '<path d="m12 4 2.400 5 5.600.7-4.100 3.800 1.100 5.500-5-2.700-5 2.700 1.100-5.500L4 9.700 9.600 9 12 4Z"/>',
    check: '<path d="m5.500 12.500 4.500 4.500 9-10"/>',
    casa: '<path d="m4 11 8-6.500 8 6.500v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7Z"/><path d="M10 20v-5h4v5"/>',
    chispa: '<path d="M12 4c.6 5 3 7.400 8 8-5 .6-7.400 3-8 8-.6-5-3-7.400-8-8 5-.6 7.400-3 8-8Z"/>'
  };

  const el = (t, a = {}) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); return n; };
  const nums = s => (s || '').split(',').map(Number);
  const alVer = (n, fn) => {
    const o = new IntersectionObserver(e => { if (e[0].isIntersecting) { o.disconnect(); fn(); } }, { threshold: .2 });
    o.observe(n);
  };
  const limpio = (n, cls, vb) => { n.textContent = ''; const s = el('svg', { viewBox: vb, class: cls, 'aria-hidden': 'true', preserveAspectRatio: 'none' }); n.append(s); return s; };

  const M = {
    icon(n) {
      n.classList.add('rp-ico'); n.setAttribute('aria-hidden', 'true');
      n.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICONOS[n.dataset.rpIcon] || ''}</svg>`;
    },

    /* <span data-rp-num="142580" data-dec="0">142.580</span> → cuenta y apaga la última parte */
    num(n) {
      const fin = +n.dataset.rpNum, dec = +(n.dataset.dec || 0), loc = n.dataset.loc || document.documentElement.lang || 'es';
      const f = new Intl.NumberFormat(loc, { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: 'always' });
      const pinta = v => {
        const t = f.format(v), m = t.match(/^(.*\d)([.,\s  ]\d+)$/);
        n.textContent = m ? m[1] : t;
        if (m) { const s = document.createElement('span'); s.className = 'rp-dec'; s.textContent = m[2]; n.append(s); }
      };
      pinta(fin);
      if (quieto) return;
      alVer(n, () => {
        const t0 = performance.now(), dur = 1400;
        const paso = t => { const p = Math.min(1, Math.max(0, (t - t0) / dur)); pinta(fin * (1 - (1 - p) ** 4)); if (p < 1) requestAnimationFrame(paso); };
        requestAnimationFrame(paso);
      });
    },

    /* Regla de ticks: data-rp-regla="0.62" (posición 0–1) */
    regla(n) {
      const v = +n.dataset.rpRegla, N = +(n.dataset.n || 41), s = limpio(n, 'rp-regla', `0 0 ${N * 8} 44`), a = Math.round(v * (N - 1));
      for (let i = 0; i < N; i++) {
        const on = i === a, d = Math.abs(i - a), h = on ? 40 : i % 5 ? 14 : 22;
        s.append(el('line', { x1: i * 8 + 4, x2: i * 8 + 4, y1: 44 - h, y2: 44, stroke: 'currentColor', 'stroke-width': on ? 2.5 : 1.2, opacity: on ? 1 : Math.max(.22, .7 - d * .04), 'stroke-linecap': 'round' }));
      }
    },

    /* Barras finas alrededor de un eje: data-rp-barras="3,5,-2,9…" */
    barras(n) {
      const d = nums(n.dataset.rpBarras), mx = Math.max(...d.map(Math.abs)), W = d.length * 10, s = limpio(n, 'rp-barras', `0 0 ${W} 150`), y0 = 105;
      s.append(el('line', { x1: 0, x2: W, y1: y0, y2: y0, stroke: 'currentColor', opacity: .3, 'stroke-dasharray': '3 4', 'vector-effect': 'non-scaling-stroke' }));
      d.forEach((v, i) => {
        const h = Math.max(4, Math.abs(v) / mx * (v > 0 ? 98 : 40)), y = v > 0 ? y0 - h : y0;
        const r = el('rect', { x: i * 10 + 3.6, y, width: 2.8, height: h, rx: 1.4, fill: 'currentColor' });
        s.append(r);
        if (!quieto) {
          r.style.cssText = `transform-origin:0 ${y0}px;transform:scaleY(0)`;
          alVer(n, () => { r.style.transition = `transform .9s cubic-bezier(.22,1,.36,1) ${i * 14}ms`; r.style.transform = 'none'; });
        }
      });
    },

    /* Histograma de puntos: data-rp-nube="1,2,4,3…" data-foco="8,16" (tramo brillante) */
    nube(n) {
      const d = nums(n.dataset.rpNube), [a, b] = n.dataset.foco ? nums(n.dataset.foco) : [0, d.length], mx = Math.max(...d);
      const s = limpio(n, 'rp-nube', `0 0 ${d.length * 8} ${mx * 8}`); s.setAttribute('preserveAspectRatio', 'xMidYMax meet');
      d.forEach((v, i) => { for (let k = 0; k < v; k++) s.append(el('circle', { cx: i * 8 + 4, cy: (mx - k) * 8 - 4, r: 1.7, fill: 'currentColor', opacity: i >= a && i < b ? 1 : .4 })); });
    },

    /* Esfera de reloj: data-rp-dial="0.5" (aguja 0–1 en el arco inferior) */
    dial(n) {
      const v = +n.dataset.rpDial, s = limpio(n, 'rp-dial', '0 0 200 200'), N = 61, a = Math.round(v * (N - 1));
      for (let i = 0; i < N; i++) {
        const g = Math.PI * (1 - i / (N - 1)), on = i === a, r1 = 96, r2 = on ? 70 : i % 5 ? 91 : 87;
        s.append(el('line', { x1: 100 + r1 * Math.cos(g), y1: 100 + r1 * Math.sin(g), x2: 100 + r2 * Math.cos(g), y2: 100 + r2 * Math.sin(g), stroke: 'currentColor', 'stroke-width': on ? 1.8 : .8, opacity: on ? 1 : .55, 'stroke-linecap': 'round' }));
      }
    },

    /* Lupa real: duplica el contenido ampliado. data-rp-lupa="1.7" data-d="120" data-x=".6" data-y=".4" */
    lupa(n) {
      const z = +n.dataset.rpLupa || 1.7, dm = +(n.dataset.d || 120), r = dm / 2;
      const copia = document.createElement('div'); copia.className = 'rp-lupa__copia ' + [...n.classList].join(' ');
      copia.classList.remove('rp-lupa-zona', 'rp-visto'); copia.innerHTML = n.innerHTML;
      copia.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
      copia.querySelectorAll('.rp-barras rect').forEach(e => e.removeAttribute('style'));
      copia.querySelectorAll('[data-rp-entra],[data-rp-monta]').forEach(e => e.classList.add('rp-visto'));
      const lente = document.createElement('div'); lente.className = 'rp-lupa'; lente.inert = true; lente.setAttribute('aria-hidden', 'true');
      lente.style.setProperty('--rp-d', dm + 'px'); lente.append(copia);
      n.classList.add('rp-lupa-zona'); n.append(lente);
      let x, y, tx, ty, raf = 0, dentro = false;
      const base = () => { tx = n.clientWidth * +(n.dataset.x || .6); ty = n.clientHeight * +(n.dataset.y || .45); };
      const pon = () => { lente.style.transform = `translate(${x - r}px,${y - r}px)`; copia.style.transform = `translate(${r - x * z}px,${r - y * z}px) scale(${z})`; };
      const mide = () => { copia.style.cssText += `;width:${n.clientWidth}px;height:${n.clientHeight}px;margin:0;border-radius:0`; if (!dentro) { base(); x = tx; y = ty; } pon(); };
      const anda = () => { x += (tx - x) * .16; y += (ty - y) * .16; pon(); raf = Math.abs(tx - x) + Math.abs(ty - y) > .2 ? requestAnimationFrame(anda) : 0; };
      const va = () => { if (quieto) { x = tx; y = ty; pon(); } else if (!raf) raf = requestAnimationFrame(anda); };
      n.addEventListener('pointermove', e => { const c = n.getBoundingClientRect(); dentro = true; tx = e.clientX - c.left; ty = e.clientY - c.top; va(); });
      n.addEventListener('pointerleave', () => { dentro = false; base(); va(); });
      new ResizeObserver(mide).observe(n); mide();
    },

    /* Inclinación 3D suave, solo con ratón */
    inclina(n) {
      if (quieto || !matchMedia('(hover: hover)').matches) return;
      const g = +n.dataset.rpInclina || 6;
      n.addEventListener('pointermove', e => { const c = n.getBoundingClientRect(); n.style.transform = `perspective(1100px) rotateX(${(.5 - (e.clientY - c.top) / c.height) * g}deg) rotateY(${((e.clientX - c.left) / c.width - .5) * g}deg)`; });
      n.addEventListener('pointerleave', () => { n.style.transform = ''; });
    },

    entra(n) { if (n.dataset.rpEntra) n.style.setProperty('--rp-delay', n.dataset.rpEntra + 's'); alVer(n, () => n.classList.add('rp-visto')); },
    monta(n) { n.querySelectorAll('svg > *').forEach((p, i) => p.style.setProperty('--i', i)); alVer(n, () => n.classList.add('rp-visto')); },

    /* Orbe: mantener pulsado (ratón, dedo, espacio o Enter) */
    orbe(n) {
      const on = v => { n.classList.toggle('on', v); n.dispatchEvent(new CustomEvent('rp-orbe', { detail: v, bubbles: true })); };
      n.addEventListener('pointerdown', () => on(true));
      ['pointerup', 'pointerleave', 'pointercancel', 'blur', 'keyup'].forEach(t => n.addEventListener(t, () => n.classList.contains('on') && on(false)));
      n.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) on(true); });
      n.addEventListener('contextmenu', e => e.preventDefault());
    },

    /* Barra con lente deslizante. Marca el activo con aria-current="true" */
    dock(n) {
      const l = document.createElement('span'); l.className = 'rp-dock__lente'; n.prepend(l);
      const it = [...n.querySelectorAll('a,button')];
      const pon = () => { const a = it.find(i => i.hasAttribute('aria-current')) || it[0]; l.style.width = a.offsetWidth + 'px'; l.style.transform = `translateX(${a.offsetLeft}px)`; };
      n.addEventListener('click', e => { const a = e.target.closest('a,button'); if (!a) return; it.forEach(i => i.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true'); pon(); });
      new ResizeObserver(pon).observe(n); pon();
      n.addEventListener('rp-pon', pon); /* tras cambiar aria-current por código */
      /* Si los enlaces son #secciones, la lente sigue el scroll */
      const o = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; it.forEach(i => i.removeAttribute('aria-current')); it.find(i => i.hash === '#' + e.target.id)?.setAttribute('aria-current', 'true'); pon(); }), { rootMargin: '-45% 0px -50% 0px' });
      it.forEach(i => { const s = i.hash && document.getElementById(i.hash.slice(1)); if (s) o.observe(s); });
    }
  };

  /* Filtro de barrido horizontal para fotos (.rp-escena__foto) */
  const filtro = () => {
    if (document.getElementById('rp-barrido')) return;
    const d = document.createElement('div'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg><filter id="rp-barrido" x="-10%" y="0" width="120%" height="100%"><feGaussianBlur stdDeviation="26 3"/></filter></svg>';
    document.body.append(d);
  };

  const ORDEN = ['icon', 'num', 'regla', 'barras', 'nube', 'dial', 'inclina', 'entra', 'monta', 'orbe', 'dock', 'lupa'];
  const init = (raiz = document) => {
    filtro();
    for (const k of ORDEN) raiz.querySelectorAll(`[data-rp-${k}]`).forEach(n => {
      if (n.closest('.rp-lupa') || n['_rp_' + k]) return;
      n['_rp_' + k] = true; M[k](n);
    });
  };
  window.RP = { init, ICONOS };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', () => init()) : init();
})();
