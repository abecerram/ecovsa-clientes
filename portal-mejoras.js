/* PORTAL · mejoras de uso aprobadas por Álvaro (28 dic 2026)
   · El botón «atrás» del aparato: cierra la ventana abierta; si no hay, vuelve a la pantalla anterior del portal, no lo saca.
   · En el celular, cada sede es una tarjeta: nada queda cortado.
   · Enlaces y separaciones con el mismo estilo en todo el portal. */
(function () {
  var st = document.createElement('style');
  st.textContent =
    '.main a:not(.btn){color:var(--marca);font-weight:650;text-decoration:none;border-bottom:1px solid #b9c8df}.main a:not(.btn):hover{border-color:currentColor}' +
    '.main h3 a:not(.btn){font-size:13.5px;letter-spacing:0;text-transform:none}' +
    '.w48{margin-bottom:14px}.w48+.r-alert,.in-prox+.r-alert,.w48-l+.r-alert{margin-top:14px}' +
    '.ent-av{margin:12px 0 0;padding:10px 12px;border-radius:10px;background:#eaf1fc;color:#14306b;font-size:14px;text-align:left}' +
    '@media(max-width:820px){.in-top{gap:10px;margin-bottom:14px}.in-top .btn{margin:0}.in-top .bajada{margin-bottom:0}' +
    '.corp-listwrap{overflow:visible;border:0;background:none}.corp-list{min-width:0;display:block}.corp-list thead{display:none}.corp-list tbody{display:grid;gap:12px}' +
    '.corp-list tr{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px;padding:16px;background:#fff;border:1px solid var(--linea);border-radius:14px}' +
    '.corp-list td{display:block;padding:0;border:0;min-width:0;font-size:14.5px}.corp-list td[data-t]:before{content:attr(data-t);display:block;font-size:12.5px;color:var(--gris);margin-bottom:1px}' +
    '.corp-list .cl-n,.corp-list .cl-a{grid-column:1/-1}.corp-list .cl-n b{font-size:16px}.corp-list .cl-a .r-act{display:flex;gap:8px;flex-wrap:wrap}.corp-list .cl-a .btn{flex:1;min-height:42px;justify-content:center}}';
  document.head.appendChild(st);

  /* ── «atrás» ── */
  var volviendo = false;
  function pon(x, nuevo) { try { history[nuevo ? 'pushState' : 'replaceState'](x, ''); } catch (e) {} }
  function donde() { return { v: V, sede: (window.CORP && CORP.site) || '' }; }
  function paseo() { return !!(window.PX && PX.activo); }   // el paseo de bienvenida cambia de pantalla solo: no deja huella
  function igual(a, b) { return a && b && a.v === b.v && (a.sede || '') === (b.sede || ''); }
  var p0 = window.pintar;
  window.pintar = pintar = function () {
    var r = p0.apply(this, arguments);
    if (S && !volviendo) { var h = history.state, d = donde(); if (!igual(h, d)) pon(d, !!(h && h.v) && !paseo()); }
    return r;
  };
  /* pasos de la entrada: presentación, inicio de sesión, pedir acceso u olvidé */
  var esc0 = window.escena;
  function anota() {
      if (S) return;
      var paso = document.getElementById('pa-b') ? 'pedir' : document.getElementById('sp-go') && document.getElementById('sp-cl2') ? 'iniciar' : document.getElementById('sp-ini') ? 'portada' : '';
      var h = history.state; if (!paso || (h && h.e === paso)) return;
      pon({ e: paso }, !!(h && h.e) && paso !== 'portada');
  }
  window.escena = escena = function () { var r = esc0.apply(this, arguments); if (!S && !volviendo) setTimeout(anota, 0); return r; };
  function ventana() {
    var h = document.getElementById('hojaI'); if (h) { h.click(); if (h.isConnected) h.remove(); return true; }
    if (document.getElementById('fondo')) { cerrarModal(); return true; }
    return false;
  }
  window.addEventListener('popstate', function (ev) {
    if (document.getElementById('dv')) return;                     // el documento abierto ya se cierra solo
    var s = ev.state || {};
    if (S && (paseo() || ventana())) { pon(donde(), true); return; }            // primero se cierra la ventana y se sigue en la misma pantalla
    volviendo = true;
    try {
      if (S) { if (!s.v) { V = 'inicio'; if (window.CORP) CORP.site = ''; pon({ v: 'inicio', sede: '' }); } else { V = s.v; if (window.CORP) CORP.site = s.sede || ''; } pintar(); window.scrollTo(0, 0); }
      else if (window.entradaPaso) { entradaPaso(s.e === 'iniciar' ? 'iniciar' : 'portada'); if (!s.e) pon({ e: s.v ? 'iniciar' : 'portada' }); }
    } finally { volviendo = false; }
  }, true);
  if (S) pon(donde()); else anota();
})();
