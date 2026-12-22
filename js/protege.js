/* © 2026 Franco Brito. Todos los derechos reservados.
   Freno a la copia casual: menú derecho, arrastrar, seleccionar, copiar, guardar e imprimir.
   No sustituye a la licencia: lo que un navegador muestra, alguien con conocimientos lo puede leer. */
(() => {
  const no = e => e.preventDefault();
  ['contextmenu', 'dragstart', 'selectstart', 'copy', 'cut'].forEach(n => document.addEventListener(n, no));
  addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && ['s', 'u', 'p'].includes(e.key.toLowerCase())) e.preventDefault();
  });
})();
