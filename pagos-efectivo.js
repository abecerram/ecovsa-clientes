/* 3.190 · «Pagar en efectivo»: solo clientes pequeños (lo decide el servidor en S.pagos.efectivo).
   El cliente escoge factura, día y horario; ECOVSA pasa por el local a cobrar. Aquí no se marca nada como pagado. */
(function () {
  'use strict';
  var D = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], X = {};
  function dt(s) { return new Date(s + 'T12:00:00'); }
  function mas(s, n) { var d = dt(s); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dia(s) { var d = dt(s); return D[d.getDay()] + ' ' + d.getDate() + ' de ' + MESL[d.getMonth()]; }
  function puede() { return !!(S && S.pagos && S.pagos.efectivo && !S.cobroEfectivo && abiertas().length); }
  function pasan(d) { return dt(d).getDay() && (S.efectivoNo || []).indexOf(d) < 0; }   // de lunes a sábado, sin feriados
  function dias() { var L = [], d = S.hoy; while (L.length < 6) { d = mas(d, 1); if (pasan(d)) L.push(d); } return L; }
  function clave(x) { return x.factura + '|' + x.fecha; }
  function abre(n) {
    if (VISTA) { toast('Es la vista de ECOVSA, solo para mirar. El cliente sí puede pedirlo desde aquí.'); return; }
    if (S.cobroEfectivo) { toast('Ya tenemos su pedido de pago en efectivo (' + S.cobroEfectivo.folio + ').'); return; }
    if (!puede()) { toast('El pago en efectivo no está disponible para su cuenta.'); return; }
    var P = abiertas(), L = dias(), hay = P.some(function (x) { return x.factura === n; });
    X = { dia: '', hor: '', otra: false };
    modal('<h2>Pagar en efectivo</h2><p class="ef-s">Pasamos por su local a cobrar. Escoja el día y se lo confirmamos.</p>' +
      '<div class="campo"><span class="lb">¿Qué factura paga?</span><div class="fx-ops" id="ef-x">' + P.map(function (x, i) { return '<label class="fx-op"><input type="checkbox" data-m="' + x.saldo + '" value="' + esc(clave(x)) + '"' + ((hay ? x.factura === n : !i) ? ' checked' : '') + '><span><b>' + mesDe(x.fecha) + '</b><small>Factura N.º ' + esc(nFac(x.factura)) + '</small></span><em>' + B(x.saldo) + '</em></label>'; }).join('') + '</div></div>' +
      '<div class="ef-t"><span>Tenga listo</span><b id="ef-m"></b></div>' +
      '<div class="campo"><span class="lb">¿Qué día pasamos?</span><div class="ef-d" id="ef-d">' + L.map(function (x) { var d = dt(x); return '<button type="button" data-d="' + x + '" aria-pressed="false" aria-label="' + dia(x) + '"><small>' + D[d.getDay()].slice(0, 3) + '</small><b>' + d.getDate() + '</b><small>' + MES[d.getMonth()] + '</small></button>'; }).join('') + '</div><button type="button" class="ef-o" id="ef-o">Otro día</button><input type="date" id="ef-f" aria-label="Otro día" min="' + mas(S.hoy, 1) + '" max="' + mas(S.hoy, 45) + '" hidden></div>' +
      '<div class="campo"><span class="lb">¿A qué hora le queda bien?</span><div class="ef-h" id="ef-h">' + [['manana', 'En la mañana'], ['tarde', 'En la tarde'], ['', 'Cualquier hora']].map(function (h) { return '<button type="button" data-h="' + h[0] + '" aria-pressed="' + (h[0] === '') + '">' + h[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="campo"><label for="ef-c">Número al que le avisamos</label><input id="ef-c" inputmode="tel" autocomplete="tel" maxlength="30" placeholder="Ej. 6000-0000"></div>' +
      '<div class="campo"><label for="ef-n">Nota (opcional)</label><input id="ef-n" maxlength="300" placeholder="Ej. Pregunten por la administradora"></div>' +
      '<p class="ef-s">Su factura queda pagada cuando Cobros registra el pago.</p>' +
      '<p class="msg" id="ef-e" role="alert"></p><div class="pie"><button class="btn" type="button" onclick="cerrarModal()">Cancelar</button><button class="btn pri" type="button" id="ef-b">Pedir la visita de cobro</button></div>');
    var suma = function () { var t = 0; $('ef-x').querySelectorAll('input:checked').forEach(function (i) { t += Number(i.dataset.m) || 0; }); $('ef-m').textContent = B(t); }; suma(); $('ef-x').onchange = suma;
    var marca = function (id, b) { $(id).querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); };
    $('ef-d').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; X.dia = b.dataset.d; marca('ef-d', b); $('ef-f').hidden = true; $('ef-f').value = ''; };
    $('ef-o').onclick = function () { X.dia = ''; marca('ef-d', null); $('ef-f').hidden = false; $('ef-f').focus(); };
    $('ef-f').onchange = function () { var v = this.value, no = v && !pasan(v); X.dia = no ? '' : v; $('ef-e').textContent = no ? 'Ese día no pasamos a cobrar (' + (dt(v).getDay() ? 'es feriado' : 'es domingo') + '). Escoja otro.' : ''; };
    $('ef-h').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; X.hor = b.dataset.h; marca('ef-h', b); };
    $('ef-b').onclick = envia;
  }
  function envia() {
    var b = $('ef-b'), er = $('ef-e'), F = [].map.call(document.querySelectorAll('#ef-x input:checked'), function (i) { var p = i.value.split('|'); return { factura: p[0], fecha: p[1] }; });
    er.textContent = '';
    if (!F.length) { er.textContent = 'Marque la factura que va a pagar.'; return; }
    if (!X.dia) { er.textContent = 'Escoja el día en que pasamos.'; return; }
    if ($('ef-c').value.replace(/\D/g, '').length < 7) { er.textContent = 'Escriba el número al que le avisamos.'; $('ef-c').focus(); return; }
    ocupado(b, true);
    llamar('api_ptlPagarEfectivo', SES, { facturas: F, fecha: X.dia, horario: X.hor, telefono: $('ef-c').value, nota: $('ef-n').value }).then(function (r) {
      ocupado(b, false);
      if (!r || !r.ok) { er.textContent = (r && r.error) || 'No se pudo enviar.'; if (r && r.recargar) cargar(); return; }
      modal('<div class="ef-ok">' + (window.CZ ? CZ.emblema() : '') + '<h2>' + (r.yaEstaba ? 'Ya tenemos su pedido' : 'Recibimos su pedido') + '</h2><b class="ef-g">' + B(r.total) + '</b><p>Para el ' + dia(r.dia) + '</p><p class="ef-s">Cobros le confirma la visita. Mientras tanto no tiene que hacer nada más.</p><span class="tag t-info">' + esc(r.folio) + '</span></div><div class="pie"><button class="btn pri" type="button" onclick="cerrarModal()">Entendido</button></div>');
      cargar();
    }, function () { ocupado(b, false); er.textContent = 'Sin conexión. No se envió nada, intente de nuevo.'; });
  }
  window.Efectivo = { abre: abre, puede: puede, dia: dia };
})();
