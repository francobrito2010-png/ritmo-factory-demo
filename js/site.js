/* Ritmo Factory — demo de Franco Brito. Datos de ejemplo: cámbialos aquí. */
(() => {
  const PRECIO = 240;
  const COLORES = {
    brasa: { n: 'Brasa', hex: '#f9410e', agotadas: [37, 45] },
    lima: { n: 'Lima', hex: '#d2f912', agotadas: [40] },
    voltio: { n: 'Voltio', hex: '#256bf9', agotadas: [36, 44, 46] },
    rosa: { n: 'Rosa', hex: '#f93888', agotadas: [43] }
  };
  const TALLAS = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47];
  /* x, y: punto de la foto donde se posa la lupa (0–1) */
  const ZONAS = [
    { n: 'Malla', x: .36, y: .5, v: '198', u: 'g', t: 'Es lo que pesa cada zapatilla en la talla 42.' },
    { n: 'Espuma', x: .4, y: .8, v: '38', u: 'mm', t: 'Es la altura en el talón. En la punta baja a 30.' },
    { n: 'Placa', x: .74, y: .58, v: '1,2', u: 'mm', t: 'Es el grosor del carbono. Fino para doblarse, duro para volver.' },
    { n: 'Suela', x: .1, y: .86, v: '2', u: 'mm', t: 'Es la goma justa: agarra sin sumar peso.' }
  ];
  const METAS = [['5 km', 5], ['10 km', 10], ['Media', 21.0975], ['Maratón', 42.195]];
  /* Capas en unidades de la foto (898 × 1163). fin: separadas; ini: montadas dentro de la zapatilla */
  const CAPAS = [
    { fin: [31, 0, 860], ini: [61, 369, 832], h: 369, z: 3 },
    { fin: [37, 485, 833], ini: [72, 636, 760], h: 54, z: 2 },
    { fin: [113, 661, 683], ini: [160, 672, 560], h: 60, z: 2 },
    { fin: [0, 818, 898], ini: [0, 606, 894], h: 187, z: 4 },
    { fin: [31, 1094, 838], ini: [94, 730, 792], h: 69, z: 1 }
  ];

  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ls = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  const PT = window.PT || {};
  let lang = ls.get('ritmo-idioma') || (navigator.language || '').slice(0, 2);
  if (lang !== 'pt') lang = 'es';
  const t = s => lang === 'pt' ? PT[s] || s : s;
  const loc = () => lang === 'pt' ? 'pt-PT' : 'es-ES';
  const eur = n => new Intl.NumberFormat(loc(), { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n);
  const limita = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const foto = (n, c) => `img/${n}-${c}.webp`;

  const est = { color: 'brasa', talla: 42, zona: 0 };
  const bolsa = [];

  /* ---------- Rayos de velocidad ---------- */
  const rayo = (caja, dur) => {
    const i = document.createElement('i'), an = 80 + Math.random() * 260;
    Object.assign(i.style, { top: 6 + Math.random() * 88 + '%', width: an + 'px' }); caja.append(i);
    i.animate([{ transform: `translateX(${-an}px)`, opacity: 0 }, { opacity: .85, offset: .3 }, { transform: `translateX(${innerWidth + 20}px)`, opacity: 0 }], { duration: dur * (.7 + Math.random() * .6), easing: 'linear' }).onfinish = () => i.remove();
  };

  /* ---------- Color: la zapatilla sale corriendo y entra la siguiente ---------- */
  const z = $('#z'), hero = $('.hero'), ola = $('#ola');
  let cambio = 0;
  const carga = src => { const i = new Image(); i.src = src; return i.decode().catch(() => {}); };
  const pinta = c => {
    $$('[data-img]').forEach(i => { if (i !== z) i.src = foto(i.dataset.img, c); });
    document.body.dataset.color = c;
    $$('[data-colores] button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c));
    $$('[data-nombre]').forEach(e => { e.textContent = t(COLORES[c].n); });
    if (COLORES[c].agotadas.includes(est.talla)) est.talla = TALLAS.find(x => !COLORES[c].agotadas.includes(x) && x >= est.talla) || 42;
    pTallas();
  };
  const color = async c => {
    if (c === est.color) return;
    est.color = c; const yo = ++cambio, h = COLORES[c].hex;
    pinta(c);
    const visible = hero.getBoundingClientRect().bottom > 120;
    await carga(foto('zapatilla', c)); if (yo !== cambio) return;
    hero.classList.remove('listo'); /* las medidas se borran y se vuelven a dibujar */
    const fin = () => { hero.style.setProperty('--h', h); z.src = foto('zapatilla', c); requestAnimationFrame(() => hero.classList.add('listo')); };
    if (quieto || !visible) return fin();
    for (let i = 0; i < 16; i++) setTimeout(rayo, i * 32, $('#rayos'), 520);
    ola.style.setProperty('--h', h);
    const o = ola.animate([{ clipPath: 'polygon(0 0, 0 0, -18% 100%, 0 100%)' }, { clipPath: 'polygon(0 0, 122% 0, 100% 100%, 0 100%)' }], { duration: 760, delay: 130, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'both' });
    z.style.filter = 'url(#rp-barrido)';
    await z.animate([{ translate: '0 0' }, { translate: '-5% 0', offset: .3 }, { translate: '125vw 0' }], { duration: 430, easing: 'cubic-bezier(.6,0,.9,.5)' }).finished.catch(() => {});
    if (yo !== cambio) { o.cancel(); return; }
    z.src = foto('zapatilla', c);
    const e = z.animate([{ translate: '-125vw 0' }, { translate: '3% 0', offset: .72 }, { translate: '0 0' }], { duration: 760, easing: 'cubic-bezier(.16,.9,.3,1)' });
    setTimeout(() => { z.style.filter = ''; }, 240);
    await Promise.all([e.finished, o.finished]).catch(() => {});
    if (yo === cambio) fin();
    o.cancel();
  };
  if (matchMedia('(hover: hover)').matches && !quieto) {
    hero.addEventListener('pointermove', e => { z.style.setProperty('--ry', (e.clientX / innerWidth - .5) * 16 + 'deg'); z.style.setProperty('--rx', (.5 - e.clientY / innerHeight) * 12 + 'deg'); });
    hero.addEventListener('pointerleave', () => { z.style.setProperty('--ry', '0deg'); z.style.setProperty('--rx', '0deg'); });
  }

  /* ---------- Por dentro ---------- */
  const dentro = $('.dentro'), capas = $$('.capa'), notas = $$('.notas li'), entera = $('.pila__e');
  CAPAS.forEach((c, i) => {
    const [x, y, w] = c.fin; Object.assign(capas[i].style, { left: x / 8.98 + '%', top: y / 11.63 + '%', width: w / 8.98 + '%', zIndex: c.z });
  });
  const colocaNotas = () => CAPAS.forEach((c, i) => { notas[i].style.top = (c.fin[1] + (innerWidth <= 820 ? c.h + 22 : c.h / 2)) / 11.63 + '%'; });
  const suave = v => v * v * (3 - 2 * v);
  const abre = () => {
    const r = dentro.getBoundingClientRect(), p = quieto ? 1 : limita(-r.top / (r.height - innerHeight));
    if (!quieto && (r.top > innerHeight || r.bottom < 0)) return;
    $('#pila').style.setProperty('--a', suave(limita((p - .1) / .5)));
    const u = $('#pila').offsetWidth / 898, ver = limita((p - .04) / .07);
    entera.style.opacity = 1 - ver;
    if (innerWidth > 820) $('#pila').style.setProperty('--e', 1 + .32 * (1 - suave(limita((p - .06) / .46)))); /* empieza grande y se aleja al abrirse */
    CAPAS.forEach((c, i) => {
      const e = suave(limita((p - .1 - (i === 0 || i === 4 ? 0 : i === 3 ? .04 : .1)) / .48)), q = 1 - e;
      const s = 1 + (c.ini[2] / c.fin[2] - 1) * q;
      capas[i].style.opacity = ver;
      capas[i].style.transform = `translate(${(c.ini[0] - c.fin[0]) * q * u}px, ${(c.ini[1] - c.fin[1]) * q * u}px) scale(${s})`;
      notas[i].style.opacity = limita((e - .82) / .16);
    });
  };

  /* ---------- De cerca: lupa propia ---------- */
  const cf = $('#cerca-foto'), lente = $('#lente'), li = lente.querySelector('img'), AUM = 2.1;
  const pos = { x: ZONAS[0].x, y: ZONAS[0].y, tx: ZONAS[0].x, ty: ZONAS[0].y }; let raf = 0;
  const lupa = () => {
    raf = 0; const W = cf.offsetWidth, H = cf.offsetHeight, R = lente.offsetWidth / 2;
    pos.x += (pos.tx - pos.x) * (quieto ? 1 : .14); pos.y += (pos.ty - pos.y) * (quieto ? 1 : .14);
    li.style.width = W * AUM + 'px';
    lente.style.transform = `translate(${pos.x * W}px, ${pos.y * H}px)`;
    li.style.transform = `translate(${R - pos.x * W * AUM}px, ${R - pos.y * H * AUM}px)`;
    if (Math.abs(pos.tx - pos.x) + Math.abs(pos.ty - pos.y) > .0008) mueve();
  };
  const mueve = () => { raf ||= requestAnimationFrame(lupa); };
  const pZona = () => {
    const q = ZONAS[est.zona];
    $('#zonas').innerHTML = ZONAS.map((y, i) => `<button type="button" class="rp-pill" data-z="${i}" aria-pressed="${i === est.zona}">${t(y.n)}</button>`).join('');
    $('#z-nom').textContent = t(q.n);
    $('#z-tramo').innerHTML ||= ZONAS.map(y => `<i style="left:${y.x * 100}%"></i>`).join('');
    [...$('#z-tramo').children].forEach((n, i) => n.classList.toggle('on', i === est.zona));
    $$('#cerca-foto .anilla').forEach((n, i) => n.classList.toggle('on', i === est.zona));
    $('#z-num').innerHTML = `${q.v}<span class="rp-uni">${q.u}</span>`; $('#z-txt').textContent = t(q.t);
    pos.tx = q.x; pos.ty = q.y; mueve();
  };
  cf.addEventListener('pointermove', e => { const r = cf.getBoundingClientRect(); pos.tx = limita((e.clientX - r.left) / r.width); pos.ty = limita((e.clientY - r.top) / r.height); mueve(); });
  cf.addEventListener('pointerleave', () => { pos.tx = ZONAS[est.zona].x; pos.ty = ZONAS[est.zona].y; mueve(); });
  ZONAS.forEach((y, i) => { const n = document.createElement('i'); n.className = 'anilla'; n.style.cssText = `left:${y.x * 100}%;top:${y.y * 100}%`; n.addEventListener('click', () => { est.zona = i; pZona(); }); cf.append(n); });
  $('#z-sig').addEventListener('click', () => { est.zona = (est.zona + 1) % ZONAS.length; pZona(); });
  $('#zonas').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; est.zona = +b.dataset.z; pZona(); $(`#zonas [data-z="${est.zona}"]`).focus({ preventScroll: true }); });
  new ResizeObserver(() => { mueve(); colocaNotas(); abre(); }).observe(cf);

  /* ---------- Tu ritmo ---------- */
  const r = $('#r');
  const reloj = s => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
  const ritmo = () => {
    const s = +r.value; $('#r-num').textContent = reloj(s);
    r.style.setProperty('--v', (s - r.min) / (r.max - r.min) * 100 + '%');
    r.setAttribute('aria-valuetext', `${reloj(s)} ${t('min por km')}`);
    $('#r-kmh').textContent = `${new Intl.NumberFormat(loc(), { maximumFractionDigits: 1 }).format(3600 / s)} km/h`;
    $('#metas').innerHTML = METAS.map(([n, k], i) => `<div class="${i === 3 ? 'encendida' : 'placa'}"><dt>${t(n)}</dt><dd>${reloj(s * k)}</dd></div>`).join('');
  };
  r.addEventListener('input', ritmo);
  let corre = false;
  const sopla = () => { if (!corre) return; const v = (+r.value - 180) / 300; rayo($('#rayos-r'), 420 + v * 1900); setTimeout(sopla, 70 + v * 420); };
  if (!quieto) new IntersectionObserver(([e]) => { const antes = corre; corre = e.isIntersecting; if (corre && !antes) sopla(); }, { threshold: .15 }).observe($('.ritmo'));

  /* ---------- Comprar ---------- */
  const pTallas = () => {
    const no = COLORES[est.color].agotadas;
    $('#tallas').innerHTML = TALLAS.map(x => `<button type="button" data-x="${x}" aria-pressed="${x === est.talla}"${no.includes(x) ? ` disabled aria-label="${x}, ${t('agotada')}"` : ''}>${x}</button>`).join('');
    /* Punto francés: talla = (pie + 1,5 cm) × 1,5 */
    $('#pie-cm').textContent = `${t('Pie de')} ${new Intl.NumberFormat(loc(), { maximumFractionDigits: 1 }).format(est.talla / 1.5 - 1.5)} cm`;
    $('#anade-t').textContent = `${t('Añadir la')} ${est.talla} ${t('a la bolsa')}`;
  };
  const cuenta = () => { $('#bolsa-n').textContent = bolsa.length; $('#pagar-ya').hidden = !bolsa.length; };
  const anade = async () => {
    bolsa.push({ color: est.color, talla: est.talla });
    const b = $('#bolsa');
    if (!quieto) {
      const o = $('.comprar__foto').getBoundingClientRect(), f = b.getBoundingClientRect(), i = new Image();
      i.src = foto('zapatilla', est.color) .replace('.webp', '-s.webp'); i.alt = ''; i.className = 'vuela'; i.style.cssText = `left:${o.left + o.width * .1}px;top:${o.top + o.height * .22}px;width:${o.width * .8}px`; document.body.append(i);
      const dx = f.left + f.width / 2 - (o.left + o.width / 2), dy = f.top + f.height / 2 - (o.top + o.height * .22 + o.width * .19);
      i.animate([{ transform: 'none' }, { transform: `translate(${dx * .35}px, ${dy * .75 - 60}px) scale(.6) rotate(-16deg)`, offset: .55 }, { transform: `translate(${dx}px, ${dy}px) scale(.05) rotate(-20deg)`, opacity: .4 }], { duration: 850, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
      await new Promise(x => setTimeout(x, 830)); i.remove();
    }
    cuenta(); b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta');
    $('#anade-t').textContent = t('Añadida'); $('#c-voz').textContent = t('Añadida'); setTimeout(pTallas, 1300);
  };
  const caja = CAJA({ $, $$, t, loc, eur, foto, quieto, bolsa, COLORES, PRECIO, cuenta });
  $('#anade').addEventListener('click', anade);
  $('#bolsa').addEventListener('click', () => caja.abre());
  $('#pagar-ya').addEventListener('click', () => caja.abre());
  $('#tallas').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; est.talla = +b.dataset.x; pTallas(); $(`#tallas [data-x="${est.talla}"]`).focus({ preventScroll: true }); });

  /* ---------- Idioma ---------- */
  const muestras = () => $$('[data-colores]').forEach(d => { d.innerHTML = Object.entries(COLORES).map(([k, c]) => `<button type="button" data-c="${k}" aria-pressed="${k === est.color}" aria-label="${t(c.n)}" style="--m:${c.hex}"><span></span></button>`).join(''); });
  const idioma = () => {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'es';
    $$('[data-t]').forEach(e => { e.dataset.es ??= e.textContent.trim(); e.textContent = t(e.dataset.es); });
    $$('[data-tl]').forEach(e => { e.dataset.esl ??= e.getAttribute('aria-label'); e.setAttribute('aria-label', t(e.dataset.esl)); });
    $$('[data-ta]').forEach(e => { e.dataset.esa ??= e.alt; e.alt = t(e.dataset.esa); });
    const b = $('#idioma'); b.textContent = lang === 'pt' ? 'ES' : 'PT'; b.lang = lang === 'pt' ? 'es' : 'pt';
    b.setAttribute('aria-label', lang === 'pt' ? 'Cambiar a español' : 'Mudar para português');
    document.title = t('Ritmo Uno — Zapatilla de competición');
    muestras(); $$('[data-nombre]').forEach(e => { e.textContent = t(COLORES[est.color].n); }); pTallas(); pZona(); ritmo();
  };
  $('#idioma').addEventListener('click', () => { lang = lang === 'pt' ? 'es' : 'pt'; ls.set('ritmo-idioma', lang); idioma(); });
  document.addEventListener('click', e => { const b = e.target.closest('[data-colores] button'); if (b) color(b.dataset.c); });

  $('.pie__priv').addEventListener('click', () => { $('#privacidad').open = true; });

  /* ---------- Cabecera ---------- */
  const top = $('.top');
  let pend = false;
  const baja = () => { pend = false; top.classList.toggle('baja', scrollY > 40); abre(); $$('.top__nav a').forEach(a => { const c = $(a.hash).getBoundingClientRect(), si = c.top < innerHeight / 2 && c.bottom > innerHeight / 2; si ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); const k = $('#anade').getBoundingClientRect(); $('.barra').classList.toggle('fuera', k.top < innerHeight && k.bottom > 0); };
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(baja); } }, { passive: true });

  colocaNotas(); idioma(); baja(); cuenta(); setTimeout(() => hero.classList.add('listo'), 350);
  addEventListener('load', () => setTimeout(() => Object.keys(COLORES).forEach(c => carga(foto('zapatilla', c))), 1200));
})();
