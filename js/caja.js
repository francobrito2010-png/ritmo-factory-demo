/* Bolsa, pago de ejemplo y dorsal del pedido. No se cobra, no se envía y no se guarda nada. */
window.CAJA = ({ $, $$, t, loc, eur, foto, quieto, bolsa, COLORES, PRECIO, cuenta }) => {
  const caja = $('#caja'), PASOS = { vacia: 'c-vac', pago: 'c-tit', meta: 'c-meta-t' };
  const espera = ms => new Promise(r => setTimeout(r, quieto ? Math.min(ms, 250) : ms));
  let turno = 0; /* cambia al cerrar y corta lo que estuviera en marcha */
  const total = () => bolsa.length * PRECIO;

  const muestra = paso => {
    Object.keys(PASOS).forEach(p => { $('#c-' + p).hidden = p !== paso; });
    caja.setAttribute('aria-labelledby', PASOS[paso]); caja.scrollTop = 0; $('#' + PASOS[paso]).focus({ preventScroll: true });
  };
  const dentroDe = d => { const f = new Date(); f.setDate(f.getDate() + d); return new Intl.DateTimeFormat(loc(), { day: 'numeric', month: 'long' }).format(f); };
  const plazo = i => { const x = Math.round(total() / 3 * 100) / 100; return i < 2 ? x : total() - 2 * x; }; /* el último ajusta los céntimos */
  const tarjeta = n => `<div class="tarjeta"><span>${t('Tarjeta de ejemplo')}</span><b>${n}</b><span class="rp-fila"><span>ANA EJEMPLO</span><span>12/30</span></span></div>`;
  const DETALLE = {
    visa: () => tarjeta('4242 4242 4242 4242'),
    mastercard: () => tarjeta('5555 5555 5555 4444'),
    klarna: () => `<ol class="plazos">${[0, 30, 60].map((d, i) => `<li><b>${eur(plazo(i))}</b><span>${d ? dentroDe(d) : t('Hoy')}</span></li>`).join('')}</ol>`,
    mbway: () => `<div class="aviso"><img src="img/icono.svg" width="44" height="44" alt=""><p><b>Ritmo Factory</b><br>${t('Pide')} ${eur(total())}. ${t('Te llega este aviso al móvil y lo aceptas.')}</p></div>`
  };
  const metodo = () => {
    const m = $('[name="metodo"]:checked').value, k = m === 'klarna';
    $('#c-det').innerHTML = DETALLE[m]();
    $('#c-pagar-t').textContent = `${t('Pagar')} ${eur(k ? plazo(0) : total())}${k ? ' ' + t('hoy') : ''}`;
  };
  const lineas = () => {
    if (!bolsa.length) return muestra('vacia');
    $('#c-lineas').innerHTML = bolsa.map((l, i) => `<li><span class="lineas__f" style="--m:${COLORES[l.color].hex}"><img src="${foto('zapatilla', l.color).replace('.webp', '-s.webp')}" width="800" height="379" alt=""></span><span><b>Ritmo Uno ${t(COLORES[l.color].n)}</b><br>${t('Talla')} ${l.talla}</span><span>${eur(PRECIO)}</span><button type="button" data-q="${i}" aria-label="${t('Quitar')} Ritmo Uno ${t(COLORES[l.color].n)}, ${t('Talla').toLowerCase()} ${l.talla}">${t('Quitar')}</button></li>`).join('');
    $('#c-total').textContent = eur(total()); metodo();
  };
  const abre = () => {
    $('#c-pagar').disabled = false; $('#c-pagar').classList.remove('va');
    caja.showModal(); history.pushState({ caja: 1 }, ''); /* el botón «atrás» del móvil cierra la caja */
    if (bolsa.length) { muestra('pago'); lineas(); } else muestra('vacia');
  };
  const paga = async () => {
    const yo = turno, b = $('#c-pagar'); b.disabled = true; b.classList.add('va');
    $('#c-pagar-t').textContent = $('#c-voz').textContent = t('Comprobando el pago');
    await espera(1700); if (yo !== turno) return;
    const l = bolsa[0], n = bolsa.length; if (!l) return;
    $('#d-num').textContent = 1000 + Math.floor(Math.random() * 9000);
    $('#d-que').textContent = n === 1 ? `${t(COLORES[l.color].n)}, ${t('Talla').toLowerCase()} ${l.talla}` : `${n} ${t('pares')}`;
    $('#d-z').src = foto('zapatilla', l.color).replace('.webp', '-s.webp');
    $('.dorsal').style.setProperty('--m', COLORES[l.color].hex);
    $('#c-meta-t').textContent = t('Pagado. Este es tu dorsal.'); $('#c-envio').textContent = t('Ver el envío'); $('#c-envio').disabled = false;
    delete $('#carrera').dataset.p; bolsa.length = 0; cuenta(); muestra('meta');
  };
  const envio = async () => {
    const c = $('#carrera'), b = $('#c-envio'); if (c.dataset.p === '3') return caja.close();
    const yo = turno; b.disabled = true;
    for (const [i, x] of ['Preparando', 'En camino', 'En tu puerta'].entries()) {
      c.dataset.p = i + 1; $('#c-voz').textContent = t(x); await espera(i < 2 ? 1250 : 700); if (yo !== turno) return;
    }
    $('#c-meta-t').textContent = t('Han llegado. A correr.'); b.textContent = t('Terminar'); b.disabled = false; b.focus({ preventScroll: true });
  };

  $$('[name="metodo"]').forEach(r => r.addEventListener('change', metodo));
  $('#c-lineas').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; bolsa.splice(+b.dataset.q, 1); cuenta(); lineas(); if (bolsa.length) $('#c-tit').focus({ preventScroll: true }); });
  $('#c-pagar').addEventListener('click', paga);
  $('#c-envio').addEventListener('click', envio);
  $('#c-cerrar').addEventListener('click', () => caja.close());
  $('#c-elegir').addEventListener('click', () => { caja.close(); setTimeout(() => $('#comprar').scrollIntoView(), 60); });
  caja.addEventListener('close', () => { turno++; $('#c-voz').textContent = ''; if (history.state?.caja) history.back(); });
  addEventListener('popstate', () => { if (caja.open) caja.close(); });
  return { abre };
};
