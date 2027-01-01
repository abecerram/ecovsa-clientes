/* ═══════════════════════════════════════════════════════════════════
   ECOVSA · CARGADOR (cargador.js)
   Cómo abre una pantalla, igual en la computadora y en el celular:

   · Al ENTRAR a un módulo: la escena de ECOVSA (el emblema con sus flechas
     girando, la luz y las hojas, el nombre del módulo). La dibuja
     aurora-interna.js (ECO_ORBITAL), que también la usa al pasar de un
     módulo a otro: por eso es una sola. Se va en cuanto llegan los datos.
   · DENTRO del módulo (cambiar de pestaña o de página del mismo módulo):
     giran las flechas del emblema de la barra y corre arriba la franja de
     ECOVSA mientras el servidor contesta.
   · ECOCARGA.logo(tamaño) da el emblema para las esperas de archivos y
     documentos. El resto de las esperas lo dibuja esperas.js.

   Uso en una página de módulo, al principio del <body>:
     <script src="cargador.js" data-modulo="Mercadeo"></script>
   Se levanta sola cuando el puente termina de traer los datos.
   Con data-manual la página dice cuándo: ECOCARGA.listo().
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  if (window.ECOCARGA) return;
  var yo = document.currentScript;
  var BASE = yo && yo.src ? yo.src.replace(/[^\/]*$/, '') : '';
  var MOD = (yo && yo.getAttribute('data-modulo')) || '';
  var MANUAL = !!(yo && yo.hasAttribute('data-manual'));
  var SOLO = !!(yo && yo.hasAttribute('data-solo'));   /* solo el emblema (documentos y páginas del cliente) */
  var QUIETO = false; try { QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  /* App 1.6.6 · en la tablet del conductor (quiosco) la entrada de ECOVSA ya la pone la APK, que se queda hasta que la página abre:
     esta segunda cortina quedaba como otra pantalla de carga distinta justo después. Allí no se pone. */
  var TABLET = false; try { if (window.EcovsaApp && typeof window.EcovsaApp.miTablet === 'function') { var mt_ = JSON.parse(window.EcovsaApp.miTablet()); TABLET = !!(mt_ && mt_.quiosco); } } catch (e) {}

  /* ── estilos: una sola vez ── */
  var css =
    '.eco-lg{position:relative;flex:none;border-radius:50%;background:#fff}' +
    /* 3.174 · las piezas no heredan nada de la página: en Cobros la clase «fa» de otra lista bajaba una flecha 18 px y el emblema se armaba aplastado */
    'div.eco-lg :is(.p,.fl,img){all:unset}' +
    'div.eco-lg .p{display:block;position:absolute;left:8%;right:8%;top:15%;bottom:15%}' +
    'div.eco-lg .p img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;-webkit-user-drag:none;user-select:none;transform-origin:49.375% 48.98%}' +
    'div.eco-lg .fl{display:block;position:absolute;inset:0;transform-origin:49.375% 48.98%}' +
    '.eco-lg.arma .gl{animation:ecoGl .8s .05s cubic-bezier(.3,1.35,.5,1) both}' +
    '.eco-lg.arma .bi{animation:ecoBi .8s .45s cubic-bezier(.3,1.2,.5,1) both}' +
    '.eco-lg.arma .fa{animation:ecoFa 1s .7s cubic-bezier(.2,.9,.25,1.08) both}' +
    '.eco-lg.arma .fb{animation:ecoFb 1s .7s cubic-bezier(.2,.9,.25,1.08) both}' +
    /* 3.174 · no empieza a armarse hasta tener las cuatro piezas */
    '.eco-lg.arma.espera img{animation-play-state:paused}' +
    /* media vuelta y descansa: las dos flechas son iguales, así que en cada descanso se ve el logo tal cual es */
    '.eco-lg.gira .fl{animation:ecoMedia 1.6s cubic-bezier(.6,0,.2,1) infinite}' +
    '@keyframes ecoGl{from{opacity:0;transform:scale(.15) rotate(-120deg)}to{opacity:1;transform:none}}' +
    '@keyframes ecoBi{from{opacity:0;transform:scale(0) rotate(-360deg)}to{opacity:1;transform:none}}' +
    '@keyframes ecoFa{from{opacity:0;transform:rotate(-220deg) scale(.8)}to{opacity:1;transform:none}}' +
    '@keyframes ecoFb{from{opacity:0;transform:rotate(220deg) scale(.8)}to{opacity:1;transform:none}}' +
    /* la escena al abrir un módulo: su dibujo está en aurora-interna.css (.eo) */
    '#eco-cortina{position:fixed;inset:0;z-index:2147482000}#eco-cortina.fuera{opacity:0;pointer-events:none;transition:opacity .18s ease}' +
    /* dentro del módulo: la franja de arriba y las flechas de la barra */
    '#eco-linea{position:fixed;left:0;top:0;height:4px;width:0;z-index:2147481000;background:linear-gradient(90deg,#0c5395 0 50%,#00782e 50% 78%,#86b62c 78%);' +
      'transition:width .5s ease,opacity .3s ease;opacity:0;pointer-events:none}' +
    'html.eco-ocupado .tm-marca .tm-fl{animation:ecoMedia 1.6s cubic-bezier(.6,0,.2,1) infinite!important}' +
    '@keyframes ecoMedia{82%,to{transform:rotate(180deg)}}' +
    '@media print{#eco-linea{display:none!important}}' +
    '@media (prefers-reduced-motion:reduce){.eco-lg.arma img,.eco-lg.gira .fl,html.eco-ocupado .tm-marca .tm-fl{animation:none!important}}';
  var st = document.createElement('style'); st.id = 'eco-cargador-css'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* 3.174 · cuando llegan las cuatro piezas empieza a armarse; si alguna tarda más de 1.2 s, se arma igual */
  function soltar(l) { l.classList.remove('espera'); }
  function pieza(e) {
    var l = e.target && e.target.tagName === 'IMG' ? e.target.closest('.eco-lg.espera') : null;
    if (l && Array.prototype.every.call(l.querySelectorAll('img'), function (i) { return i.complete; })) soltar(l);
  }
  document.addEventListener('load', pieza, true);
  document.addEventListener('error', pieza, true);

  /* El emblema por piezas. arma: se arma al aparecer; gira: flechas girando. */
  function logo(px, op) {
    op = op || {};
    if (op.arma && !QUIETO) setTimeout(function () { Array.prototype.forEach.call(document.querySelectorAll('.eco-lg.espera'), soltar); }, 1200);
    var cls = 'eco-lg' + (op.arma && !QUIETO ? ' arma espera' : '') + (op.gira && !QUIETO ? ' gira' : '');
    return '<div class="' + cls + '"' + (px ? ' style="width:' + px + 'px;height:' + px + 'px"' : '') + ' aria-hidden="true"><div class="p">' +
      '<img class="gl" src="' + BASE + 'entrada-globo.png" alt=""><img class="bi" src="' + BASE + 'entrada-bio.png" alt="">' +
      '<div class="fl"><img class="fa" src="' + BASE + 'entrada-flecha-a.png" alt=""><img class="fb" src="' + BASE + 'entrada-flecha-b.png" alt=""></div></div></div>';
  }

  /* ── la escena al abrir ── */
  var C = null, t0 = 0, tMax = null, cerrando = false;
  function cortina(op) {
    if (TABLET || !window.ECO_ORBITAL) return;
    op = op || {};
    if (C && C.parentNode && !cerrando) { if (op.mensaje) mensaje(op.mensaje); return; }
    if (C && C.parentNode) C.parentNode.removeChild(C);
    cerrando = false;
    C = document.createElement('div'); C.id = 'eco-cortina'; C.className = 'orb'; C.setAttribute('role', 'status'); C.setAttribute('aria-live', 'polite');
    C.appendChild(ECO_ORBITAL.escena(op.modulo || MOD, true)); if (op.mensaje) mensaje(op.mensaje);
    (document.body || document.documentElement).appendChild(C);
    t0 = Date.now(); clearTimeout(tMax);
    /* nunca se queda pegada: a los 25 s se levanta igual */
    tMax = setTimeout(function () { listo(); }, 25000);
  }
  function mensaje(t) { var m = C && C.querySelector('.eo-m'); if (m) m.textContent = t; }
  /* No espera a que termine ninguna animación. Si los datos llegaron enseguida, o encima está la entrada, solo se aclara. */
  function listo(yaMismo) {
    if (!C || !C.parentNode || cerrando) return;
    cerrando = true; clearTimeout(tMax);
    var c = C, fin = function () { if (c.parentNode) c.parentNode.removeChild(c); if (C === c) { C = null; cerrando = false; } };
    if (yaMismo || Date.now() - t0 < 300 || document.documentElement.hasAttribute('data-pg-iris') || document.getElementById('ent')) { c.classList.add('fuera'); setTimeout(fin, 220); return; }
    ECO_ORBITAL.salir(c.firstChild, fin);
  }

  /* ── dentro del módulo: la franja y las flechas de la barra ── */
  var L = null, pend = 0, tLinea = null, tocado = 0, lineaVisible = false;
  document.addEventListener('pointerdown', function () { tocado = Date.now(); }, true);
  document.addEventListener('keydown', function () { tocado = Date.now(); }, true);
  function linea() {
    if (!L) { L = document.createElement('div'); L.id = 'eco-linea'; (document.body || document.documentElement).appendChild(L); }
    return L;
  }
  function ocupado() {
    if (C && C.parentNode) return;               /* con la cortina puesta no hace falta */
    var l = linea(); lineaVisible = true;
    document.documentElement.classList.add('eco-ocupado');
    l.style.transition = 'none'; l.style.width = '0'; l.style.opacity = '1'; void l.offsetWidth;
    l.style.transition = ''; l.style.width = '62%';
    clearTimeout(tLinea); tLinea = setTimeout(function () { if (lineaVisible) l.style.width = '86%'; }, 900);
  }
  function desocupado() {
    clearTimeout(tLinea);
    document.documentElement.classList.remove('eco-ocupado');
    if (!lineaVisible || !L) return;
    lineaVisible = false; L.style.width = '100%';
    setTimeout(function () { if (!lineaVisible && L) L.style.opacity = '0'; }, 320);
  }
  /* Para pantallas que cargan sin el puente (o que quieren avisar solas) */
  function pestana() { ocupado(); }

  /* El puente avisa cada vez que empieza o termina una llamada. */
  var vistoAlgo = false, tOcupado = null;
  document.addEventListener('puente:estado', function (e) {
    var d = e.detail || {};
    var n = typeof d.pendientes === 'number' ? d.pendientes : (d.estado === 'cargando' || d.estado === 'guardando' ? 1 : 0);
    if (n > 0) vistoAlgo = true;
    /* la cortina de entrada se levanta sola cuando no queda nada pendiente
       (o cuando ya se pintó la copia guardada) */
    if (!MANUAL && C && C.parentNode && vistoAlgo && (n === 0 || d.estado === 'copia')) listo();
    if (n > pend && !lineaVisible) {   /* también si ya había un refresco de fondo en camino */
      /* solo si lo pidió alguien: los refrescos de fondo no mueven nada */
      if (Date.now() - tocado < 1500) { clearTimeout(tOcupado); tOcupado = setTimeout(ocupado, 250); }
    }
    if (n === 0) { clearTimeout(tOcupado); desocupado(); }
    pend = n;
  });

  /* ── al abrir la página ── */
  function modoInterno() {
    /* dentro del mismo módulo (Mercadeo tiene varias páginas) no hay cortina */
    try {
      var ant = sessionStorage.getItem('eco_modulo') || '';
      var mismo = document.referrer && document.referrer.indexOf(location.origin) === 0;
      sessionStorage.setItem('eco_modulo', MOD);
      return !!(MOD && ant === MOD && mismo);
    } catch (e) { return false; }
  }
  if (yo && !SOLO) {
    if (MANUAL) cortina({});
    else if (!modoInterno()) {
      cortina({});
      /* páginas que no piden nada al abrir: se levanta sola */
      var alListo = function () { setTimeout(function () { if (!vistoAlgo) listo(); }, 700); };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', alListo); else alListo();
    } else {
      /* página interna: la línea mientras llegan los datos */
      tocado = Date.now();
      var abrir = function () { setTimeout(function () { if (pend > 0) ocupado(); }, 250); };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', abrir); else abrir();
    }
  }
  if (MANUAL) try { sessionStorage.setItem('eco_modulo', MOD); } catch (e) {}

  window.ECOCARGA = { cortina: cortina, listo: listo, mensaje: mensaje, logo: logo, pestana: pestana,
                      ocupado: ocupado, desocupado: desocupado, base: BASE };
})();

