/* Portal · Pagar con Yappy. La pantalla solo dice qué facturas y a qué celular: el monto lo pone el servidor,
   y una factura se muestra pagada únicamente cuando el servidor ya recibió el aviso de Yappy. */
(function () {
  'use strict';
  var K = 'ptl_yap_orden', KN = 'ptl_yap_cel', Y = null, T = null, VIVE = 300, carga = null;
  var IC = '<svg class="yp-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.6"/><path d="M10.5 18.4h3"/></svg>';
  function lee() { try { return JSON.parse(ls(K) || 'null'); } catch (e) { return null; } }
  function guarda(o) { ls(K, o ? JSON.stringify(o) : ''); }
  function boton() {   /* el botón oficial se trae de Yappy solo cuando hace falta */
    if (carga) return carga;
    carga = new Promise(function (ok, no) {
      if (window.customElements && customElements.get('btn-yappy')) return ok();
      var s = document.createElement('script'); s.type = 'module'; s.src = S.yappy.cdn; s.onerror = no; document.head.appendChild(s);
      setTimeout(no, 12000); customElements.whenDefined('btn-yappy').then(ok);
    });
    carga.catch(function () { carga = null; });
    return carga;
  }
  function enRevision() { var r = {}; (S.comprobantes || []).forEach(function (c) { if (c.estado === 'recibido' || c.estado === 'revision') String(c.facturas || '').split(/[,;\s]+/).forEach(function (n) { if (n) r[nFac(n)] = 1; }); }); return r; }
  function marcadas() { return [].slice.call(document.querySelectorAll('#yp-x input:checked')); }
  function suma() { return marcadas().reduce(function (s, i) { return s + (Number(i.dataset.m) || 0); }, 0); }
  function error(t, cel) { var e = $('yp-e'); if (e) e.textContent = t || ''; var n = document.querySelector('.yp-n'); if (n) n.classList.toggle('mal', !!cel); if (cel) $('yp-n').focus(); }
  function abre(cual) {
    if (T && Y) { espera(); return; }   /* ya hay uno en camino */
    var R = enRevision(), P = abiertas().slice().sort(function (a, b) { return a.fecha < b.fecha ? -1 : 1; }), L = P.filter(function (x) { return !R[nFac(x.factura)]; });
    if (!P.length) { toast('No tiene facturas pendientes.'); return; }
    if (!L.length) { toast('Ya estamos revisando el comprobante que nos mandó.'); return; }
    var pri = L.some(function (x) { return x.factura === cual; }) ? cual : L[0].factura;
    modal('<div id="yp-1"><h2>Pagar con Yappy</h2><p class="yp-nt" style="margin:0 0 14px">Escoja lo que va a pagar.</p><div class="fx-ops" id="yp-x">' + P.map(function (x) { var rv = R[nFac(x.factura)];
      return '<label class="fx-op' + (rv ? ' no' : '') + '"><input type="checkbox" data-m="' + x.saldo + '" data-f="' + esc(x.fecha) + '" value="' + esc(x.factura) + '"' + (rv ? ' disabled' : x.factura === pri ? ' checked' : '') + '><span><b>' + mesDe(x.fecha) + '</b><small>Factura N.º ' + esc(nFac(x.factura)) + (rv ? ', comprobante en revisión' : vencida(x) ? ', vencida' : x.vencimiento ? ', vence ' + f(x.vencimiento) : '') + '</small></span><em>' + B(x.saldo) + '</em></label>'; }).join('') +
      '</div><div class="yp-to"><span>Total a pagar</span><b id="yp-t" aria-live="polite"></b></div><label class="yp-l" for="yp-n">Celular donde tiene Yappy</label><div class="yp-n"><span>+507</span><input id="yp-n" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="9" placeholder="6000-0000"></div><p class="yp-nt">Le llegará la solicitud a ese teléfono. ECOVSA no ve su clave ni su cuenta.</p><p class="yp-er" id="yp-e" role="alert"></p></div>' +
      '<div id="yp-2" hidden></div><div class="yp-b" id="yp-b"><span class="yp-nt">Preparando Yappy…</span></div><button class="yp-se" id="yp-no" type="button" onclick="cerrarModal()">Ahora no</button>');
    var n = $('yp-n'), pon = function () { var d = n.value.replace(/\D/g, '').slice(0, 8); n.value = d.length > 4 ? d.slice(0, 4) + '-' + d.slice(4) : d; };
    n.value = ls(KN) || ''; pon(); n.oninput = function () { pon(); error(''); };
    var t = function () { $('yp-t').textContent = B(suma()); error(''); }; $('yp-x').onchange = t; t();
    boton().then(function () {
      var z = $('yp-b'); if (!z) return; z.innerHTML = '<btn-yappy theme="blue" rounded="true"></btn-yappy>'; var b = z.firstChild;
      if (b.isYappyOnline === false) { caido(); return; }
      b.addEventListener('eventClick', function () { pide(b); });
      b.addEventListener('eventSuccess', function () { if (Y) { Y.si = true; mira(); } });
      b.addEventListener('eventError', function () { if (Y) { Y.mal = Date.now(); mira(); } });
    }, caido);
  }
  function caido() { var z = $('yp-b'); if (z) { z.innerHTML = '<button class="btn yp-an" type="button" onclick="comprobante()">Pagué por ACH o depósito, subir comprobante</button>'; error('Yappy no está disponible en este momento. Pruebe más tarde o pague por transferencia.'); } }
  function pide(b) {
    var M = marcadas(), cel = $('yp-n').value.replace(/\D/g, ''); if (b.isButtonLoading) return;
    if (!M.length) { error('Marque la factura que va a pagar.'); return; }
    if (!/^6\d{7}$/.test(cel)) { error('Escriba el celular donde tiene Yappy: 8 números, empieza con 6.', 1); return; }
    error(''); b.isButtonLoading = true;
    llamar('api_ptlYappyCrear', SES, { celular: cel, facturas: M.map(function (i) { return { factura: i.value, fecha: i.dataset.f }; }) }).then(function (r) {
      b.isButtonLoading = false;
      if (!r || !r.ok) { error((r && r.error) || 'No se pudo. No se le cobró nada.', r && r.campo === 'celular'); if (r && r.recargar) cargar(); return; }
      ls(KN, cel); Y = { id: r.orderId, t: r.total, ini: Date.now(), cel: cel.slice(0, 4) + '-' + cel.slice(4) }; guarda(Y);
      try { b.eventPayment(r.pago); } catch (e) { error('Yappy no abrió. No se le cobró nada. Pruebe otra vez.'); fin(); return; }
      espera(); sigue();
    }, function () { b.isButtonLoading = false; error('Sin conexión. No se le cobró nada. Pruebe otra vez.'); });
  }
  function espera() {
    var h = '<div class="yp-c"><div class="yp-r"><svg viewBox="0 0 132 132" aria-hidden="true"><circle cx="66" cy="66" r="58" fill="none" stroke="#e3e9f2" stroke-width="8"/><circle class="an" id="yp-an" cx="66" cy="66" r="58" fill="none" stroke="#7cb342" stroke-width="8" stroke-linecap="round" stroke-dasharray="364.4"/></svg><b id="yp-re" role="timer"></b></div><h2>Apruebe el pago en su Yappy</h2><p>Abra Yappy en su teléfono y acepte la solicitud de ECOVSA.</p><div class="yp-d"><span>Enviada al ' + esc(Y.cel) + '</span><b>' + B(Y.t) + '</b></div></div>';
    if (!$('yp-2')) modal('<div id="yp-2"></div><button class="yp-se" id="yp-no" type="button" onclick="cerrarModal()"></button>');
    var a = $('yp-1'), z = $('yp-b'); if (a) a.hidden = true; if (z) z.classList.add('fuera');
    $('yp-2').innerHTML = h; $('yp-2').hidden = false; $('yp-no').textContent = 'Seguir en el portal mientras tanto'; reloj();
  }
  function reloj() { var q = Math.max(0, VIVE - Math.floor((Date.now() - Y.ini) / 1000)), r = $('yp-re'); if (!r) return; r.textContent = Math.floor(q / 60) + ':' + ('0' + q % 60).slice(-2); $('yp-an').style.strokeDashoffset = 364.4 * (1 - q / VIVE); }
  /* se le pregunta al servidor, aunque cierre la ventana */
  function sigue() { clearInterval(T); var n = 0; T = setInterval(function () { reloj(); if (++n % 4 === 0) mira(); }, 1000); }
  function fin() { clearInterval(T); T = null; Y = null; guarda(null); }
  function mira() {
    if (!Y || Y.oc) return; var y = Y; y.oc = 1;
    llamar('api_ptlYappyVer', SES, y.id, !!y.si).then(function (r) {
      y.oc = 0; if (Y !== y) return;
      if (!r || !r.ok) { if (r && r.salir) { clearInterval(T); T = null; } else if (r) fin(); return; }
      if (r.estado === 'pagada') { fin(); cargar(); listo(r); return; }
      if (r.estado === 'revision') { fin(); nada('Estamos confirmando su pago', 'Yappy nos dijo que lo aprobó, pero la confirmación todavía no llega. No lo pague otra vez: nuestro equipo lo está revisando.', 1); return; }
      if (/rechazada|cancelada|vencida|fallida/.test(r.estado)) { fin(); nada('El pago no se completó', r.estado === 'cancelada' ? 'Lo canceló en Yappy. No se le cobró nada y su factura sigue pendiente.' : 'No se aprobó a tiempo en Yappy. No se le cobró nada y su factura sigue pendiente.'); return; }
      if (y.mal && !y.si && Date.now() - y.mal > 12000) { fin(); nada('El pago no se completó', 'Yappy no pudo terminarlo. Si llegó a aprobarlo en su teléfono, no lo repita: aquí le aparecerá pagada en unos minutos.'); }
    }, function () { y.oc = 0; });
  }
  function listo(r) {
    var F = r.facturas.map(function (n) { return nFac(n); });
    modal('<div class="yp-c"><div class="yp-ok"><svg viewBox="0 0 24 24" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.5"/></svg></div><h2>Pago recibido</h2><p>' + (F.length > 1 ? 'Sus facturas ' + esc(F.slice(0, -1).join(', ') + ' y ' + F[F.length - 1]) + ' quedaron pagadas.' : 'Su factura ' + esc(F[0]) + ' quedó pagada.') + '</p><div class="yp-d"><span>Pagado con Yappy</span><b>' + B(r.total) + '</b></div>' + (r.confirmacion ? '<div class="yp-d"><span>Número de confirmación</span><b>' + esc(r.confirmacion) + '</b></div>' : '') + '<button class="btn pri yp-an" type="button" onclick="cerrarModal()">Listo</button></div>');
  }
  function nada(t, x, rev) {
    modal('<div class="yp-c"><div class="yp-ok no"><svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5.4l3.2 2"/></svg></div><h2>' + t + '</h2><p>' + x + '</p><div style="height:18px"></div>' + (rev ? '<button class="btn pri yp-an" type="button" onclick="cerrarModal()">Entendido</button>' : '<button class="btn pri yp-an" type="button" onclick="Yap.abre()">Intentar otra vez</button><button class="yp-se" type="button" onclick="cerrarModal()">Ahora no</button>') + '</div>');
  }
  window.Yap = { ic: IC, abre: abre };
  /* si recargó la página o cerró el portal mientras aprobaba, se sigue desde donde iba */
  var p0 = window.pintar; window.pintar = function () { var r = p0.apply(this, arguments), o; if (!Y && S && S.yappy && (o = lee())) { if (Date.now() - o.ini < 30 * 60000) { Y = o; delete Y.oc; sigue(); setTimeout(mira, 1500); } else guarda(null); } return r; };
})();
