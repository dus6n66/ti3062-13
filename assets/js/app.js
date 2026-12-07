/* Arranque de la aplicación. */
(function () {
  'use strict';
  function start() {
    if (!window.TI3062 || !window.TI3062.boot) {
      console.error('TI3062: no se cargó el núcleo de la aplicación.');
      return;
    }
    window.TI3062.boot();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
