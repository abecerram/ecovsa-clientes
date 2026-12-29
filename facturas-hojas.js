/* 3.172 · «Sus facturas» del portal como hojas que se pasan una por una (prefijo hj-), o como la lista de siempre.
   Usa solo lo que el portal ya recibe de api_ptlInicio; no pide nada nuevo al servidor. */
(function () {
  'use strict';
  var H = { m: 'hojas', i: -1, L: [], di: 0 }, qt = matchMedia('(prefers-reduced-motion: reduce)').matches, v0 = window.vFacturas, p0 = window.pintar;
  function col(x) { return vencida(x) ? 've' : x.saldo > .009 ? 'po' : anulada(x) ? 'nu' : 'pa'; }
  function fch(iz) { return '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (iz ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6') + '"/></svg>'; }
  /* Sage guarda «Servicio ECOVSA · privado»: lo que va después del punto es interno. Y su «periodo» es un número contable, no un mes */
  function concepto(x) { var t = String(x.concepto || '').split('·')[0].replace(/\s+/g, ' ').trim(); return t ? t.charAt(0).toUpperCase() + t.slice(1) : 'Servicio'; }
  function anulada(x) { return x.estado === 'INCOBRABLE'; }
  function lista() { return (S.facturas || []).slice().sort(function (a, b) { return String(a.fecha).localeCompare(String(b.fecha)); }); }
  function hoja(x) {
    var pa = x.saldo <= .009 && !anulada(x), ab = x.estado === 'PARCIAL' ? x.total - x.saldo : 0, n = S.yo.razonSocial || (S.sedes[0] || {}).nombre || '';
    return '<div class="hj-p"><header><img src="ecovsa-letras-azul.png" width="640" height="91" alt="ECOVSA"><div><small>Factura</small><h4>' + esc(nFac(x.factura)) + '</h4></div></header>' +
      '<dl><div><dt>Emitida</dt><dd>' + f(x.fecha) + '</dd></div>' + (x.vencimiento ? '<div><dt>' + (x.vencimiento >= S.hoy ? 'Vence' : pa ? 'Vencía' : 'Venció') + '</dt><dd>' + f(x.vencimiento) + '</dd></div>' : '') + '</dl>' +
      '<div class="cl"><small>Cliente</small><b>' + esc(n) + '</b></div>' +
      '<div class="it"><div><span>' + esc(concepto(x)) + '</span><b>' + B(x.total) + '</b></div><div class="to"><span>Total</span><b>' + B(x.total) + '</b></div></div>' +
      (pa ? '<div class="se">Pagada</div>' : anulada(x) ? '' : '<div class="ab">' + (ab > .009 ? '<i><u style="width:' + Math.round(ab / x.total * 100) + '%"></u></i><div><span>Abonado</span><b>' + B(ab) + '</b></div>' : '') + '<div class="fa"><span>Por pagar</span><b>' + B(x.saldo) + '</b></div></div>') +
      '<footer>Esta vista no reemplaza su factura fiscal.</footer></div>';
  }
  function paso(d) { return 'perspective(1500px) translateX(' + d * 104 + '%) rotateY(' + d * -16 + 'deg) scale(' + (d ? .95 : 1) + ')'; }
  function lado() {
    var x = H.L[H.i], a = $('hj-l'), e = estFac(x), v = vencida(x), n = H.L.length;
    a.querySelector('.hj-e').innerHTML = '<h4>' + mesDe(x.fecha) + '</h4><span class="tag ' + e[0] + '">' + e[1] + '</span>'; a.querySelector('.hj-n span').textContent = 'Factura ' + (H.i + 1) + ' de ' + n;
    var b = a.querySelectorAll('.hj-n button'); b[0].disabled = !H.i; b[1].disabled = H.i === n - 1;
    a.querySelectorAll('.hj-t button').forEach(function (c, i) { c.classList.toggle('on', i === H.i); if (i === H.i) { c.setAttribute('aria-current', 'true'); var z = c.parentNode; if (z.scrollWidth > z.clientWidth) z.scrollTo({ left: c.offsetLeft - z.clientWidth / 2 + c.offsetWidth / 2, behavior: qt ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current'); });
    a.querySelector('.hj-b').innerHTML = (x.saldo > .009 && S.yappy && window.Yap ? '<button class="btn pri" type="button" onclick="Yap.abre(Hojas.cual())">' + Yap.ic + 'Pagar con Yappy</button>' : '') + (x.saldo > .009 ? '<button class="btn' + (S.yappy ? '' : ' pri') + '" type="button" onclick="Hojas.pague()">' + (S.yappy ? 'Pagué por ACH o depósito, subir comprobante' : 'Subir comprobante') + '</button>' : '') + '<button class="btn" type="button" onclick="Hojas.duda()">Tengo una duda con esta factura</button>';
  }
  function escena(ya) {
    var z = $('hj-z'); if (!z) return; var V = {}, C = {}, L = H.L, i;
    z.querySelectorAll('.hj').forEach(function (e) { if (e.dataset.f) C[e.dataset.f] = e; }); for (i = H.i - 1; i <= H.i + 1; i++) if (L[i]) V[L[i].factura] = i;
    Object.keys(C).forEach(function (k) { if (V[k] == null) { var e = C[k]; e.style.transform = paso(H.di > 0 ? -1.2 : 1.2); e.classList.remove('on'); e.style.opacity = 0; e.dataset.f = ''; setTimeout(function () { e.remove(); }, qt ? 0 : 500); } });
    Object.keys(V).forEach(function (k) { var e = C[k], d = V[k] - H.i; if (!e) { e = document.createElement('article'); e.className = 'hj' + (ya ? ' na' : ''); e.dataset.f = k; e.innerHTML = hoja(L[V[k]]); e.style.transform = paso(d + (ya ? 0 : H.di)); z.appendChild(e); void e.offsetWidth; } e.style.transform = paso(d); e.classList.toggle('on', !d); e.inert = !!d; });
    alto(); lado();
  }
  function alto() { var z = $('hj-z'), e = z && z.querySelector('.hj.on'); if (e) z.style.height = e.offsetHeight + 'px'; }
  function va(n, fijo) { var i = fijo ? n : H.i + n; if (!H.L[i] || i === H.i) return; H.di = i > H.i ? 1 : -1; H.i = i; escena(); }
  function tras() {
    var z = $('hj-z'); if (!z) return; escena(1); var g = null;
    z.onpointerdown = function (e) { if (!e.button) g = { x: e.clientX }; };
    z.onpointermove = function (e) { if (!g) return; var d = e.clientX - g.x; if (!g.m) { if (Math.abs(d) < 7) return; g.m = 1; z.setPointerCapture(e.pointerId); z.classList.add('ar'); } g.d = d; if ((d > 0 && !H.i) || (d < 0 && H.i === H.L.length - 1)) d *= .25; z.style.setProperty('--dx', d + 'px'); };
    z.onpointerup = z.onpointercancel = function (e) { if (!g) return; var q = g; g = null; z.classList.remove('ar'); z.style.setProperty('--dx', '0px'); if (q.m && Math.abs(q.d) > 55 && e.type === 'pointerup') va(q.d < 0 ? 1 : -1); };
    z.onkeydown = function (e) { if (e.key === 'ArrowRight') va(1); if (e.key === 'ArrowLeft') va(-1); };
  }
  function bloque() {
    H.L = lista(); if (H.i < 0 || H.i >= H.L.length) { var k = H.L.findIndex(function (x) { return x.saldo > .009; }); H.i = k < 0 ? H.L.length - 1 : k; }
    var sel = '<div class="hj-c"><h3 class="fx-tit">Sus facturas</h3><div class="hj-s ' + H.m + '" role="group" aria-label="Cómo verlas"><i></i>' + [['hojas', 'Hojas'], ['lista', 'Lista']].map(function (m) { return '<button type="button" aria-pressed="' + (H.m === m[0]) + '" onclick="Hojas.modo(\'' + m[0] + '\')">' + m[1] + '</button>'; }).join('') + '</div></div>';
    if (H.m === 'lista') return sel;
    return sel + '<section class="hj-m"><div id="hj-z" tabindex="0" aria-label="Hojas de sus facturas"></div><aside id="hj-l"><div class="hj-e"></div><div class="hj-n"><button type="button" aria-label="Factura anterior" onclick="Hojas.va(-1)">' + fch(1) + '</button><span aria-live="polite"></span><button type="button" aria-label="Factura siguiente" onclick="Hojas.va(1)">' + fch(0) + '</button></div>' +
      '<div class="hj-t">' + H.L.map(function (x, i) { return '<button type="button" class="' + col(x) + '" onclick="Hojas.va(' + i + ',1)" aria-label="' + mesDe(x.fecha) + ', ' + estFac(x)[1].replace(' ✓', '') + '"><i><u></u><u></u><u></u></i><small>' + cap(MES[+x.fecha.slice(5, 7) - 1]) + '</small></button>'; }).join('') + '</div><div class="hj-b"></div></aside></section>';
  }
  window.vFacturas = function () {
    var h = v0.apply(this, arguments); if (!(S.facturas || []).length) return h; var t = '<h3 class="fx-tit">Sus facturas</h3>', a = h.indexOf(t), b = h.indexOf('</tbody></table></div>', a) + 22; if (a < 0 || b < 22) return h;
    return h.slice(0, a) + '<div id="hj-w">' + bloque() + (H.m === 'lista' ? h.slice(a + t.length, b) : '') + '</div>' + h.slice(b);
  };
  window.pintar = function () { var r = p0.apply(this, arguments); if (V === 'facturas') tras(); return r; };
  window.Hojas = {
    va: va, cual: function () { return H.L[H.i].factura; },
    modo: function (m) { if (H.m === m) return; H.m = m; var w = $('hj-w'), d = document.createElement('div'), go = function () { d.innerHTML = window.vFacturas(); w.innerHTML = d.querySelector('#hj-w').innerHTML; tras(); }; go(); if (!qt) { var s = w.querySelector('.hj-s'); s.className = 'hj-s ' + (m === 'hojas' ? 'lista' : 'hojas'); void s.offsetWidth; s.className = 'hj-s ' + m; w.classList.remove('en'); void w.offsetWidth; w.classList.add('en'); } },
    pague: function () { var n = H.L[H.i].factura; comprobante(); var x = $('cp-x'); x.querySelectorAll('input').forEach(function (c) { c.checked = c.value === n; }); x.onchange(); },
    duda: function () { var n = H.L[H.i].factura; S.facturas.sort(function (p, q) { return (q.factura === n) - (p.factura === n); }); saAbrir('pagos', 'duda'); saFac(n, true); }
  };
  var tr; addEventListener('resize', function () { clearTimeout(tr); tr = setTimeout(alto, 120); }); if (document.fonts) document.fonts.ready.then(alto);
})();