/* ═══════════════════════════════════════════════════════════════════
   VISTA RÁPIDA DE DOCUMENTOS (api 3.5.3)
   Recibos, actas, manifiestos, certificados, propuestas, contratos,
   solicitudes de pago, reportes de planta, cartas, arqueos e
   inspecciones se abren en una ventana sobre la misma página: se revisa
   sin salir y se cierra. «Abrir en pestaña ↗» los saca aparte. En el
   celular ocupa toda la pantalla. «Guardar en PDF» y WhatsApp siguen
   dentro del documento.
   Toma los enlaces solo: los <a href> a un documento y los window.open
   de un documento. Un enlace con data-vr="no" abre como siempre.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  if (window.VR) return;
  var yo = document.currentScript;
  try { if (window.top !== window) return; } catch (e) { return; }        /* dentro de otra ventana: nada */
  if (yo && yo.hasAttribute('data-solo')) return;                          /* páginas del cliente y documentos */
  var DOCS = { 'recibo.html': 'Recibo de visita', 'acta.html': 'Acta de entrega en planta', 'actasalida.html': 'Manifiesto de salida',
    'certificadovista.html': 'Certificado', 'propuesta.html': 'Propuesta', 'contrato.html': 'Contrato', 'solicitudvista.html': 'Solicitud de pago',
    'rplanta.html': 'Reporte de planta', 'carta.html': 'Carta', 'arqueo.html': 'Arqueo de caja menuda', 'inspeccionvista.html': 'Inspección técnica' };
  var RUTAS = { recibo: 'recibo.html', acta: 'acta.html', asalida: 'actasalida.html', vercert: 'certificadovista.html', propuesta: 'propuesta.html',
    contrato: 'contrato.html', vsolicitud: 'solicitudvista.html', rplanta: 'rplanta.html', carta: 'carta.html', arqueo: 'arqueo.html', vinspeccion: 'inspeccionvista.html' };
  function doc(url) {
    try {
      if (!url || typeof url !== 'string' || /^(javascript|mailto|tel|blob|data):/i.test(url)) return null;
      var u = new URL(url, location.href);
      if (u.origin !== location.origin) return null;
      var f = u.pathname.split('/').pop().toLowerCase(), p = String(u.searchParams.get('p') || '').toLowerCase();
      if ((f === '' || f === 'index.html') && RUTAS[p]) f = RUTAS[p];
      if (!DOCS[f]) return null;
      var id = u.searchParams.get('id') || u.searchParams.get('folio') || u.searchParams.get('cod') || '';
      if (f === 'rplanta.html' && u.searchParams.get('desde')) id = u.searchParams.get('desde') + ' al ' + (u.searchParams.get('hasta') || '');
      return { url: u.href, titulo: DOCS[f], id: id };
    } catch (e) { return null; }
  }
  var css =
    '.vr-velo{position:fixed;inset:0;background:rgba(10,25,50,.55);z-index:9600;display:flex;align-items:center;justify-content:center;padding:2vh 2vw;animation:vrIn .15s ease-out}' +
    '@keyframes vrIn{from{opacity:0}to{opacity:1}}' +
    '.vr-p{background:#fff;border-radius:16px;width:min(1000px,96vw);height:94vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(10,25,50,.35)}' +
    '.vr-h{display:flex;align-items:center;gap:10px;padding:10px 12px 10px 16px;border-bottom:1px solid #E3E8EF;font-family:inherit}' +
    '.vr-h .t{flex:1;min-width:0}.vr-h b{display:block;font-size:15px;font-weight:800;color:#14306B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.vr-h small{display:block;font-size:12px;color:#6B7A90;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.vr-h button{border:1px solid #D9E1EA;background:#fff;color:#14306B;border-radius:10px;padding:8px 12px;font:700 13px inherit;font-family:inherit;cursor:pointer;white-space:nowrap}' +
    '.vr-h button.x{border-color:transparent;background:#EEF2F6}' +
    '.vr-b{position:relative;flex:1;background:#EEF2F6}.vr-b iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff}' +
    '.vr-esp{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#6B7A90;font:600 13px inherit;font-family:inherit;background:#EEF2F6}' +
    '@media(max-width:700px){.vr-velo{padding:0}.vr-p{width:100vw;height:100%;border-radius:0}.vr-h .ab span{display:none}}';
  var abiertoV = null, _open = window.open;
  function cerrar() { if (abiertoV) { abiertoV.remove(); abiertoV = null; document.removeEventListener('keydown', tecla); } }
  function tecla(e) { if (e.key === 'Escape') cerrar(); }
  function abrir(url, titulo, sub) {
    var d = doc(url) || { url: url, titulo: titulo || 'Documento', id: '' };
    cerrar();
    if (!document.getElementById('vr-css')) { var st = document.createElement('style'); st.id = 'vr-css'; st.textContent = css; document.head.appendChild(st); }
    var v = document.createElement('div'); v.className = 'vr-velo';
    var esc = function (s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var lg = window.ECOCARGA && ECOCARGA.logo ? ECOCARGA.logo(46, { gira: true }) : '';
    v.innerHTML = '<div class="vr-p" role="dialog" aria-modal="true"><div class="vr-h"><div class="t"><b>' + esc(titulo || d.titulo) + '</b><small>' + esc(sub || d.id || 'Vista rápida') + '</small></div>' +
      '<button class="ab" type="button">↗<span> Abrir en pestaña</span></button><button class="x" type="button" aria-label="Cerrar">✕<span> Cerrar</span></button></div>' +
      '<div class="vr-b"><div class="vr-esp">' + lg + 'Abriendo el documento…</div><iframe title="Documento"></iframe></div></div>';
    v.addEventListener('click', function (e) { if (e.target === v) cerrar(); });
    v.querySelector('.x').onclick = cerrar;
    v.querySelector('.ab').onclick = function () { _open.call(window, d.url, '_blank'); cerrar(); };
    var f = v.querySelector('iframe');
    f.onload = function () { var e = v.querySelector('.vr-esp'); if (e) e.remove(); };
    f.src = d.url;
    document.body.appendChild(v); abiertoV = v;
    document.addEventListener('keydown', tecla);
    return v;
  }
  /* window.open de un documento → vista rápida */
  window.open = function (url, nombre, rasgos) {
    var d = doc(url);
    if (d && (!nombre || nombre === '_blank')) {
      abrir(d.url);
      return { closed: false, focus: function () {}, close: cerrar, location: { href: d.url } };
    }
    return _open.apply(window, arguments);
  };
  /* <a href> a un documento → vista rápida (Ctrl/⌘ o data-vr="no" abren como siempre) */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.getAttribute('data-vr') === 'no' || a.hasAttribute('download')) return;
    var d = doc(a.getAttribute('href'));
    if (!d) return;
    e.preventDefault(); abrir(d.url);
  });
  window.VR = { abrir: abrir, cerrar: cerrar, esDocumento: function (u) { return !!doc(u); },
                pestana: function (u) { return _open.call(window, u, '_blank'); } };
})();
