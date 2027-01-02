/* 3.190 · «Cielo limpio»: el diseño del portal aprobado por Álvaro (29 dic 2026).
   Va encima del portal de siempre: los datos, los permisos y las acciones son los mismos; aquí solo se arma cómo se ve.
   Las clases nuevas llevan el prefijo z- (lo pone Z) para no chocar con las de las pantallas y ventanas que se conservan. */
(function () {
  'use strict';
  var w = window, P2 = w.P2, P5 = w.P5, PR = w.Portal3102, qt = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (!P2 || !P5) return;
  var LEGAL_PUB = null;   // los enlaces a las políticas salen en la entrada solo si están publicadas (se publican desde el SOC)
  var IC = { fl: '<path d="M5 12h14M13 6l6 6-6 6"/>', ab: '<path d="M6 9l6 6 6-6"/>', iz: '<path d="M15 5l-7 7 7 7"/>', de: '<path d="M9 5l7 7-7 7"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', cam: '<path d="M2 6h12v11H2z"/><path d="M14 10h4.500L22 13.500V17h-8z"/><circle cx="6.500" cy="17.500" r="2"/><circle cx="17.500" cy="17.500" r="2"/>', casa: '<path d="M4 10.500 12 4l8 6.500V20h-5.500v-6h-5v6H4z"/>', doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', pag: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>', ped: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>', bol: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>', sed: '<path d="M4 20V6l8-3v17M12 9h8v11M3 20h18M7.500 9h1M7.500 13h1M15.500 13h1M15.500 16.500h1"/>', gen: '<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 20c.6-3.800 3-5.600 6.500-5.600s5.900 1.800 6.500 5.600M16 5.500a3.300 3.300 0 0 1 0 6.200M18 15c2 .7 3.200 2.300 3.500 5"/>', mas: '<path d="M4 7h16M4 12h16M4 17h16"/>', baj: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', msg: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>', ay: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.600 2.300c-.8.4-1.100.9-1.100 1.700M12 16.800h.01"/>', can: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', cel: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', sal: '<path d="M14 4h5v16h-5M4 12h11M11 8l4 4-4 4"/>', bus: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>', efe: '<rect x="2.500" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.600"/><path d="M6 9.500v5M18 9.500v5"/>', pla: '<rect x="8" y="7.500" width="8" height="12" rx="4"/><path d="M12 7.500V5M10 5.200 8.600 3.600M14 5.200l1.400-1.600M8 11H4.500M8 15H5M16 11h3.500M16 15h3"/>', ojo: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', bru: '<circle cx="12" cy="12" r="9"/><path d="M15.600 8.400l-2.100 5.100-5.100 2.100 2.100-5.100z"/>' };
  function I(n, s) { s = s || 20; return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + '</svg>'; }
  /* las clases escritas cortas aquí pasan a z-…; con «=» delante se dejan como están */
  function Z(h) { return h.replace(/class="([^"]*)"/g, function (m, c) { return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return x[0] === '=' ? x.slice(1) : x.slice(0, 2) === 'z-' ? x : 'z-' + x; }).join(' ') + '"'; }); }
  function BT(t, on, k, ic, x) { return '<button type="button" class="b ' + (k || '') + '" onclick="' + on + '"' + (x || '') + '>' + (ic ? I(ic, 18) : '') + t + '</button>'; }
  function LI(t, u, k, ic) { return '<a class="b ' + (k || '') + '" href="' + esc(doc(u)) + '" target="_blank" rel="noopener">' + (ic ? I(ic, 18) : '') + t + '</a>'; }
  function ES(t, k) { return '<span class="es ' + (k || '') + '">' + t + '</span>'; }
  function ICO(n, k) { return '<i class="ico ' + (k || '') + '">' + I(n, 20) + '</i>'; }
  function EMB(k) { return '<span class="eco ' + (k || '') + '" aria-hidden="true"><span><img src="entrada-globo.png" alt=""><img src="entrada-bio.png" alt=""><img src="entrada-flecha-a.png" alt=""><img src="entrada-flecha-b.png" alt=""></span></span>'; }
  function SEG(fn, L, v, x) { return '<div class="fs ' + (x || '') + '" role="group">' + L.map(function (a) { return '<button type="button" onclick="CZ.' + fn + '(\'' + esc(a[0]) + '\')" aria-pressed="' + (String(a[0]) === String(v)) + '">' + a[1] + '</button>'; }).join('') + '</div>'; }
  function q(s) { return "'" + esc(String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")) + "'"; }

  /* ── fechas ── */
  var DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  function dt(s) { return new Date(s + 'T12:00:00'); }
  function may(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; }
  function dm(s) { var d = dt(s); return d.getDate() + ' de ' + MESL[d.getMonth()]; }
  function fd(s) { return may(DIA[dt(s).getDay()]) + ' ' + dm(s); }
  function corto(s) { var d = dt(s); return DIA[d.getDay()].slice(0, 3) + ' ' + d.getDate() + ' ' + MES[d.getMonth()]; }
  function mesN(ym) { return may(MESL[Number(ym.slice(5, 7)) - 1]); }
  function nb(h) { return esc(h).replace(/ /g, '\u00a0'); }
  function pl(n, a, b) { return n + ' ' + (n === 1 ? a : b); }

  /* ── quién mira ── */
  var E = { fil: 'todo', ab: '', sc: '', rec: 0, cer: '', fac: '', mes: '', vf: 'hojas', bus: '', solo: 'todas', ped: '', panel: false, v: '', per: 'mes' };
  function corp() { return nivel() === 'corp'; }
  function suc() { return nivel() === 'sede'; }
  function pausa() { return S.cuenta.estado === 'suspendida'; }
  function id(s) { return String(s.clienteId); }
  function sede(i) { return S.sedes.find(function (s) { return id(s) === String(i); }); }
  function nm(s) { return s ? (corp() ? cortoN(s.nombre) : s.sucursal || s.nombre) : ''; }
  /* en un corporativo los nombres repiten la empresa: se muestra lo que distingue a cada sede */
  var PRE = null, PREDE = null;
  function cortoN(n) {
    if (PREDE !== S) { PREDE = S; var L = S.sedes.map(function (s) { return String(s.nombre || ''); }), p = L[0] || ''; L.forEach(function (x) { while (p && x.indexOf(p) !== 0) p = p.slice(0, -1); }); p = p.replace(/[^\s-]*$/, ''); PRE = L.length > 1 && p.length > 3 && L.every(function (x) { return x.length > p.length + 1; }) ? p.length : 0; }
    return String(n || '').slice(PRE).replace(/^[\s-]+/, '');
  }
  function SD() { if (corp() && E.sc) { var s = sede(E.sc); if (s) return [s]; E.sc = ''; } return S.sedes; }
  function esNuevo() { return !S.recibos.length; }
  function varias() { return S.sedes.length > 1; }

  /* ── lo que viene: la ruta confirmada, lo que toca por el plan y lo que pidió el cliente, en una sola lista ── */
  function pedV() { return P5.visitas().filter(function (p) { return P5.seVe(p) && !p.cancelada && !p.unidoA; }); }
  function viene() {
    var ids = SD().map(id), hoy = S.hoy, L = P2.ev().filter(function (e) { return e.date >= hoy && e.status !== 'realizada' && ids.indexOf(String(e.site)) >= 0; }).map(function (e) { return { f: e.date, t: e.tipo, s: String(e.site), c: e.status === 'confirmada', h: e.hora || '' }; });
    pedV().forEach(function (p) {
      var f0 = P5.fechaDe(p), i = String(p.clienteId); if (!f0 || f0 < hoy || ids.indexOf(i) < 0) return;
      var t = p.servicio === 'fumigacion' ? 'fum' : 'rec', x = L.find(function (y) { return y.f === f0 && y.t === t && y.s === i; });
      if (!x) { x = { f: f0, t: t, s: i, c: false, h: '' }; L.push(x); }
      x.p = p; if (p.confirmada) { x.c = true; x.h = x.h || p.horaConf || ''; } else if (!x.c) x.pide = true;
    });
    return L.sort(function (a, b) { return a.f < b.f ? -1 : a.f > b.f ? 1 : (b.c - a.c) || (a.t === 'fum') - (b.t === 'fum'); });
  }
  function prox(i) { return viene().filter(function (x) { return x.t === 'rec' && (!i || x.s === i); })[0]; }
  function cambiar(x) { if (x && x.p) return (x.p.confirmada ? 'nqPedirCambio(' : 'nqCambiar(') + q(x.p.grupo) + ')'; return "solicitar('Cambio de fecha','" + (x && x.t === 'fum' ? 'Fumigación y control de plagas' : 'Desechos peligrosos') + "'" + (x && varias() ? ',' + q(x.s) : '') + ')'; }

  /* ── la tarjeta de la próxima visita ── */
  function modelo(gr, i) {
    var x = prox(i), v = i ? VS.v[i] : !corp() && P2.SG.v, de = !i && varias() && x ? nm(sede(x.s)) : '', m = { a: 0, p: -1, bs: '' };
    var esc1 = BT('Escribir a ECOVSA', "saAbrir('otro')", gr ? 'bl' : 'vd');
    if (v) {
      var r = P2.sgRango(v).replace(' – ', ' y '), fal = v.faltan ? (v.faltan === 1 ? 'Falta 1 parada' : 'Faltan ' + v.faltan + ' paradas') + ' antes de su local' : '', seg = gr && V === 'seguimiento' ? '' : BT('Ver seguimiento', (i ? 'sede53(' + q(i) + ');' : '') + "ir('seguimiento')", 'bl');
      m.sale = v.salio ? 'Salió a las ' + nb(P2.h12(v.salio)) : 'Ya salió'; if (v.llegada || v.estado === 'hecha' && v.desde) m.lle = 'Llegó a las ' + nb(P2.h12(v.llegada || v.desde)); m.bs = seg + esc1; m.p = 0;
      if (v.estado === 'hecha') { m.pil = 'Hecha'; m.t = 'Ya pasamos por su local'; m.s = kg(v.kg || 0) + ' kg recolectados' + (v.desde ? ', de ' + nb(P2.h12(v.desde)) + ' a ' + nb(P2.h12(v.hasta)) : '.'); m.p = 3; m.bs = (v.url ? LI('Ver recibo', v.url, 'bl') : '') + BT('Pedir otra visita', 'queNecesita()', 'vd'); }
      else if (v.estado === 'norecolectada') { m.pil = 'Por coordinar'; m.t = 'Hoy no se pudo hacer la recolección'; m.s = 'Nuestro equipo se comunica con usted para coordinar la visita.'; m.bs = BT('Escribir a ECOVSA', "saAbrir('otro')", 'bl') + BT('Pedir otra fecha', 'queNecesita(\'recoleccion\')', 'vd'); }
      else if (v.estado === 'llego') { m.pil = 'En su local'; m.t = 'Ya estamos en su local'; m.s = 'Llegamos a las ' + nb(P2.h12(v.llegada)); m.p = 2; }
      else if (v.estado === 'programada') { m.pil = 'Hoy'; m.t = 'Hoy pasamos por su local'; m.s = 'El camión todavía no sale a la ruta' + (v.faltan ? '. Antes de su local hay ' + pl(v.faltan, 'parada', 'paradas') : '') + '.'; }
      else { m.pil = 'En camino'; m.va = 1; m.p = 1; m.t = r ? 'Llegamos hoy entre ' + nb(r).replace('\u00a0y\u00a0', ' y ') : 'Vamos en camino'; m.s = v.estado === 'siguiente' ? 'Su local es la siguiente parada.' : (fal || 'El camión ya salió a la ruta') + '.'; }
      return m;
    }
    if (!x) {
      if (i ? !S.recibos.some(function (r) { return r.sede === sede(i).nombre; }) : esNuevo()) { var ab = !i && P2.solAbierta(/Primera recolección|Programar visita/); m.pil = 'Comience aquí'; m.t = 'Coordinemos su primera recolección'; m.s = ab ? 'Ya recibimos su solicitud ' + esc(ab.folio) + '. Le confirmamos la fecha por aquí.' : 'Su cuenta está lista. Díganos qué día necesita la visita.'; m.bs = ab ? BT('Ver mi solicitud', 'verSolicitud(' + q(ab.folio) + ')', 'bl') : BT('Pedir la primera visita', "solicitar('Primera recolección','Desechos peligrosos'" + (i ? ',' + q(i) : '') + ')', 'bl'); }
      else { m.pil = 'Por confirmar'; m.t = 'Su próxima fecha está por confirmar'; m.s = 'Logística se la confirma. También puede pedir una visita.'; m.bs = BT('Pedir una visita', 'queNecesita()', 'bl') + (gr ? '' : BT('Ver calendario', "ir('calendario')", 'vd')); }
      return m;
    }
    m.pil = x.c ? 'Confirmada' : 'Por confirmar'; m.p = x.c ? 0 : -1; m.de = de;
    m.t = x.f === S.hoy ? (x.h ? 'Llegamos hoy cerca de las ' + nb(x.h) : 'Hoy pasamos por ' + (de ? esc(de) : 'su local')) : fd(x.f);
    m.s = x.c ? (x.f === S.hoy ? 'Ya está en la ruta de hoy.' : x.h ? 'Cerca de las ' + nb(x.h) + '.' : 'Ya está en la ruta de ese día.') : x.pide ? 'Usted pidió este día. Logística se lo confirma.' : 'Fecha según su plan. Logística se la confirma.';
    m.bs = BT(x.c && !x.p ? 'Pedir otra fecha' : 'Cambiar la fecha', cambiar(x), 'bl') + (gr ? BT('Pedir otra visita', 'queNecesita()', 'vd') : BT('Ver calendario', "ir('calendario')", 'vd'));
    return m;
  }
  /* 3.204 · con varias sedes, el recuadro dice la próxima visita de cada una, con su nombre. Hasta 4 caben una por una; un corporativo o quien tiene más ve el resumen y las que vienen primero */
  var VS = { v: {}, t: 0, va: false };
  function sigueSedes() {
    if (VS.va || Date.now() - VS.t < 55000 || document.visibilityState !== 'visible') return; VS.va = true; VS.t = Date.now(); var ses = SES, L = S.sedes.slice(0, 6).map(id), an = JSON.stringify(VS.v), N = {};
    Promise.all(L.map(function (i) { return llamar('api_ptlSeguimiento', SES, i).then(function (r) { N[i] = r && r.ok ? r.visita || null : VS.v[i] || null; }, function () { N[i] = VS.v[i] || null; }); })).then(function () { VS.va = false; if (ses !== SES || !S) return; VS.v = N; if (JSON.stringify(N) !== an && V === 'inicio' && porClinica()) pintar(); });
  }
  function porClinica() { return S && V === 'inicio' && varias() && !pausa() && !(corp() && E.sc); }
  function pocas() { return !corp() && S.sedes.length <= 4; }
  setInterval(function () { if (porClinica() && pocas()) sigueSedes(); }, 20000);
  function visitas() {
    var CAB = '<section class="viz clis" data-paso="viz"><i class="lz a"></i><i class="lz b2"></i>', FIN = '</section>';
    if (pocas()) {
      setTimeout(function () { if (porClinica()) sigueSedes(); }, 0);
      return CAB + '<div class="vz1"><p>Próximas visitas</p></div><div class="clg">' + S.sedes.map(function (s) { var m = modelo(0, id(s)), b = /^<(button|a)\b[\s\S]*?<\/\1>/.exec(m.bs); return '<article class="' + (m.va ? 'va' : '') + '"><p class="cl"><b>' + esc(nm(s)) + '</b><span class="pil">' + m.pil + '</span></p><h2>' + m.t + '</h2><p>' + m.s + '</p>' + (b ? '<div class="bs">' + b[0] + '</div>' : '') + '</article>'; }).join('') + '</div><div class="bs">' + BT('Ver calendario', "ir('calendario')", 'vd') + BT('Pedir otra visita', 'queNecesita()', 'vd') + '</div>' + FIN;
    }
    var R = viene().filter(function (x) { return x.t === 'rec'; }), N = {}, P = R.filter(function (x) { return N[x.s] ? false : (N[x.s] = x); }), hoy = P.filter(function (x) { return x.f === S.hoy; }).length, sem = P2.mas(S.hoy, 6), u = P[0], prim = u ? P.filter(function (x) { return x.f === u.f; }).length : 0, sin = S.sedes.length - P.length;
    return CAB + '<div class="vz1"><p>Próximas visitas a sus ' + S.sedes.length + ' sedes</p><h2>' + (!u ? 'Sus próximas fechas están por confirmar' : hoy ? 'Hoy visitamos ' + pl(hoy, 'sede', 'sedes') : fd(u.f)) + '</h2><p>' + (!u ? 'Logística se las confirma. También puede pedir una visita.' : hoy ? 'Abajo ve cuáles son y las que siguen.' : 'Es la próxima fecha: ' + pl(prim, 'sede', 'sedes') + ' ese día.') + '</p></div>' +
      (u ? '<div class="cnt"><p><b>' + P.filter(function (x) { return x.f <= sem; }).length + '</b>en los próximos 7 días</p><p><b>' + P.filter(function (x) { return !x.c; }).length + '</b>con fecha por confirmar</p><p><b>' + sin + '</b>sin fecha todavía</p></div><ul class="lis">' + P.slice(0, 5).map(function (x) { return '<li><span>' + (x.f === S.hoy ? 'Hoy' : corto(x.f)) + '</span><b>' + esc(nm(sede(x.s))) + '</b><span class="pil">' + (x.c ? 'Confirmada' : 'Por confirmar') + '</span></li>'; }).join('') + '</ul>' : '') +
      '<div class="bs">' + BT(P.length > 5 ? 'Ver las ' + P.length + ' en el calendario' : 'Ver calendario', "ir('calendario')", 'bl') + BT('Pedir otra visita', 'queNecesita()', 'vd') + '</div>' + FIN;
  }
  function visita(gr) {
    if (!gr && porClinica()) return visitas();
    var m = modelo(gr), L = [['ok', 'Confirmada', m.p >= 0 ? 'Día acordado' : 'Pendiente'], ['cam', 'En camino', m.p >= 1 ? m.sale || 'Ya salió' : 'El día de su visita'], ['casa', 'En su local', m.lle || 'Pesaje y firma'], ['doc', 'Recibo', 'Queda en Documentos']];
    return '<section class="viz ' + (m.va ? 'va ' : '') + (gr ? 'gr' : '') + '" data-paso="viz"><i class="lz a"></i><i class="lz b2"></i><div class="vz1"><p>' + (!corp() && P2.SG.v ? 'Su visita de hoy' : 'Próxima visita') + (m.de ? ' en ' + esc(m.de) : '') + '<span class="pil">' + m.pil + '</span></p><h2>' + m.t + '</h2><p>' + m.s + '</p></div><ol class="cam">' + L.map(function (x, i) { return '<li class="' + (i <= m.p ? 'y' : '') + '"><i>' + I(x[0], 19) + '</i><b>' + x[1] + '</b><small>' + x[2] + '</small></li>'; }).join('') + '</ol><div class="bs">' + m.bs + '</div></section>';
  }

  /* ── hojas ── */
  function pp(d) { return '<div class="pp"><div class="c"><img src="ecovsa-letras-azul.png" alt="ECOVSA"><span>' + d.k + '</span></div><p class="t">' + d.g + '</p><p class="s">' + d.s + '</p><div class="rs">' + d.r.map(function (x) { return '<div class="r"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join('') + '</div><p class="tx2">' + d.x + '</p><div class="fo"><span class="fi">' + d.f + '</span><img src="ecovsa-emblema.png" alt=""></div>' + (d.z ? '<span class="sello">' + d.z + '</span>' : '') + '</div>'; }
  /* 3.211 · el certificado de servicio de verdad, en pequeño; al tocarlo se abre completo */
  function mini(c) { return '<div class="cmi"><iframe src="' + esc(doc(c.url) + '&mini=1') + '" title="Certificado de servicio de ' + c.s + '" loading="lazy" tabindex="-1" scrolling="no"></iframe><a href="' + esc(doc(c.url)) + '" target="_blank" rel="noopener" aria-label="Abrir el certificado completo"></a></div>'; }
  /* lista a la izquierda y hoja a la derecha */
  function visor(L, sel, fn, mas, foto) {
    var d = L[sel]; if (!d) return '';
    return '<div class="dc"><div class="lad"><section class="cd dl"><div class="sc" data-sc>' + L.map(function (x, i) { return (x.gu ? '<p class="gu gl">' + x.gu + '</p>' : '') + '<button type="button" onclick="CZ.' + fn + '(' + i + ')" aria-pressed="' + (i === sel) + '">' + ICO(x.cie ? 'can' : x.i || 'doc', x.cie || x.p ? 'am' : x.ik || 'me') + '<span><b>' + x.n + '</b><small>' + x.b + '</small></span>' + (x.q || '') + '</button>'; }).join('') + '</div></section>' + (mas || '') + '</div><section class="cd vi" data-hoja>' +
      (d.cie ? '<div class="cie">' + pp(d) + '<div>' + ICO('can', 'am') + '<b>Se libera al pagar el periodo</b>' + (suc() ? '<p class="mu">Lo paga su oficina principal.</p>' : BT('Ver pagos', "ir('facturas')", 'p')) + '</div></div>' : d.serv && d.url ? mini(d) : pp(d)) + (d.bs ? '<div class="bs">' + d.bs + '</div>' : '') + (foto || '') + '</section></div>';
  }
  function vacio(t, x, b) { return '<section class="cd vac">' + EMB() + '<h2>' + t + '</h2><p class="mu">' + x + '</p>' + (b || '') + '</section>'; }

  /* ── avisos de la cuenta ── */
  function aviso() {
    var c = S.cuenta, V1 = c.vencidas || [], y = S.yappy && w.Yap, pg = (y ? BT('Pagar con Yappy', 'Yap.abre()', 'p mi', 'cel') : '') + BT('Ver y pagar', "ir('facturas')", y ? 'mi' : 'p mi'), ay = S.ayuda ? '' : BT('Necesito ayuda con mi pago', 'ayudaPago()', 'mi');
    if (pausa()) return '<section class="cd avi mal">' + ICO('can', 'ro') + '<div><b>Su servicio está en pausa</b><p>' + (suc() ? 'Su oficina principal maneja el pago de la cuenta.' : 'Para reactivarlo, regularice las facturas pendientes.') + ' Escríbanos al WhatsApp 6264-1647.</p></div>' + (suc() || V === 'facturas' ? '' : '<div class="bs">' + pg + ay + '</div>') + '</section>';
    if (c.estado === 'atraso' && !suc() && V !== 'facturas') return '<section class="cd avi">' + ICO('pag', 'am') + '<div><b>Tiene ' + (V1.length ? pl(V1.length, 'factura vencida', 'facturas vencidas') : 'un saldo vencido') + '</b><p>' + V1.slice(0, 4).map(function (v) { return 'N.º ' + esc(nFac(v.factura)) + ', ' + B(v.saldo); }).join('. ') + (V1.length ? '. ' : '') + 'Los certificados de los periodos sin pagar se liberan al confirmar el pago.</p></div><div class="bs">' + pg + ay + '</div></section>';
    return '';
  }
  /* avisos por WhatsApp: se pregunta una vez; después se cambia en «Mi cuenta» */
  function whats() {
    if (VISTA || S.sedes.length !== 1) return ''; var s = S.sedes[0]; if (!s.tieneWhats || s.aceptaWhats) return '';
    return '<section class="cd wa"><div class="hd"><div><h2>¿Le avisamos por WhatsApp?</h2><p class="mu">Cuando su recolección quede confirmada, con el día y la hora aproximada.</p></div><div class="bs">' + BT('Sí, avíseme', 'w48(true)', 'p mi') + BT('No, gracias', 'w48(false)', 'mi') + '</div></div></section>';
  }

  /* ── inicio ── */
  function necesita() {
    var L = [], ll = w.sedesConLleno ? sedesConLleno() : [];
    if (ll.length) { var ya = ll.length === 1 && ll[0].lleno.abierta; L.push(['lleno()', 'ped', ya ? 'Ya nos avisó que está lleno' : 'Mi depósito está lleno', ya ? 'Aviso ' + esc(ya.folio) + ', en proceso' : 'Vemos si va dentro de su plan', 'lleno']); }
    L.push(["pedir('Bolsas rojas')", 'bol', 'Pedir bolsas y envases', 'Llegan en su próxima visita', 'insumos'], ['queNecesita()', 'cam', 'Pedir una visita', 'Recolección o fumigación', 'visita'], ['saMenu()', 'msg', 'Hacer una consulta', 'Le respondemos en Pedidos', 'consulta']);
    return '<section class="cd" data-paso="nec"><h2>¿Qué necesita?</h2><div class="nec' + (L.length === 3 ? ' tr' : '') + '">' + L.map(function (x) { return '<button type="button" onclick="' + x[0] + '"><i>' + I(x[1], 22) + '</i><b>' + x[2] + '</b><small>' + x[3] + '</small></button>'; }).join('') + '</div></section>';
  }
  function pendientes(vis) {
    var L = [], SS = SD(), v = viene();
    SS.forEach(function (s) {
      var de = varias() ? ' en ' + esc(nm(s)) : '', a = s.lleno && s.lleno.abierta;
      if (a) L.push([0, 'ped', (varias() ? esc(nm(s)) + ' avisó' : 'Ya nos avisó') + ' que su depósito está lleno', 'Aviso ' + esc(a.folio) + ' del ' + f(a.fecha) + '. Logística lo está programando.', varias() && corp() ? BT('Ver', 'corpOpen(' + q(id(s)) + ')', 'mi') : '']);
      if (corp() && !P2.team(s).length) L.push([2, 'gen', esc(nm(s)) + ' no tiene encargado', 'Nadie de esa sede puede entrar al portal', BT('Asignar', 'corpAccess(' + q(id(s)) + ')', 'mi')]);
      if (corp() && !P2.next(s)) L.push([1, 'cam', 'Primera visita por coordinar' + de, 'Todavía no tiene fecha', BT('Ver', 'corpOpen(' + q(id(s)) + ')', 'mi')]);
      else if (corp() && P2.next(s) < S.hoy) L.push([1, 'cam', 'Revisar la fecha' + de, 'Le tocaba el ' + f(P2.next(s)), BT('Ver', 'corpOpen(' + q(id(s)) + ')', 'mi')]);
      if (s.fum && s.fum.toca && !v.some(function (x) { return x.t === 'fum' && x.s === id(s); })) L.push([1, 'pla', 'Le toca su fumigación' + de, (s.fum.ultima ? 'La última fue el ' + f(s.fum.ultima) + '. ' : '') + esc(s.fum.frec || ''), BT('Agendar', "queNecesita('fumigacion'," + q(id(s)) + ')', 'mi')]);
    });
    return L.filter(function (x) { return !vis || x[1] !== 'gen'; }).sort(function (a, b) { return a[0] - b[0]; });
  }
  function atencion(vis) {
    var L = pendientes(vis); if (!L.length) return '';
    return '<section class="cd"><h2>Necesita su atención</h2><ul class="at">' + L.slice(0, 4).map(function (x) { return '<li>' + ICO(x[1], 'am') + '<span><b>' + x[2] + '</b><small>' + x[3] + '</small></span>' + x[4] + '</li>'; }).join('') + '</ul>' + (L.length > 4 ? BT('Ver las ' + L.length, "CZ.solo('atencion',1)", 'an') : '') + '</section>';
  }
  /* 3.248 · de qué sede es un certificado de servicio: por su ficha; el nombre escrito en el papel puede ser el de antes */
  function cubre(c, s) { return c.clientes && c.clientes.length ? c.clientes.map(String).indexOf(id(s)) >= 0 : c.tipo === 'cuenta' || c.establecimiento === s.nombre; }
  function servDe(s) { return (S.servicio || []).find(function (c) { return c.tipo !== 'cuenta' && cubre(c, s); }) || (S.servicio || []).find(function (c) { return c.tipo === 'cuenta' && cubre(c, s); }); }
  function certs() {
    var L = [], SS = corp() && E.sc ? SD() : S.sedes, N = {}; SS.forEach(function (s) { N[s.nombre] = 1; });
    (S.servicio || []).forEach(function (c, i) {
      var cta = c.tipo === 'cuenta', su = cta ? null : S.sedes.find(function (x) { return cubre(c, x); }), s = su || S.sedes[0] || {}, res = Math.round((dt(c.vence) - dt(S.hoy)) / 864e5), ve = res < 0;
      if (!cta && corp() && E.sc && !(su && N[su.nombre])) return;
      var es = suc() && cta ? (S.sedes[0] || {}).nombre || c.establecimiento : cta ? S.yo.razonSocial || c.establecimiento : su ? su.nombre : c.establecimiento;
      L.push({ id: 's' + i, n: 'Certificado de servicio', b: (ve ? 'Venció el ' : 'Vigente hasta el ') + f(c.vence), k: 'Certificado', g: 'Certificado de servicio', s: esc(es), r: [['Número', 'N.° ' + esc(c.numero || c.folio)]].concat(s.inicio && (!cta || suc()) ? [['Desde', f(s.inicio)]] : [], [['Vigente hasta', f(c.vence)]], !ve ? [['Le quedan', pl(res, 'día', 'días')]] : [], corp() && cta ? [['Cubre', pl(S.sedes.length, 'sede', 'sedes')]] : []), x: (suc() && cta ? 'Incluida en el certificado de ' + esc(S.yo.razonSocial || '') + '. ' : '') + 'Recolección, transporte y disposición final de desechos peligrosos.', f: 'Resumen de su certificado', z: ve ? 'Vencido' : 'Vigente', ve: ve, url: c.url, serv: 1, bs: LI('Ver y descargar', c.url, 'p', 'ojo') + BT('Para el inspector', 'CZ.inspector()', '', 'cel') });
    });
    (S.certificados || []).filter(function (c) { return !(corp() && E.sc) || N[c.sede]; }).forEach(function (c, i) {
      L.push({ id: 't' + i, n: 'Tratamiento y disposición', b: (varias() ? esc(cortoN(c.sede)) + ', ' : '') + 'del ' + corto(c.desde).slice(4) + ' al ' + f(c.hasta), k: 'Certificado', g: 'Tratamiento y disposición final', s: esc(c.sede), r: [['Folio', esc(c.folio)], ['Periodo', corto(c.desde).slice(4) + ' al ' + f(c.hasta)], ['Visitas', c.visitas || '—'], ['Peso', kg(c.kg) + ' kg']], x: 'Los desechos de este periodo recibieron tratamiento y disposición final.', f: 'Resumen de su certificado', z: c.cerrado ? '' : 'Emitido', cie: c.cerrado, url: c.url, bs: c.cerrado ? '' : LI('Ver y descargar', c.url, 'p', 'ojo') + BT('Tengo una duda', "saAbrir('docs')") });
    });
    (S.informes || []).filter(function (x) { return !(corp() && E.sc) || N[x.sede]; }).forEach(function (x, i) {
      var m = may(MESL[Number(x.mes.slice(5, 7)) - 1]) + ' ' + x.mes.slice(0, 4);
      L.push({ id: 'i' + i, gu: i ? '' : 'Informes de cada sede, no son certificados', n: 'Informe de ' + m.toLowerCase(), b: (varias() ? esc(cortoN(x.sede)) + ', ' : '') + pl(x.visitas, 'visita', 'visitas'), i: 'doc', ik: 'ci', k: 'Informe', g: 'Informe de ' + m.toLowerCase(), s: esc(x.sede), r: [['Visitas', x.visitas], ['Peso', kg(x.kg) + ' kg']], x: 'Muestra las visitas y los kilos de la sede en el mes. El certificado es uno solo y es el de la empresa.', f: 'No es un certificado', url: x.url, bs: LI('Ver informe', x.url, 'p', 'ojo') });
    });
    return L;
  }
  function papeles() {
    var L = certs().filter(function (c) { return c.id[0] !== 'i'; }), M = L.filter(function (c) { return c.serv; }).slice(0, 1).concat(L.filter(function (c) { return !c.serv; }).slice(0, 2)), hay = L.some(function (c) { return c.serv; });
    return '<section class="cd"><div class="hd"><h2>Certificados</h2>' + BT('Para el inspector', 'CZ.inspector()', 'mi', 'cel') + '</div><ul class="at">' + (hay ? '' : '<li>' + ICO('doc') + '<span><b>Su certificado de servicio está por emitirse</b><small>Le avisamos cuando esté disponible</small></span>' + BT('Consultar', "saAbrir('docs','cert')", 'mi') + '</li>') + M.map(function (d) { return '<li>' + ICO(d.cie ? 'can' : 'doc', d.cie || d.ve ? 'am' : 'me') + '<span><b>' + d.n + '</b><small>' + (d.cie ? 'Se libera al pagar el periodo' : d.b) + '</small></span>' + (d.cie ? (suc() ? '' : BT('Ver pagos', "ir('facturas')", 'mi')) : BT('Ver', "CZ.cert('" + d.id + "')", 'mi')) + '</li>'; }).join('') + '</ul></section>';
  }
  function meses() { var m = {}; m[S.hoy.slice(0, 7)] = 1; S.recibos.forEach(function (r) { m[r.fecha.slice(0, 7)] = 1; }); return Object.keys(m).sort().reverse(); }
  function cifras() {
    var M = meses(), hm = S.hoy.slice(0, 7), N = {}; SD().forEach(function (s) { N[s.nombre] = 1; });
    var de = function (m) { return S.recibos.filter(function (r) { return r.fecha.slice(0, 7) === m && N[r.sede]; }); };
    if (!E.mes || M.indexOf(E.mes) < 0) E.mes = !de(hm).length && M[1] ? M[1] : hm;
    var R = de(E.mes), su = function (L, k) { return L.reduce(function (a, r) { return a + (Number(r[k]) || 0); }, 0); }, tot = su(R, 'kg'), P = SD().reduce(function (a, s) { var p = P2.prog(s); return [a[0] + p.done, a[1] + p.total]; }, [0, 0]);
    var T = [['Bolsas rojas', su(R, 'kgBio'), '#0B5394'], ['Punzocortantes', su(R, 'kgPunzo'), '#88BE47'], ['Anatomopatológicos', su(R, 'kgAnatomo'), '#6C3A96']].filter(function (x) { return x[1] > 0; });
    var K = SD().map(function (s) { return [s, su(R.filter(function (r) { return r.sede === s.nombre; }), 'kg')]; }).sort(function (a, b) { return b[1] - a[1]; }), mx = K[0] ? Math.max(K[0][1], 1) : 1, vis = E.mes === hm && P[1] ? P[0] + '<small> de ' + P[1] + '</small>' : R.length;
    return '<section class="cd" data-paso="cif"><div class="hd"><h2>' + mesN(E.mes) + ' en cifras</h2>' + (M.length > 1 ? '<label class="selm" for="z-mes"><span class="ve0">Mes</span><select id="z-mes" onchange="CZ.mes(this.value)">' + M.map(function (m) { return '<option value="' + m + '"' + (m === E.mes ? ' selected' : '') + '>' + mesN(m) + ' ' + m.slice(0, 4) + '</option>'; }).join('') + '</select></label>' : '') + '</div><div class="cif"><div><b>' + kg(tot) + '<small> kg</small></b><span>recolectados</span></div><div><b>' + vis + '</b><span>visitas hechas</span></div><div><b>' + su(R, 'bolsas') + '</b><span>bolsas</span></div></div>' +
      (K.length > 1 ? '<div class="brs">' + K.slice(0, 6).map(function (k) { return '<div><span title="' + esc(k[0].nombre) + '">' + esc(nm(k[0])) + '</span><i><u style="width:' + k[1] / mx * 100 + '%"></u></i><b>' + kg(k[1]) + ' kg</b></div>'; }).join('') + '</div>' + (K.length > 6 && corp() ? BT('Ver las ' + K.length + ' sedes', "ir('sedes')", 'mi') : '') : '') +
      (T.length ? '<div class="tip" role="img" aria-label="' + T.map(function (x) { return x[0] + ' ' + kg(x[1]) + ' kilos'; }).join(', ') + '">' + T.map(function (x) { return '<i style="flex:' + x[1] + ';background:' + x[2] + '"></i>'; }).join('') + '</div><p class="ley">' + T.map(function (x) { return '<span><i style="background:' + x[2] + '"></i>' + x[0] + ' <b>' + kg(x[1]) + ' kg</b></span>'; }).join('') + '</p>' : '<p class="mu" style="margin-top:12px">Todavía no hay recolecciones en este mes.</p>') + '</section>';
  }
  function reciboDe(s, fe) { return S.recibos.find(function (r) { return r.sede === s && r.fecha === fe; }); }
  function hitos() {
    var ids = SD().map(id), N = {}, L = []; SD().forEach(function (s) { N[s.nombre] = 1; });
    viene().forEach(function (x) {
      var s = sede(x.s), de = varias() ? ', ' + esc(nm(s)) : '', fum = x.t === 'fum', p = x.p, otro = p && p.confirmada && p.fechaPref && p.fechaPref !== x.f;
      L.push([x.f, (fum ? 'Fumigación' : x.f === S.hoy ? 'Visita de hoy' : 'Visita') + (x.f === S.hoy && !fum ? '' : x.c ? ' confirmada' : ' por confirmar') + de, x.c ? (x.h ? 'Cerca de las ' + nb(x.h) : 'Ya está en la ruta') : x.pide ? 'Usted pidió este día' : 'Logística le confirma', otro ? 'Usted pidió el ' + fd(p.fechaPref).toLowerCase() + '. Le dimos este día porque pasamos por su zona.' : x.c ? 'El día de la visita puede ver en qué va el camión.' : x.pide ? 'Mientras no esté confirmada, puede cambiarla o cancelarla.' + (p.folio ? ' Folio ' + esc(p.folio) + '.' : '') : 'Es la fecha que toca según su plan. Si no le conviene, pida otra.',
        (otro ? BT('No me sirve, pedir otra fecha', cambiar(x), 'mi') : BT(x.c || !p ? 'Pedir otra fecha' : 'Cambiar la fecha', cambiar(x), 'mi')) + (p && p.puede ? BT('Cancelar', 'nqCancelar(' + q(p.grupo) + ')', 'mi') : ''), 'Visitas', fum ? 'mo' : x.c ? 'ci' : '', 1, 'v' + x.f + x.t + x.s]);
    });
    P2.ev().filter(function (e) { return e.date <= S.hoy && (e.status === 'realizada' || e.status === 'sinregistro') && ids.indexOf(String(e.site)) >= 0; }).slice(-14).forEach(function (e) {
      var s = sede(e.site), de = varias() ? ', ' + esc(nm(s)) : '', r = e.tipo === 'rec' && reciboDe(e.name, e.date);
      if (e.tipo === 'fum') { if (e.status === 'realizada') L.push([e.date, 'Fumigación hecha' + de, 'Control de plagas', 'Nuestro equipo fumigó su local.', BT('Pedir su constancia', "saAbrir('docs')", 'mi'), 'Visitas', 'mo', 0, 'f' + e.date + e.site]); return; }
      if (e.status === 'sinregistro') { if (corp()) L.push([e.date, 'Visita sin registro' + de, 'No tenemos el recibo de ese día', 'Era una fecha según su plan que pasó sin recibo. No acredita una recolección.', BT('Consultar a ECOVSA', "saAbrir('otro')", 'mi'), 'Visitas', 'ro', 0, 'n' + e.date + e.site]); return; }
      L.push([e.date, 'Recolección de ' + kg(e.kg) + ' kg' + de, r ? 'Recibo ' + esc(r.recibo || 's/n') + (r.bolsas ? ', ' + pl(r.bolsas, 'bolsa', 'bolsas') : '') : 'Hecha', 'Retiramos y pesamos los desechos en el lugar.', r && r.recibo ? LI('Ver recibo', r.url, 'mi') : BT('Ver recibos', "ir('recibos')", 'mi'), 'Visitas', 'me', 0, 'r' + e.date + e.site]);
    });
    if (!suc()) (S.facturas || []).forEach(function (x) {
      if (x.estado === 'INCOBRABLE' || (corp() && E.sc && String(x.sedeId || '') !== E.sc)) return; var n = nFac(x.factura), ve = vencida(x);
      if (x.saldo > .009 && x.vencimiento) L.push([x.vencimiento, (ve ? 'Venció' : 'Vence') + ' la factura ' + esc(n), B(x.saldo), 'Servicio de ' + mesDe(x.fecha).toLowerCase() + '. Al confirmar el pago se libera su certificado del periodo.', BT('Pagar', 'CZ.fact(' + q(x.factura) + ')', 'p mi') + BT('Ver factura', 'CZ.fact(' + q(x.factura) + ')', 'mi'), 'Pagos', ve ? 'ro' : 'am', x.vencimiento >= S.hoy, 'p' + n]);
      else if (x.fecha >= P2.mas(S.hoy, -60)) L.push([x.fecha, (x.saldo > .009 ? 'Se emitió la factura ' : 'Factura ') + esc(n) + (x.saldo > .009 ? '' : ' pagada'), B(x.total), mesDe(x.fecha) + '.', BT('Ver factura', 'CZ.fact(' + q(x.factura) + ')', 'mi'), 'Pagos', x.saldo > .009 ? 'am' : 'me', 0, 'p' + n]);
    });
    return L.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
  }
  function dia2() {
    var H = hitos().filter(function (h) { return E.fil === 'todo' || h[5] === E.fil; }), n = corp() ? 5 : 4, V1 = H.filter(function (h) { return h[7]; }), P = H.filter(function (h) { return !h[7]; }).reverse();
    var it = function (h) { var ab = E.ab === h[8], d = dt(h[0]); return '<div class="it ' + (ab ? 'ab' : '') + '"><button type="button" onclick="CZ.abre(this)" data-id="' + h[8] + '" aria-expanded="' + ab + '"><span class="q ' + h[6] + '"><b>' + d.getDate() + '</b><small>' + MES[d.getMonth()] + '</small></span><span class="m"><b>' + h[1] + '</b><span class="mu">' + h[2] + '</span></span><span class="z">' + I('ab', 20) + '</span></button><div class="de"><div><p>' + h[3] + '</p><div class="bs">' + h[4] + '</div></div></div></div>'; };
    var F = function (L, t) { return L.length ? L.map(it).join('') : '<p class="mu nd">' + t + '</p>'; };
    return '<section class="cd fe" data-paso="dia"><div class="hd"><h2>Día por día</h2>' + (suc() || !(S.facturas || []).length ? '' : SEG('fil', [['todo', 'Todo'], ['Visitas', 'Visitas'], ['Pagos', 'Pagos']], E.fil)) + '</div><p class="gu">Lo que viene</p>' + F(V1.slice(0, n), 'No hay nada programado.') + '<p class="gu">Lo que ya pasó</p>' + F(P.slice(0, n + 1), 'Aquí verá sus recolecciones y sus pagos.') + '<div class="bs pie0">' + BT('Ver calendario', "ir('calendario')", 'mi') + BT('Ver recibos', "ir('recibos')", 'mi') + '</div></section>';
  }
  function primeros() {
    var x = viene().filter(function (y) { return y.t === 'rec' && (y.p || y.c); })[0], ab = P2.solAbierta(/Primera recolección|Programar visita/) || (x && x.p), n = x && x.c ? 2 : ab ? 1 : 0;
    var L = [['Pida su primera visita', ab ? 'Hecho' : 'Escoja el día que le conviene'], ['Le confirmamos el día y la hora', x && x.c ? fd(x.f) + (x.h ? ', cerca de las ' + nb(x.h) : '') : 'Lo verá aquí'], ['Pasamos por su local', 'Retiramos y pesamos sus desechos'], ['Recibo y certificados', 'Quedan guardados en Documentos']];
    return '<section class="cd" data-paso="dia"><div class="hd"><h2>Así empieza su servicio</h2></div><ol class="ps" style="margin-top:20px">' + L.map(function (p, i) { return '<li class="' + (i < n ? 'y' : '') + '"><b>' + p[0] + '</b><small>' + p[1] + '</small></li>'; }).join('') + '</ol></section>';
  }
  function inicio() {
    if (pausa()) return aviso() + (suc() ? '' : '<div style="margin-top:20px">' + saldo() + '</div>');
    return aviso() + '<div class="sp"><div class="iz">' + visita() + necesita() + atencion() + (esNuevo() ? '' : papeles() + whats()) + '</div><div class="der">' + (esNuevo() ? primeros() + (hitos().length ? dia2() : '') + papeles() + whats() : dia2() + cifras()) + '</div></div>';
  }

  /* ── visitas ── */
  function calendario() {
    var K = P2.K2S, mes, ini, N, h = '', hoy = S.hoy;
    if (!K.vista) K.vista = 'mes'; if (!K.mes) K.mes = hoy.slice(0, 7); if (!K.wk) K.wk = P2.lun(K.dia || hoy);
    if (corp()) K.sede = E.sc; mes = K.vista === 'mes';
    var ev = P2.ev().filter(function (e) { return !K.sede || String(e.site) === String(K.sede); }), px = prox();
    if (!K.dia) K.dia = mes ? (px && px.f.slice(0, 7) === K.mes ? px.f : K.mes === hoy.slice(0, 7) ? hoy : K.mes + '-01') : (px && px.f >= K.wk && px.f <= P2.mas(K.wk, 6) ? px.f : K.wk);
    ini = mes ? P2.lun(K.mes + '-01') : K.wk; N = mes ? Math.ceil((((dt(K.mes + '-01').getDay() + 6) % 7) + new Date(Number(K.mes.slice(0, 4)), Number(K.mes.slice(5)), 0).getDate()) / 7) * 7 : 7;
    var tx = function (e) { return e.tipo === 'fum' ? 'Fumigación' : { realizada: 'Recolectado', confirmada: 'Confirmada', estimada: 'Por confirmar', sinregistro: 'Sin registro' }[e.status]; }, kl = function (e) { return e.tipo === 'fum' ? 'mo' : { realizada: '', confirmada: 'az', estimada: 'i', sinregistro: 'sr' }[e.status]; };
    var de = function (d) { return ev.filter(function (e) { return e.date === d; }); }, col = varias() && !K.sede;
    for (var k = 0; k < N; k++) {
      var d = P2.mas(ini, k), L = de(d), fu = mes && d.slice(0, 7) !== K.mes, D = dt(d);
      h += mes ? '<button type="button" onclick="CZ.dia(\'' + d + '\')" class="' + (fu ? 'fu ' : '') + (d === hoy ? 'hy' : '') + '" aria-pressed="' + (K.dia === d) + '" aria-label="' + fd(d) + (L.length ? ', ' + pl(L.length, 'visita', 'visitas') : '') + '"><b>' + D.getDate() + '</b>' + (fu ? '' : L.slice(0, 2).map(function (e) { return ES(col && e.tipo !== 'fum' ? esc(nm(sede(e.site))) : e.tipo === 'fum' ? 'Fumigación' : e.status === 'realizada' ? kg(e.kg) + ' kg' : e.status === 'confirmada' ? (e.hora ? esc(String(e.hora).split(' ')[0]) : 'Conf.') : tx(e) === 'Sin registro' ? 'Sin reg.' : 'Por conf.', kl(e)); }).join('') + (L.length > 2 ? '<small class="ms">+' + (L.length - 2) + '</small>' : '')) + '</button>'
        : '<button type="button" class="sm2" onclick="CZ.dia(\'' + d + '\')" aria-pressed="' + (K.dia === d) + '"><span class="q ' + (L[0] ? { '': 'me', az: 'ci', i: '', mo: 'mo', sr: 'ro' }[kl(L[0])] : '') + '"><b>' + D.getDate() + '</b><small>' + DIA[D.getDay()].slice(0, 3) + '</small></span><span>' + (L.length ? L.map(function (e) { return '<b>' + (varias() ? esc(nm(sede(e.site))) : e.tipo === 'fum' ? 'Fumigación' : 'Recolección') + '</b> <span class="mu">' + (e.tipo === 'rec' && e.status === 'realizada' ? kg(e.kg) + ' kg' : tx(e).toLowerCase() + (e.hora ? ', cerca de las ' + nb(e.hora) : '')) + '</span>'; }).join('<br>') : '<span class="mu">Sin visita</span>') + '</span></button>';
    }
    var DD = de(K.dia), v = viene(), det = DD.map(function (e) {
      var s = sede(e.site), a = varias() ? esc(nm(s)) + '. ' : '', r = e.tipo === 'rec' && e.status === 'realizada' && reciboDe(e.name, e.date), x = v.find(function (y) { return y.f === e.date && y.s === String(e.site) && y.t === e.tipo; });
      if (e.tipo === 'fum') return '<div class="dt"><b>' + (e.status === 'realizada' ? 'Fumigación hecha' : e.status === 'confirmada' ? 'Fumigación confirmada' : 'Fumigación por confirmar') + '</b><p class="mu">' + a + (e.hora ? 'Cerca de las ' + nb(e.hora) : 'Control de plagas') + '</p>' + (e.status === 'realizada' ? BT('Pedir su constancia', "saAbrir('docs')", 'mi') : BT('Pedir otra fecha', cambiar(x || { t: 'fum', s: String(e.site) }), 'mi')) + '</div>';
      if (e.status === 'realizada') return '<div class="dt"><b>' + kg(e.kg) + ' kg recolectados</b><p class="mu">' + a + (r ? 'Recibo ' + esc(r.recibo || 's/n') + (r.bolsas ? ', ' + pl(r.bolsas, 'bolsa', 'bolsas') : '') : '') + '</p>' + (r && r.recibo ? LI('Ver recibo', r.url, 'mi') : '') + '</div>';
      if (e.status === 'sinregistro') return '<div class="dt"><b>Visita sin registro</b><p class="mu">' + a + 'Era una fecha según su plan y no tenemos el recibo. No acredita una recolección.</p>' + BT('Consultar a ECOVSA', "saAbrir('otro')", 'mi') + '</div>';
      return '<div class="dt"><b>' + (e.status === 'confirmada' ? 'Visita confirmada' : 'Visita por confirmar') + '</b><p class="mu">' + a + (e.status === 'confirmada' ? (e.hora ? 'Cerca de las ' + nb(e.hora) : 'Ya está en la ruta de ese día') : 'Fecha según su plan. Logística se la confirma') + '</p>' + BT('Pedir otra fecha', cambiar(x || { t: 'rec', s: String(e.site) }), 'mi') + '</div>';
    }).join('');
    v.filter(function (x) { return x.f === K.dia && x.pide && !DD.some(function (e) { return String(e.site) === x.s && e.tipo === x.t; }); }).forEach(function (x) { det += '<div class="dt"><b>' + (x.t === 'fum' ? 'Fumigación' : 'Visita') + ' que pidió</b><p class="mu">' + (varias() ? esc(nm(sede(x.s))) + '. ' : '') + 'Por confirmar</p></div>'; });
    if (!det) det = '<p class="mu" style="margin-bottom:16px">' + (K.dia >= hoy ? 'Sin visita. Puede pedir que pasemos este día.' : 'Ese día no hubo recolección.') + '</p>' + (K.dia >= hoy ? BT('Pedir una visita', 'queNecesita()', 'p') : '');
    var PV = pedV().filter(function (p) { return !corp() || !E.sc || String(p.clienteId) === E.sc; }), G = [], R = P2.rango(); PV.forEach(function (p) { if (G.indexOf(p.grupo) < 0) G.push(p.grupo); });
    var fa = mes ? K.mes <= R[0].slice(0, 7) : K.wk <= P2.lun(R[0]), fs = mes ? K.mes >= R[1].slice(0, 7) : P2.mas(K.wk, 7) > R[1];
    var tb = mes ? K.mes : '', EV = ev.filter(function (e) { return e.tipo === 'rec' && (mes ? e.date.slice(0, 7) === tb : e.date >= K.wk && e.date <= P2.mas(K.wk, 6)); });
    return visita(1) + '<div class="vs"><section class="cd" data-paso="cal"><div class="hd"><h2>' + (mes ? mesN(K.mes) + ' de ' + K.mes.slice(0, 4) : 'Semana del ' + dm(K.wk)) + '</h2><div class="bs">' + SEG('cal', [['mes', 'Mes'], ['semana', 'Semana']], K.vista) + '<span class="nvc"><button type="button" onclick="CZ.mueve(-1)" aria-label="Antes"' + (fa ? ' disabled' : '') + '>' + I('iz', 18) + '</button><button type="button" onclick="K2.hoy()">Hoy</button><button type="button" onclick="CZ.mueve(1)" aria-label="Después"' + (fs ? ' disabled' : '') + '>' + I('de', 18) + '</button></span></div></div><div class="' + (mes ? 'ca' : 'csm') + '">' + (mes ? ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'].map(function (x) { return '<span>' + x + '</span>'; }).join('') : '') + h + '</div><p class="ley lc"><span>' + ES('Recolectado') + '</span><span>' + ES('Confirmada', 'az') + '</span><span>' + ES('Por confirmar', 'i') + '</span>' + (ev.some(function (e) { return e.tipo === 'fum'; }) ? '<span>' + ES('Fumigación', 'mo') + '</span>' : '') + (ev.some(function (e) { return e.status === 'sinregistro'; }) ? '<span>' + ES('Sin registro', 'sr') + '</span>' : '') + '</p></section>' +
      '<div class="lad"><section class="cd"><h2 style="margin-bottom:12px">' + fd(K.dia) + '</h2>' + det + '</section><section class="cd"><h2>Visitas que pidió</h2>' + (G.length ? pedidosV(G) : '<p class="mu" style="margin:8px 0 14px">No tiene visitas pedidas.</p>' + BT('Pedir una visita', 'queNecesita()', 'mi')) + '</section>' + atencion(1) + '</div></div>' +
      (varias() ? '<section class="cd" style="margin-top:20px"><h2 style="margin-bottom:14px">Fechas por sede</h2><div class="' + (S.sedes.length > 12 && !K.sede ? 'sc' : '') + '"><table class="tb ap"><tbody>' + S.sedes.filter(function (s) { return !K.sede || id(s) === String(K.sede); }).map(function (s) { var L = EV.filter(function (e) { return String(e.site) === id(s); }); return '<tr><td><b>' + esc(nm(s)) + '</b><small>' + esc(cap(s.frecuencia) || '') + '</small></td><td class="ch">' + (L.map(function (e) { return '<span class="' + { realizada: 'h', confirmada: 'c', estimada: '', sinregistro: 's' }[e.status] + '" title="' + tx(e) + '">' + dt(e.date).getDate() + '</span>'; }).join('') || '<small>Sin visitas</small>') + '</td><td>' + pl(L.length, 'visita', 'visitas') + '</td></tr>'; }).join('') + '</tbody></table></div></section>' : '');
  }
  /* visitas pedidas: cambiar, cancelar, pedir un cambio y unir (las mismas acciones de siempre) */
  function pedidosV(G) {
    var rec = pedV().filter(function (p) { return p.puede && p.servicio === 'recoleccion'; }), u = function (k) { return rec.map(function (p) { return p[k]; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).length; };
    return '<ul class="at">' + G.map(function (g) {
      var L = P5.grupoDe(g).filter(function (p) { return !p.cancelada && !p.unidoA; }), p = L[0] || {}, F = P5.fechaDe(p), e = P5.estado(p)[0], sv = L.map(function (x) { return x.servicio === 'fumigacion' ? 'Fumigación' : 'Recolección'; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).join(' y ');
      return '<li>' + ICO(p.servicio === 'fumigacion' ? 'pla' : 'cam', p.confirmada ? 'me' : 'ci') + '<span><b>' + sv + (F ? ', ' + corto(F) : '') + '</b><small>' + (varias() ? L.map(function (x) { return esc(nm(sede(x.clienteId)) || ''); }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(', ') + '. ' : '') + esc(e.replace(' · ', ', ')) + '</small><span class="bs">' + (p.puede ? BT('Cambiar', 'nqCambiar(' + q(g) + ')', 'mi') + BT('Cancelar', 'nqCancelar(' + q(g) + ')', 'mi') : p.confirmada && !(p.pideCambio && p.pideCambio.estado === 'pendiente') ? BT('Pedir un cambio', 'nqPedirCambio(' + q(g) + ')', 'mi') : '') + '</span></span></li>';
    }).join('') + '</ul>' + (u('grupo') > 1 && u('fechaPref') > 1 ? BT('Unirlas en un solo día', 'nqUnir()', 'p an') : '');
  }
  function camino() {
    var u = S.sedes[0] && S.sedes[0].ultimaVisita, h = visita(1);
    var v = P2.SG.v;
    if (v && v.estado === 'hecha') return h;
    if (v) return h + (v.estado === 'siguiente' && v.camion && v.local ? '<div class="viejo" data-viejo=".r-grid-track>section:first-child"></div>' : '<p class="nota">' + (v.estado === 'llego' ? 'Nuestro equipo está haciendo la recolección.' : v.estado === 'norecolectada' ? 'Si prefiere, escríbanos y le respondemos en Pedidos.' : v.estado === 'siguiente' ? 'En cuanto el camión envíe su posición, lo verá aquí en el mapa.' : 'El mapa aparece cuando su local es la siguiente parada. La hora es estimada y puede variar por el tráfico.') + '</p>');
    h += '<p class="nota">' + (P2.SG.t ? 'Hoy no tiene una recolección programada. El día de su visita, aquí ve en qué va el camión y cuándo llega. El mapa aparece cuando su local es la siguiente parada.' : 'Revisando su visita de hoy.') + '</p>';
    if (u && u.fecha) h += '<section class="cd" style="margin-top:20px"><div class="hd"><h2>Así fue su última visita</h2>' + BT('Ver recibos', "ir('recibos')", 'mi') + '</div><p class="mu">' + fd(u.fecha) + (u.recibo ? ', recibo ' + esc(u.recibo) : '') + '</p><div class="cif"><div><b>' + nb(u.desde || '—') + '</b><span>llegamos</span></div><div><b>' + (u.minutos != null ? u.minutos + '<small> min</small>' : '—') + '</b><span>en su local</span></div><div><b>' + kg(u.kg || 0) + '<small> kg</small></b><span>recolectados</span></div></div></section>';
    return h + (whats() ? '<div style="margin-top:20px">' + whats() + '</div>' : '');
  }

  /* ── recibos ── */
  function recibos() {
    var P = PR, F = P.filas || [], hm = S.hoy.slice(0, 7), an = P2.mas(hm + '-01', -1).slice(0, 7), oc = P.vuelo || P.exportando, k = P.modo === 'rango' || P.modo === 'todo' ? P.modo : P.mes === an ? 'ant' : 'mes', ids = (P.seleccion || []).map(String), multi = S.sedes.length > 1, tot = P.datos ? P.datos.resumen.totales.kg : 0;
    if (E.rec >= F.length) E.rec = 0;
    var L = F.map(function (r) { return { n: 'Recibo ' + esc(r.recibo || 's/n'), b: (multi ? esc(cortoN(r.sede)) + ', ' : '') + (r.fecha ? f(r.fecha) : ''), q: '<small>' + kg(r.kg) + ' kg</small>', k: 'Recibo ' + esc(r.recibo || 's/n'), g: kg(r.kg) + ' kg recolectados', s: esc(r.sede), r: [['Fecha', r.fecha ? f(r.fecha) : '—'], ['Bolsas', r.bolsas || '—']].concat([['Bolsas rojas', r.kgBio], ['Punzocortantes', r.kgPunzo], ['Anatomopatológicos', r.kgAnatomo]].filter(function (x) { return x[1] > 0; }).map(function (x) { return [x[0], kg(x[1]) + ' kg']; })), x: 'Desechos retirados y pesados en el lugar.', f: 'Resumen de su recibo firmado' }; });
    var d = F[E.rec]; if (d) L[E.rec].bs = BT('Ver y descargar', 'Portal3102.previa(' + E.rec + ')', 'p', 'ojo', !d.recibo || P.exportando ? ' disabled' : '') + BT('Tengo una duda', "saAbrir('otro')");
    var cab = '<div class="hd ba">' + sub() + '<div class="bs">' + (!F.length && !P.vuelo ? '' : BT('Reporte', 'Portal3102.reporte()', '', 'doc', !P.datos || oc ? ' disabled' : '') + BT(P.exportando ? '<span>Preparando</span>' : 'Descargar ' + (F.length === 1 ? 'el recibo' : F.length + ' recibos'), 'Portal3102.zip()', 'p', 'baj', !F.length || oc ? ' disabled' : '')) + '</div></div>';
    var fil = '<section class="cd filt">' + SEG('per', [['mes', mesN(hm)], ['ant', mesN(an)], ['todo', 'Todos'], ['rango', 'Rango']], k) + (k === 'rango' ? '<label for="z-d">Desde<input type="date" id="z-d" value="' + esc(E.rd || (P.datos || P).desde) + '" max="' + esc(S.hoy) + '" oninput="CZ.rf(\'rd\',this.value)"></label><label for="z-a">Hasta<input type="date" id="z-a" value="' + esc(E.ra || (P.datos || P).hasta) + '" max="' + esc(S.hoy) + '" oninput="CZ.rf(\'ra\',this.value)"></label>' + BT('Ver recibos', 'CZ.rango()', 'p', '', P.exportando ? ' disabled' : '') : '') +
      (multi ? (S.sedes.length <= 6 || E.panel ? (S.sedes.length > 6 ? '<label class="bus" for="z-bs">' + I('bus', 18) + '<input id="z-bs" placeholder="Buscar sede" aria-label="Buscar sede" oninput="CZ.filS(this.value)"></label>' : '') + '<div class="chs' + (S.sedes.length > 6 ? ' mu2' : '') + '"><button type="button" onclick="CZ.rs(\'\')" aria-pressed="' + (ids.length === S.sedes.length) + '">Todas</button>' + S.sedes.map(function (s) { return '<button type="button" onclick="CZ.rs(' + q(id(s)) + ')" aria-pressed="' + (ids.length < S.sedes.length && ids.indexOf(id(s)) >= 0) + '">' + esc(nm(s)) + '</button>'; }).join('') + '</div>' : BT(ids.length === S.sedes.length ? 'Todas las sedes' : pl(ids.length, 'sede', 'sedes'), 'CZ.panel()', '', 'sed')) : '') + '<b class="tot">' + (P.vuelo ? 'Consultando' : kg(tot) + ' kg') + '</b><p id="r102-progreso" class="prg" role="status" aria-live="polite"></p></section>';
    if (P.error) return cab + fil + vacio('No se pudo consultar', esc(P.error), BT('Volver a consultar', 'CZ.otra()', 'p'));
    if (!P.datos && !F.length) return cab + fil + '<div class="sk"><i></i><i></i></div>';
    if (!F.length) return cab + fil + (P.vuelo ? '<div class="sk"><i></i><i></i></div>' : esNuevo() ? servNuevo() + vacio('Su primer recibo aparecerá aquí', 'Después de su primera visita verá el recibo y los kilos recolectados.', BT('Pedir la primera visita', "solicitar('Primera recolección','Desechos peligrosos')", 'p')) : vacio(k === 'todo' ? 'No hay recibos' : 'No hay recibos en esas fechas', 'Pruebe con otro periodo' + (multi ? ' o con otra sede.' : '.')));
    return cab + fil + visor(L, E.rec, 'recibo');
  }
  function sub() { return V === 'recibos' || V === 'certificados' ? SEG('sub', [['recibos', 'Recibos de visita'], ['certificados', 'Certificados']], V) : ''; }
  function porEmitir() { return '<section class="cd avi" style="margin-bottom:20px">' + ICO('doc', 'ci') + '<div><b>Su certificado de servicio está por emitirse</b><p>Le avisamos cuando esté disponible.</p></div><div class="bs">' + BT('Consultar a ECOVSA', "saAbrir('docs','cert')", 'mi') + '</div></section>'; }
  /* los certificados de servicio de todas las sedes de la persona, cada uno en pequeño: uno por sede, o uno solo si es de la cuenta. Si a una sede le falta, se dice cuál */
  function servNuevo() {
    var S0 = S, F = w.P53 && P53.adm() ? P53.full() : S, L; S = F; try { L = certs().filter(function (c) { return c.serv; }); } finally { S = S0; }
    var fal = !L.length || corp() ? [] : F.sedes.filter(function (s) { return !F.servicio.some(function (c) { return cubre(c, s); }); });
    if (!L.length) return porEmitir();
    return '<div class="cms">' + L.map(function (c, i) { return '<section class="cd cmt">' + (i < 4 && c.url ? mini(c) : '') + '<div><b>Certificado de servicio</b><p>' + c.s + '</p><p>' + c.b + '</p><div class="bs">' + LI('Ver y descargar', c.url, 'p', 'ojo') + '</div></div></section>'; }).join('') + fal.map(function (s) { return '<section class="cd cmt"><div class="cmi no">' + I('doc', 34) + '</div><div><b>Certificado de servicio</b><p>' + esc(s.nombre) + '</p><p>Está por emitirse. Le avisamos cuando esté disponible.</p><div class="bs">' + BT('Consultar a ECOVSA', "saAbrir('docs','cert')", 'mi') + '</div></div></section>'; }).join('') + '</div>';
  }
  /* quien administra varias clínicas ve arriba todos sus certificados de servicio; abajo, los de tratamiento de la sede elegida */
  function varClin() { return !!(w.P53 && P53.adm()); }
  function listaC() { var L = certs(); return varClin() ? L.filter(function (c) { return !c.serv; }) : L; }
  function certificados() {
    var L = listaC(), i = Math.max(0, L.findIndex(function (c) { return c.id === E.cer; })), v = varClin(), hay = L.some(function (c) { return c.serv; });
    return '<div class="hd ba">' + sub() + BT('Para el inspector', 'CZ.inspector()', '', 'cel') + '</div>' + (v ? servNuevo() + '<div class="hd ba"><h2>Tratamiento y disposición' + (S.sedes.length === 1 ? ', ' + esc(nm(S.sedes[0])) : '') + '</h2></div>' : hay ? '' : porEmitir()) + (L.length ? visor(L, i, 'certI') : vacio('Todavía no hay certificados' + (v ? ' de tratamiento' : ''), 'Se emiten por periodo y quedan guardados aquí.'));
  }

  /* ── pagos ── */
  function ops(n, pri) {
    var y = S.yappy && w.Yap, e = w.Efectivo && Efectivo.puede(), a = n ? q(n) : '';
    return (y ? BT('Pagar con Yappy', 'Yap.abre(' + a + ')', 'p', 'cel') : '') + BT(y ? 'Pagué por ACH o depósito' : 'Subir comprobante', n ? 'CZ.pague(' + a + ')' : 'comprobante()', y ? '' : pri === 0 ? '' : 'p', y ? '' : 'baj') + (e ? BT('Pagar en efectivo', 'Efectivo.abre(' + a + ')', '', 'efe') : '');
  }
  function saldo() {
    var P = abiertas(), ve = P.filter(vencida), t = P.reduce(function (s, x) { return s + x.saldo; }, 0), x = P.slice().sort(function (a, b) { return String(a.vencimiento).localeCompare(String(b.vencimiento)); })[0];
    if (!P.length) return '<section class="cd deb al">' + EMB('peq') + '<div><p class="mu">Su cuenta</p><b class="mon">Está al día</b><p class="mu">No tiene facturas pendientes.</p></div><div class="bs">' + BT('Ver certificados', "ir('certificados')", 'p') + '</div></section>';
    return '<section class="cd deb ' + (ve.length ? 'ven' : '') + '"><div><p class="mu">' + (ve.length ? 'Saldo pendiente' : 'Por pagar') + '</p><b class="mon">' + B(t) + '</b><p class="mu">' + (ve.length ? pl(ve.length, 'factura vencida', 'facturas vencidas') + (P.length > ve.length ? ' y ' + (P.length - ve.length) + ' por vencer' : '') : (P.length > 1 ? pl(P.length, 'factura', 'facturas') + ', la próxima vence el ' : 'Factura ' + esc(nFac(x.factura)) + ', vence el ') + (x.vencimiento ? dm(x.vencimiento) : '')) + '</p></div><div class="bs">' + ops() + (S.ayuda ? '' : BT('Necesito ayuda', 'ayudaPago()')) + '</div>' + (S.ayuda ? '<p class="nt">Ya recibimos su mensaje (' + esc(S.ayuda.folio) + '). Una persona de nuestro equipo le llama.</p>' : '') + '</section>';
  }
  function efectivo() {
    var c = S.cobroEfectivo; if (!c) return '';
    return '<section class="cd avi" style="margin-top:20px">' + ICO('efe', 'me') + '<div><b>Pago en efectivo, ' + B(c.total) + '</b><p>' + (c.dia ? 'Pidió que pasemos el ' + fd(c.dia).toLowerCase() + (c.horario ? ', ' + esc(c.horario.toLowerCase()) : '') + '. ' : '') + (c.respuesta ? 'ECOVSA respondió: ' + esc(c.respuesta) : 'Cobros le confirma la visita.') + '</p></div><div class="bs">' + ES(c.respuesta ? 'Respondido' : 'Por confirmar', c.respuesta ? '' : 'i') + BT('Ver', 'verSolicitud(' + q(c.folio) + ')', 'mi') + '</div></section>';
  }
  /* 3.204 · formas de pago de quien no es corporativo: las que ya puede usar y las que vienen (Yappy y tarjeta), que no se pueden tocar hasta encenderlas en el servidor */
  function formas() {
    var g = S.pagos; if (nivel() !== 'micro' || !g) return ''; var hay = abiertas().length;
    var L = [['baj', 'ACH o depósito', 'Transfiera y suba su comprobante', 'comprobante()', 1]].concat(g.efectivo ? [['efe', 'Efectivo', S.cobroEfectivo ? 'Ya pidió que pasemos a cobrar' : 'Pasamos por su local a cobrar', S.cobroEfectivo ? '' : 'Efectivo.abre()', 1]] : [], [['cel', 'Yappy', 'Pague desde su celular', S.yappy && w.Yap ? 'Yap.abre()' : '', S.yappy && w.Yap], ['pag', 'Tarjeta de crédito', 'Pague con su tarjeta', '', 0]]);
    return '<section class="cd" style="margin-top:20px"><h2>Formas de pago</h2>' + (hay ? '' : '<p class="mu">No tiene facturas por pagar. Cuando tenga una, podrá pagarla desde aquí.</p>') + '<div class="fps">' + L.map(function (x) { var t = x[4] && hay && x[3], c = '<i class="ico ' + (x[4] ? 'me' : '') + '">' + I(x[0]) + '</i><span><b>' + x[1] + '</b><small>' + x[2] + '</small></span>' + (x[4] ? (t ? I('de', 18) : '') : ES('Próximamente', 'i')); return t ? '<button type="button" class="fp" onclick="' + x[3] + '">' + c + '</button>' : '<div class="fp' + (x[4] && hay ? '' : ' no') + '">' + c + '</div>'; }).join('') + '</div></section>';
  }
  function facL() { return (S.facturas || []).slice().sort(function (a, b) { return String(b.fecha).localeCompare(String(a.fecha)) || (b.saldo > .009) - (a.saldo > .009); }); }
  function pagos() {
    var F = facL(), i = F.findIndex(function (x) { return x.factura === E.fac; }); if (i < 0) { i = F.findIndex(function (x) { return x.saldo > .009; }); if (i < 0) i = 0; }
    var ck = { 't-bad': 'sr', 't-ok': '', 't-info': 'wa', 't-gris': 'i' }, est = function (x) { var e = estFac(x); return ES(e[1].replace(' ✓', ''), ck[e[0]]); }, nd = function (x) { var s = x.sedeId && sede(x.sedeId); return s && varias() ? nm(s) : ''; };
    var L = F.map(function (x) {
      var c = String(x.concepto || '').split('·')[0].replace(/\s+/g, ' ').trim() || 'Servicio', pa = x.saldo <= .009 && x.estado !== 'INCOBRABLE', ab = x.estado === 'PARCIAL' ? x.total - x.saldo : 0, s = nd(x);
      return { n: mesDe(x.fecha), b: 'N.º ' + esc(nFac(x.factura)) + (s ? ', ' + esc(s) : ''), i: 'pag', p: x.saldo > .009, q: est(x), k: 'Factura ' + esc(nFac(x.factura)), g: B(x.total), s: esc(x.sedeId && sede(x.sedeId) ? sede(x.sedeId).nombre : S.yo.razonSocial || ''), r: [['Emitida', f(x.fecha)]].concat(x.vencimiento ? [[x.vencimiento >= S.hoy ? 'Vence' : pa ? 'Vencía' : 'Venció', f(x.vencimiento)]] : [], [['Total', B(x.total)]], ab > .009 ? [['Abonado', B(ab)]] : [], x.estado === 'INCOBRABLE' ? [] : [['Por pagar', B(x.saldo)]]), x: esc(may(c)) + '.', f: 'Esta vista no reemplaza su factura fiscal', z: pa ? 'Pagada' : '', bs: (x.saldo > .009 ? ops(x.factura) : '') + BT('Tengo una duda', 'CZ.duda(' + q(x.factura) + ')') };
    });
    var C = S.comprobantes || [], CP = C.length ? '<section class="cd"><h2>Comprobantes enviados</h2><ul class="at">' + C.slice(0, 6).map(function (c) { var e = EST_CP[c.estado] || EST_CP.recibido, fs = String(c.facturas || '').split(/[,;\s]+/).filter(Boolean).map(function (n) { return esc(nFac(n)); }).join(', '); return '<li>' + ICO(c.estado === 'aplicado' ? 'ok' : 'doc', c.estado === 'aplicado' ? 'me' : c.estado === 'rechazado' ? 'ro' : 'ci') + '<span><b>' + B(c.monto) + (fs ? ', factura ' + fs : '') + '</b><small>' + (c.estado === 'rechazado' ? esc(c.motivo || 'Nuestro equipo le contacta.') : 'Enviado el ' + f(c.fecha) + ', ' + esc(c.folio)) + '</small></span>' + ES(e[1].replace(' ✓', ''), { 't-gris': 'i', 't-warn': 'wa', 't-ok': '', 't-bad': 'sr' }[e[0]]) + '</li>'; }).join('') + '</ul></section>' : '';
    var h = (pausa() ? aviso() + '<div style="height:20px"></div>' : '') + saldo() + efectivo() + formas();
    if (!F.length) return h + (CP ? '<div style="margin-top:20px">' + CP + '</div>' : '') + '<div style="margin-top:20px">' + vacio('Aún no hay facturas', 'Cuando se emitan, las verá aquí.') + '</div>';
    return h + '<div class="hd ba"><h2>Sus facturas</h2>' + SEG('vf', [['hojas', 'Hojas'], ['lista', 'Lista']], E.vf) + '</div>' + (E.vf === 'hojas' ? visor(L, i, 'facI', CP) : '<section class="cd" style="padding-block:8px"><table class="tb ap fa"><thead><tr><th>Factura</th><th>Total</th><th>Saldo</th><th>Vence</th><th>Estado</th></tr></thead><tbody>' + F.map(function (x, k) { return '<tr><td><b>' + L[k].n + '</b><small>' + L[k].b + '</small></td><td>' + B(x.total) + '</td><td class="ap0">' + B(x.saldo) + '</td><td class="ap0">' + (x.saldo > .009 && x.vencimiento ? f(x.vencimiento) : '—') + '</td><td>' + est(x) + '</td></tr>'; }).join('') + '</tbody></table></section>' + (CP ? '<div style="margin-top:20px">' + CP + '</div>' : ''));
  }

  /* ── servicios ── */
  function servicios() {
    var una = S.sedes.length === 1 ? S.sedes[0] : null, n = function (k) { return S.sedes.filter(function (s) { return s.contratado ? s.contratado[k] !== false && (k === 'peligrosos' || s.contratado[k]) : k === 'peligrosos'; }).length; }, nv = esNuevo();
    var ini = una && una.contratado62 && una.contratado62.empieza || {}, sol = una && una.contratado62 && una.contratado62.solidos || {}, fum = una && una.fum || {}, x = una && prox();
    var fila = function (ic, k, nom, det, on) { var a = n(k), si = a > 0, e = ini[k]; return '<li>' + ICO(ic, si ? 'me' : '') + '<span><b>' + nom + '</b><small>' + (si ? (una ? (e ? 'Empieza el ' + f(e) : det) : 'En ' + pl(a, 'sede', 'sedes') + (a < S.sedes.length ? ' de ' + S.sedes.length : '')) : 'Disponible para su local') + '</small></span>' + (si ? ES(e ? 'Por empezar' : nv && k === 'peligrosos' ? 'Por coordinar' : 'Contratado', e || nv ? 'az' : '') : '') + on(si) + '</li>'; };
    var SV = fila('cam', 'peligrosos', 'Desechos peligrosos', esc(cap(una && una.frecuencia) || '') + (x ? ', próxima el ' + dm(x.f) : ''), function (si) { return si ? BT(nv ? 'Pedir la primera' : 'Pedir visita', nv ? "solicitar('Primera recolección','Desechos peligrosos')" : "queNecesita('recoleccion')", 'mi') : BT('Agregar', "CZ.cotiza('Desechos peligrosos')", 'mi'); }) +
      fila('pla', 'fumigacion', 'Fumigación', esc(fum.frec || '') + (fum.ultima ? ', la última el ' + f(fum.ultima) : ''), function (si) { return BT(si ? (fum.toca ? 'Agendar' : 'Pedir') : 'Agregar', "queNecesita('fumigacion')", 'mi'); }) +
      fila('bol', 'solidos', 'Desechos sólidos', esc(cap(sol.frec || una && una.frecuencia) || '') + ', en su ruta de sólidos', function (si) { return si ? '' : BT('Agregar', "CZ.cotiza('Desechos sólidos')", 'mi'); });
    var IN = una && una.contratado62 && una.contratado62.insumos || [];
    var ins = una && IN.length ? '<section class="cd"><div class="hd"><h2>Insumos incluidos</h2>' + BT('Pedir más', "pedir('Bolsas rojas')", 'mi') + '</div><ul class="at">' + IN.map(function (i) { return '<li><i class="ico ci"><b>' + esc(i.cantidad) + '</b></i><span><b>' + esc(i.nombre) + '</b><small>' + esc(i.cada) + '</small></span>' + (i.desde ? ES('Empieza el ' + f(i.desde), 'az') : i.toca ? ES('En su próxima visita', 'wa') : ES('Entregado ' + esc(i.yaTxt || 'este mes'))) + '</li>'; }).join('') + '</ul><p class="mu pe" style="margin-top:14px">Lo que pida además de lo incluido se cobra aparte.</p></section>' : '';
    var sl = n('solidos') < S.sedes.length ? '<section class="cd sol"><img src="' + IMG.solidos + '" alt="Contenedores para desechos sólidos"><div><h2>Desechos sólidos</h2><p class="mu">Recogemos la basura común de su local en los días que elija, contada y pesada en cada visita.</p>' + BT('Quiero una cotización', "CZ.cotiza('Desechos sólidos')", 'ver') + '</div></section>' : '';
    var otros = (S.catalogo || []).filter(function (c) { return !YA_EN_VITRINA.test(c.nombre || ''); });
    return '<section class="aur"><i class="lz a"></i><i class="lz b2"></i><div><h2>Todo para manejar sus desechos con seguridad</h2><p>Envases, insumos y servicios con la garantía de su recolección.</p></div>' + BT('Hablar con un asesor', "saAbrir('asesoria')", 'bl', 'msg') + '</section><div class="dos"><section class="cd" data-paso="sv"><h2>Sus servicios</h2><ul class="at">' + SV + '</ul></section>' + (ins || sl) + '</div>' + (ins && sl ? '<div style="margin-top:20px">' + sl + '</div>' : '') +
      '<h2 class="tt">Envases, insumos y servicios</h2><div class="pro">' + CAT.filter(function (c) { return !c.lleno; }).map(function (c) { var fu = c.k === 'fumiga', si = n('fumigacion') > 0; return '<section class="cd"><div class="fo2"><img src="' + IMG[c.k] + '" alt=""></div><h3>' + (fu ? 'Fumigación' : c.n) + '</h3><p class="mu">' + c.d + '</p>' + BT(fu ? (si ? 'Agendar' : 'Cotizar') : 'Solicitar', fu ? "queNecesita('fumigacion')" : 'pedir(' + q(c.n) + ')', fu ? '' : 'p') + '</section>'; }).join('') + '</div>' +
      '<section class="cd" style="margin-top:20px"><div class="hd"><h2>' + (otros.length ? 'Más de nuestro catálogo' : '¿Busca otra cosa?') + '</h2>' + BT('Pedir otro servicio', "saAbrir('otro')", 'mi') + '</div>' + (otros.length ? '<ul class="at">' + otros.map(function (c) { return '<li>' + ICO('ped') + '<span><b>' + esc(c.nombre) + '</b><small>' + esc(c.descripcion || '') + '</small></span>' + BT('Solicitar', 'CZ.cotiza(' + q(c.nombre) + ')', 'mi') + '</li>'; }).join('') + '</ul>' : '<p class="mu" style="margin-top:8px">Cuéntenos y Mercadeo lo contacta.</p>') + '</section>';
  }

  /* ── pedidos ── */
  var TEMAS = [['servicio', 'cam', 'Una visita o servicio', 'Recolección o fumigación'], ['insumos', 'ped', 'Bolsas o envases', 'Van con su próxima visita'], ['pagos', 'pag', 'Facturas y pagos', 'Una duda, pedir una factura o escribirle a Cobros'], ['docs', 'doc', 'Certificados y documentos', 'Su certificado o papeles para el MINSA'], ['asesoria', 'msg', 'Asesoría', 'Capacitación, normas o una inspección'], ['otro', 'ay', 'Otra cosa', 'Cuéntenos con sus palabras']], PASO = ['Recibido', 'En proceso', 'Listo'];
  function pasoDe(p) { return p.cancelada || p.unidoA ? -1 : p.confirmada && P5.fechaDe(p) >= S.hoy ? 1 : p.cerrada ? 2 : p.confirmada || p.respuesta || p.programada ? 1 : 0; }
  function pedidos() {
    var L = S.pedidos.filter(function (p) { return !p.ocultar; }).slice().sort(function (a, b) { return String(b.fecha).localeCompare(String(a.fecha)) || String(b.folio).localeCompare(String(a.folio)); }), abi = L.filter(function (p) { var k = pasoDe(p); return k === 0 || k === 1; }), v = E.ped || (abi.length || !L.length ? 'ab' : 'to'), M = v === 'ab' ? abi : L, G = [];
    pedV().forEach(function (p) { if (G.indexOf(p.grupo) < 0) G.push(p.grupo); });
    var tit = function (p) { return p.visita ? (p.servicio === 'fumigacion' ? 'Fumigación' : 'Recolección') : p.tipo === 'recoleccion' ? 'Depósito lleno' : p.item === 'Facturas y pagos' && p.resumen ? p.resumen.split(' · ')[0] : p.item || p.resumen || p.tipoSol || 'Solicitud'; };
    var det = function (p) { var s = p.clienteId && sede(p.clienteId), a = varias() && (s ? nm(s) : p.sede ? cortoN(p.sede) : ''), e = p.visita ? P5.estado(p)[0].replace(' · ', ', ') : p.respuesta && !p.cerrada ? 'ECOVSA le respondió' : String(p.estado || ''); return (p.fecha ? f(p.fecha) + '. ' : '') + (a ? esc(a) + '. ' : '') + esc(e); };
    return '<section class="cd" data-paso="tem"><h2>¿En qué le ayudamos?</h2><div class="nec tem">' + TEMAS.map(function (t) { return '<button type="button" onclick="saAbrir(\'' + t[0] + '\')"><i>' + I(t[1], 22) + '</i><b>' + t[2] + '</b><small>' + t[3] + '</small></button>'; }).join('') + '</div></section>' + (G.length ? '<section class="cd" style="margin-top:20px"><h2>Visitas pedidas</h2><p class="mu">Mientras Logística no las confirme, puede cambiarlas o cancelarlas.</p>' + pedidosV(G) + '</section>' : '') +
      '<section class="cd" style="margin-top:20px"><div class="hd"><h2>Sus pedidos</h2>' + (L.length > abi.length && abi.length ? SEG('ped', [['ab', 'Abiertos'], ['to', 'Todos']], v) : '') + '</div>' + (M.length ? M.slice(0, 40).map(function (p) { var k = pasoDe(p); return '<div class="pd"><div><b>' + esc(tit(p)) + '</b><small>' + det(p) + '</small></div>' + (k < 0 ? '<span>' + ES(p.cancelada ? 'Cancelado' : 'Pasó a otro pedido', 'i') + '</span>' : '<ol>' + PASO.map(function (x, i) { return '<li class="' + (i <= k ? 'y' : '') + '">' + x + '</li>'; }).join('') + '</ol>') + BT(p.respuesta ? 'Ver respuesta' : 'Ver', 'verSolicitud(' + q(p.folio) + ')', 'mi' + (p.respuesta && !p.cerrada ? ' p' : '')) + '</div>'; }).join('') : '<p class="mu" style="margin-top:10px">' + (L.length ? 'No tiene pedidos abiertos.' : 'Aquí verá lo que nos pida y nuestra respuesta.') + '</p>') + '</section>';
  }

  /* ── sedes ── */
  function barras(d, t) { return !t ? '<span class="mu">Por confirmar</span>' : (t <= 12 ? '<span class="vzs" aria-hidden="true">' + Array.from({ length: t }, function (_, i) { return '<i class="' + (i < d ? 'y' : '') + '"></i>'; }).join('') + '</span>' : '') + d + ' de ' + t; }
  function filas() {
    var norm = function (t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }, v = viene().filter(function (x) { return x.t === 'rec'; });
    var L = S.sedes.filter(function (s) { var p = P2.prog(s); return norm(s.nombre).indexOf(norm(E.bus)) >= 0 && (E.solo === 'todas' || (E.solo === 'pend' && p.remaining) || (E.solo === 'atencion' && P2.needs(s)) || (E.solo === 'sin' && !P2.team(s).length)); });
    return L.length ? L.map(function (s) {
      var p = P2.prog(s), t = P2.team(s), x = v.find(function (y) { return y.s === id(s); }), k = S.recibos.filter(function (r) { return r.sede === s.nombre && r.fecha.slice(0, 7) === S.hoy.slice(0, 7); }).reduce(function (a, r) { return a + (Number(r.kg) || 0); }, 0);
      return '<tr><td><b>' + esc(s.nombre) + '</b><small>' + (t.length ? esc(t.map(function (z) { return z.nombre; }).join(', ')) : 'Sin encargado con acceso') + '</small></td><td>' + esc(cap(s.frecuencia) || '—') + (s.estado === 'activo' ? '' : ' ' + ES('En pausa', 'wa')) + '</td><td>' + barras(p.done, p.total) + '</td><td>' + kg(s.kgMes != null ? s.kgMes : k) + ' kg<small>' + (uvF(s) ? 'Última, ' + corto(uvF(s)) : 'Sin visitas') + '</small></td><td>' + (x ? ES(x.f === S.hoy ? 'Hoy' + (x.h ? ', ' + nb(x.h) : '') : corto(x.f) + (x.c ? (x.h ? ', ' + nb(x.h) : '') : ''), x.c ? 'az' : 'i') + (x.c ? '' : '<small>Por confirmar</small>') : ES('Por coordinar', 'wa')) + '</td><td class="n">' + BT('Ver', 'corpOpen(' + q(id(s)) + ')', 'mi') + '</td></tr>';
    }).join('') : '<tr><td colspan="6" class="mu">Ninguna sede coincide.</td></tr>';
  }
  function sedes() {
    if (CORP.site) { var u = sede(CORP.site); if (u) return una(u); }
    return '<section class="cd" data-paso="sed"><div class="hd filt2"><label class="bus" for="z-bus">' + I('bus', 18) + '<input id="z-bus" placeholder="Buscar sede" value="' + esc(E.bus) + '" aria-label="Buscar sede" oninput="CZ.busca(this.value)"></label>' + SEG('solo', [['todas', 'Todas'], ['pend', 'Con visitas pendientes'], ['atencion', 'Necesitan atención'], ['sin', 'Sin encargado']], E.solo) + '</div><table class="tb ap sd"><thead><tr><th>Sede</th><th>Frecuencia</th><th>Visitas de ' + MESL[Number(S.hoy.slice(5, 7)) - 1] + '</th><th>Recolectado</th><th>Próxima visita</th><th></th></tr></thead><tbody id="z-sd">' + filas() + '</tbody></table></section>';
  }
  function una(s) {
    var p = P2.prog(s), t = (S.equipo || []).filter(function (x) { return x.sede === s.nombre; }), R = S.recibos.filter(function (r) { return r.sede === s.nombre; }), sc = E.sc; E.sc = id(s);
    var C = certs(), v = visita(1), at = atencion(); E.sc = sc;
    return BT('Todas las sedes', "corpOpen('')", 'mi', 'iz') + '<div style="height:16px"></div>' + v + '<div class="dos" style="margin-top:20px"><div class="lad"><section class="cd"><h2>' + may(MESL[Number(S.hoy.slice(5, 7)) - 1]) + ' en esta sede</h2><div class="cif"><div><b>' + p.done + '<small>' + (p.total ? ' de ' + p.total : '') + '</small></b><span>visitas</span></div><div><b>' + kg(s.kgMes || 0) + '<small> kg</small></b><span>recolectados</span></div><div><b>' + kg(s.kg90) + '<small> kg</small></b><span>en 90 días</span></div></div><p class="mu" style="margin-top:12px">' + esc(s.direccion || '') + '. ' + esc(cap(s.frecuencia) || 'Frecuencia por confirmar') + '.</p></section>' + at +
      '<section class="cd"><div class="hd"><h2>Quién entra al portal</h2>' + BT(t.length ? 'Pedir otro acceso' : 'Asignar', 'corpAccess(' + q(id(s)) + ')', 'mi') + '</div><ul class="at">' + (t.map(persona).join('') || '<li>' + ICO('gen', 'am') + '<span><b>Sin encargado</b><small>Nadie de esta sede puede entrar todavía</small></span></li>') + '</ul></section></div><div class="lad"><section class="cd"><div class="hd"><h2>Últimos recibos</h2>' + BT('Ver todos', 'CZ.recS(' + q(id(s)) + ')', 'mi') + '</div><ul class="at">' + (R.slice(0, 5).map(function (r) { return '<li>' + ICO('doc', 'me') + '<span><b>' + kg(r.kg) + ' kg</b><small>' + f(r.fecha) + ', recibo ' + esc(r.recibo || 's/n') + '</small></span>' + (r.recibo ? LI('Ver', r.url, 'mi') : '') + '</li>'; }).join('') || '<li><span class="mu">Todavía no hay visitas registradas.</span></li>') + '</ul></section><section class="cd"><h2>Certificados e informes</h2><ul class="at">' + (C.slice(0, 5).map(function (d) { return '<li>' + ICO(d.cie ? 'can' : 'doc', d.cie ? 'am' : d.ik || 'me') + '<span><b>' + d.n + '</b><small>' + (d.cie ? 'Se libera al pagar el periodo' : d.b) + '</small></span>' + (d.cie ? '' : LI('Ver', d.url, 'mi')) + '</li>'; }).join('') || '<li><span class="mu">Todavía no hay certificados de esta sede.</span></li>') + '</ul></section></div></div>';
  }

  /* ── accesos ── */
  function persona(p) {
    var yo = p.nombre === S.yo.nombre;
    return '<li><i class="cara">' + esc(ini(p.nombre)) + '</i><span><b>' + esc(p.nombre) + (yo ? ' (usted)' : '') + '</b><small>' + esc([p.cargo, p.sede ? cortoN(p.sede) : p.nivel === 'corp' ? 'Toda la cuenta' : ''].filter(Boolean).join(', ')) + (p.ultimoIngreso ? '. Entró el ' + f(p.ultimoIngreso.slice(0, 10)) : '. Todavía no entra') + '</small></span>' + ES(p.estado === 'activo' ? 'Con acceso' : 'Invitado', p.estado === 'activo' ? '' : 'i') + (yo ? '' : BT('Quitar', 'pedirBaja(' + q(p.accesoId) + ',' + q(p.nombre) + ')', 'mi')) + '</li>';
  }
  function equipo() {
    var Q = S.equipo || [], C = Q.filter(function (p) { return !p.sede; }), D = Q.filter(function (p) { return p.sede; }), pe = S.pedidosEquipo || [], sin = S.sedes.filter(function (s) { return !P2.team(s).length; });
    return (pe.length ? '<section class="cd" style="margin-bottom:20px"><h2>Esperando a ECOVSA</h2><ul class="at">' + pe.map(function (p) { return '<li>' + ICO('gen', 'am') + '<span><b>' + (p.tipo === 'baja' ? 'Quitar el acceso de ' : '') + esc(p.nombre) + '</b><small>' + esc([p.cargo, p.sede ? cortoN(p.sede) : ''].filter(Boolean).join(', ')) + (p.fecha ? '. Pedido el ' + f(p.fecha) : '') + '</small></span>' + ES('Por aprobar', 'i') + '</li>'; }).join('') + '</ul></section>' : '') +
      '<div class="dos"><section class="cd" data-paso="eq"><div class="hd"><h2>Toda la cuenta</h2>' + BT('Dar acceso', 'pedirPersona()', 'p mi', 'gen') + '</div><ul class="at">' + C.map(persona).join('') + '</ul></section><section class="cd"><h2>Por sede</h2><ul class="at">' + D.map(persona).join('') + sin.slice(0, 12).map(function (s) { return '<li>' + ICO('gen', 'am') + '<span><b>' + esc(nm(s)) + '</b><small>Sin encargado con acceso</small></span>' + BT('Asignar', 'corpAccess(' + q(id(s)) + ')', 'mi') + '</li>'; }).join('') + '</ul>' + (sin.length > 12 ? BT('Ver las ' + sin.length + ' sin encargado', "CZ.solo('sin',1)", 'an') : '') + '</section></div><p class="nota">Cada encargado ve solo su sede, sin facturas ni montos. Usted pide los accesos y las bajas, y ECOVSA los aprueba.</p>';
  }

  /* ── menús y encabezado ── */
  var GRUPO = { seguimiento: 'calendario', certificados: 'recibos' };
  function NAV() { return [['inicio', 'Inicio', 'casa']].concat(corp() ? [['sedes', 'Sedes', 'sed']] : [], [['calendario', 'Visitas', 'cam'], ['recibos', 'Documentos', 'doc']], suc() ? [] : [['facturas', 'Pagos', 'pag']], [['servicios', 'Servicios', 'bol'], ['solicitudes', 'Pedidos', 'ped']], corp() ? [['equipo', 'Accesos', 'gen']] : []); }
  function TAB() { var N = NAV(); return (corp() ? ['inicio', 'sedes', 'calendario', 'facturas'] : ['inicio', 'calendario', 'recibos', suc() ? 'solicitudes' : 'facturas']).map(function (k) { return N.find(function (n) { return n[0] === k; }); }); }
  function navB(n, ic) { var ok = abierto(n[0]), on = (GRUPO[V] || V) === n[0], k = n[0] === 'solicitudes' ? S.pedidos.filter(function (p) { return p.respuesta && !p.cerrada; }).length : 0; return '<button type="button" data-v="' + n[0] + '"' + (on ? ' aria-current="page"' : '') + (ok ? '' : ' disabled title="Disponible al regularizar su cuenta"') + '>' + (ic ? '<i>' + I(n[2], 22) + '</i>' : '') + n[1] + (k ? '<u class="nb" aria-label="' + k + ' con respuesta">' + k + '</u>' : '') + '</button>'; }
  function ini(n) { return String(n || '').split(' ').filter(Boolean).map(function (x) { return x[0]; }).join('').slice(0, 2).toUpperCase(); }
  function saludo() { var h = new Date().getHours(); return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'; }
  function cuenta() { return corp() || (w.P53 && P53.adm()) ? S.yo.razonSocial : (S.sedes[0] || {}).nombre; }
  function rol() { var n = w.P53 && P53.adm() ? P53.full().sedes.length : S.sedes.length; return corp() ? 'Administra ' + n + ' sedes' : suc() ? 'Acceso de sucursal' : w.P53 && P53.adm() ? 'Administra ' + n + ' sedes' : S.yo.cargo || ''; }
  function selSede() {
    var a = w.P53 && P53.adm(), L, v, fn, todas = true;
    if (a) { if (V === 'recibos') return ''; L = P53.full().sedes.map(function (s) { return [id(s), P53.nom(s)]; }); todas = P53.porSede.indexOf(V) < 0; v = S._s53 ? id(S.sedes[0]) : ''; fn = 'sede53'; }
    else if (corp() && ['inicio', 'calendario', 'certificados'].indexOf(V) >= 0) { L = S.sedes.map(function (s) { return [id(s), nm(s)]; }); v = E.sc; fn = 'CZ.sc'; }
    if (!L || L.length < 2 || pausa()) return ''; if (todas) L.unshift(['', 'Todas']);
    if (L.length <= 6 && L.reduce(function (t, x) { return t + x[1].length; }, 0) < 60) return '<div class="fs sds" role="group" aria-label="Sede">' + L.map(function (x) { return '<button type="button" onclick="' + fn + '(' + q(x[0]) + ')" aria-pressed="' + (x[0] === String(v)) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>';
    return '<label class="selS" for="z-sede">Sede<select id="z-sede" onchange="' + fn + '(this.value)">' + L.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (x[0] === String(v) ? ' selected' : '') + '>' + esc(x[0] ? x[1] : 'Todas las sedes') + '</option>'; }).join('') + '</select></label>';
  }
  function cabeza() {
    var u = V === 'sedes' && CORP.site && sede(CORP.site), C = { calendario: ['Visitas', 'Lo que viene y lo que ya pasó'], seguimiento: ['Visitas', 'El día de su visita, en vivo'], recibos: ['Documentos', 'Recibos y certificados'], certificados: ['Documentos', 'Recibos y certificados'], facturas: ['Pagos', 'Lo pagado y lo pendiente'], servicios: ['Servicios', 'Lo que ECOVSA hace por su local'], solicitudes: ['Pedidos', 'Pida lo que necesite y vea en qué va'], sedes: u ? [esc(nm(u)), esc(u.direccion || '')] : ['Sus sedes', 'Avance de ' + MESL[Number(S.hoy.slice(5, 7)) - 1] + ' y próxima visita'], equipo: ['Accesos', 'Las personas de su equipo'] }[V];
    var seg = (V === 'calendario' || V === 'seguimiento') && !corp() ? SEG('sub', [['calendario', 'Calendario'], ['seguimiento', 'En camino']], V, 'sds') : '';
    return '<div class="cab"><div>' + (C ? '' : '<p class="lema">Ecología · Vida · Salud</p>') + '<h1>' + (C ? C[0] : saludo() + ', ' + esc(String(S.yo.nombre || '').split(' ')[0])) + '</h1><p class="d">' + (C ? C[1] : esc(cuenta() || '') + (corp() ? ', ' + S.sedes.length + ' sedes' : '')) + '</p></div>' + (seg || selSede() ? '<div class="cs">' + seg + selSede() + '</div>' : '') + '</div>';
  }
  var ESC = '<div class="esc" aria-hidden="true"><i class="d1"></i><i class="d2"></i><i class="d3"></i><i class="ra"></i></div>';
  function pie() {
    var e = S.empresa || {}, t = S.legal && S.legal.activo;
    return '<footer><div class="w"><img src="ecovsa-letras-azul.png" alt="ECOVSA"><p>Ecología · Vida · Salud</p><p class="ct">Tel. 310-2268</p><p class="ct">WhatsApp 6264-1647</p><p class="ct">info@ecovsa.com</p><span class="ley2">' + (t ? '<a href="politica.html?d=terminos" target="_blank" rel="noopener">Términos de uso</a><a href="politica.html?d=privacidad" target="_blank" rel="noopener">Política de privacidad</a>' : '') + '<button type="button" onclick="CZ.ayuda()">Ayuda</button></span></div><div class="w lgl"><p>' + [esc(e.razonSocial || ''), e.ruc ? 'RUC ' + esc(e.ruc) + (e.dv ? ' DV ' + esc(e.dv) : '') : '', esc(e.direccion || ''), esc(e.resolucion || '')].filter(Boolean).map(function (x) { return x.replace(/\.$/, ''); }).join('. ') + '.</p></div></footer>';
  }
  var VIS = { inicio: inicio, sedes: sedes, calendario: calendario, seguimiento: camino, recibos: recibos, certificados: certificados, facturas: pagos, servicios: servicios, solicitudes: pedidos, equipo: equipo };
  function pastilla() { var p = document.querySelector('.z-pill'), b = document.querySelector('.z-nv [aria-current]'); if (p) { p.style.opacity = b ? 1 : 0; if (b) { p.style.width = b.offsetWidth + 'px'; p.style.transform = 'translateX(' + b.offsetLeft + 'px)'; } } }
  var RO = w.ResizeObserver ? new ResizeObserver(pastilla) : null;

  /* 3.205 · con «vivo» (la página que el cliente está viendo) lo nuevo se compara con lo que hay y solo cambia lo distinto */
  function arma(vivo) {
    var app = vivo || $('app'), viejo = $('main'); if (!S || !viejo || !VIS[V] || viejo.classList.contains('z-w')) return false;
    var k = V + '|' + (CORP.site || ''), nueva = E.v !== k, piAnt = E.pill, foco = document.activeElement && document.activeElement.id, sc = E.scT || 0;
    if (nueva) { sc = 0; if (E.v.split('|')[0] !== V) { E.ab = ''; } } E.v = k;
    var cont; try { cont = VIS[V](); } catch (e) { if (w.console) console.error(e); cont = null; }
    var bien = document.querySelector('.sd53-bien'), NV = '<div class="app" data-v="' + V + '">' + ESC + '<div class="ln"></div><header class="top w"><button type="button" class="logo" data-v="inicio" aria-label="Inicio">' + EMB('viva') + '<img src="ecovsa-letras-azul.png" alt="ECOVSA"></button><nav class="nv" aria-label="Menú"><i class="pill"></i>' + NAV().map(function (n) { return navB(n); }).join('') + '</nav><button type="button" class="yo" data-paso="yo" onclick="CZ.cuenta()" aria-label="Mi cuenta"><i class="cara">' + esc(ini(S.yo.nombre)) + '</i><span>' + esc(S.yo.nombre) + '<small>' + esc(rol()) + '</small></span></button></header><main id="main" class="w ' + (nueva ? 'nace' : 'qt') + '">' + cabeza() + (bien ? '<section class="cd avi" style="margin-bottom:20px">' + ICO('sed', 'me') + '<div><b>Ya puede administrar sus ' + P53.full().sedes.length + ' sedes</b><p>Con su misma contraseña. Elija arriba cuál quiere ver.</p></div><div class="bs">' + BT('Entendido', 'sede53Visto()', 'mi') + '</div></section>' : '') + '<div class="con">' + (cont || '') + '</div></main>' + pie() + '<nav class="tab" aria-label="Menú">' + TAB().map(function (n) { return navB(n, 1); }).join('') + '<button type="button" onclick="CZ.mas()" data-paso="mas"' + (TAB().some(function (n) { return n[0] === (GRUPO[V] || V); }) ? '' : ' aria-current="page"') + '><i>' + I('mas', 22) + '</i>Más</button></nav></div>';
    var caja = document.createElement('div'); caja.innerHTML = Z(NV);
    var hueco = caja.querySelector('[data-viejo]'), pz = hueco && viejo.querySelector(hueco.dataset.viejo); if (pz) hueco.appendChild(pz);
    if (cont === null) { var m = document.createElement('div'); m.className = 'main zv'; while (viejo.firstChild) m.appendChild(viejo.firstChild); caja.querySelector('.z-con').appendChild(m); }   // si algo falla, se ve la pantalla de siempre
    if (hueco) hueco.className = 'zv z-viejo';
    app.classList.add('zz');
    if (vivo) {
      var mv = app.querySelector('#main'), nm0 = caja.querySelector('#main');
      if (nueva) { E.nt = Date.now(); if (mv) mv.textContent = ''; } else if (Date.now() - (E.nt || 0) < 700) nm0.classList.replace('z-qt', 'z-nace');   // si llega un dato mientras la pantalla está entrando, termina de entrar
      hijos(app, caja);
    } else { E.nt = Date.now(); app.textContent = ''; while (caja.firstChild) app.appendChild(caja.firstChild); }
    if (hueco) { if (P2.SG.mapa) try { P2.SG.mapa.invalidateSize(); } catch (e) {} }
    var pl0 = app.querySelector('.z-pill'); if (pl0 && piAnt && !vivo) { pl0.style.transition = 'none'; pl0.style.width = piAnt[0]; pl0.style.transform = piAnt[1]; void pl0.offsetWidth; pl0.style.transition = ''; }
    pastilla(); if (pl0) E.pill = [pl0.style.width, pl0.style.transform];
    if (RO) { RO.disconnect(); [document.querySelector('.z-nv'), document.querySelector('.z-logo')].forEach(function (e) { if (e) RO.observe(e); }); }
    var ln = app.querySelector('.z-ln'); if (nueva && ln && !qt) { ln.classList.remove('z-on'); void ln.offsetWidth; ln.classList.add('z-on'); }
    var c = app.querySelector('[data-sc]'); if (c) { if (c.scrollTop !== sc) c.scrollTop = sc; c.onscroll = function () { E.scT = c.scrollTop; }; }
    if (!nueva && foco && $(foco) && document.activeElement !== $(foco)) { $(foco).focus({ preventScroll: true }); }
    return true;
  }
  /* 3.204 · Documentos se actualiza en su sitio: solo cambia lo que cambió. No se rehace la página, no parpadea y no se cierra el calendario del aparato. */
  function llave(n) { return n.nodeType === 1 ? n.nodeName + '|' + (n.id || n.getAttribute('for') || '') + (n.nodeName === 'INPUT' ? n.type : /^(SECTION|ARTICLE|DIV|UL|OL|FORM)$/.test(n.nodeName) ? n.classList[0] || '' : '') : String(n.nodeType); }
  function hijos(a, b) {
    var o = a.firstChild, L = [].slice.call(b.childNodes), K = L.map(llave);
    L.forEach(function (n, i) {
      while (o && llave(o) !== K[i] && K.indexOf(llave(o), i) < 0) { var q0 = o.nextSibling; a.removeChild(o); o = q0; }
      if (o && llave(o) === K[i]) { var sg = o.nextSibling; iguala(o, n); o = sg; } else a.insertBefore(n, o);
    });
    while (o) { var s0 = o.nextSibling; a.removeChild(o); o = s0; }
  }
  function iguala(a, b) {
    if (a.nodeType !== 1) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
    if (b.classList.contains('zv')) { a.parentNode.replaceChild(b, a); return; }   // trae partes con vida propia (el mapa): entra tal cual
    if (a.isEqualNode(b)) return;
    var usa = document.activeElement === a, va = a.getAttribute('value');
    [].slice.call(a.attributes).forEach(function (x) { if (!b.hasAttribute(x.name) && !(x.name === 'style' && a.style.getPropertyValue('--x'))) a.removeAttribute(x.name); });
    [].slice.call(b.attributes).forEach(function (x) { if (a.getAttribute(x.name) !== x.value && !(usa && x.name === 'value')) a.setAttribute(x.name, x.value); });
    if (a.nodeName === 'INPUT') { if (!usa && a.value !== b.value && (a.type === 'date' || va !== b.getAttribute('value')) && !/^(checkbox|radio|file)$/.test(a.type)) a.value = b.value; return; }
    hijos(a, b);
    if (a.nodeName === 'SELECT' && a.value !== b.value) a.value = b.value;
  }
  function enSitio() {
    var c = document.querySelector('#main.z-w .z-con'); if (!S || !c || (V !== 'recibos' && V !== 'certificados') || E.v !== V + '|' + (CORP.site || '') || E.dat !== S || c.querySelector('.zv')) return false;
    var h; try { if (V === 'recibos') { PR.prepararVista104(); if (!PR.consulta && !PR.vuelo) setTimeout(PR.inicial, 0); } h = VIS[V](); } catch (e) { if (w.console) console.error(e); return false; }
    var n = c.cloneNode(false); n.innerHTML = Z(h); $('main').classList.remove('z-nace'); iguala(c, n);
    var l = c.querySelector('[data-sc]'); if (l) { if (l.scrollTop !== (E.scT || 0)) l.scrollTop = E.scT || 0; l.onscroll = function () { E.scT = l.scrollTop; }; }
    return true;
  }
  addEventListener('resize', pastilla);

  /* ── ventanas propias ── */
  function ven(h) { modal(Z('<div class="zz vn">' + h + '</div>').replace('z-zz', 'zz')); }
  function fil(ic, t, on, x, k) { return '<li><button type="button" onclick="' + on + '"' + (x || '') + '>' + I(ic) + '<b>' + t + '</b>' + (k || I('de', 18)) + '</button></li>'; }
  function cuentaL() {
    var s = S.sedes.length === 1 ? S.sedes[0] : null, si = s && s.aceptaWhats === 'si', t = S.legal && S.legal.activo;
    return '<ul class="ls">' + (VISTA ? '' : fil('can', 'Mi acceso y contraseña', 'sp383Acceso()')) + (!VISTA && s && s.tieneWhats ? fil('msg', 'Avisos por WhatsApp', 'CZ.whats(' + !si + ',this)', ' role="switch" aria-checked="' + si + '"', '<span class="sw"></span>') : '') + fil('ay', 'Ayuda y guía', 'CZ.ayuda()') + fil('cel', 'Mostrar al inspector', 'CZ.inspector()') + (t ? '<li><a href="politica.html?d=terminos" target="_blank" rel="noopener">' + I('doc') + '<b>Términos de uso</b>' + I('de', 18) + '</a></li><li><a href="politica.html?d=privacidad" target="_blank" rel="noopener">' + I('doc') + '<b>Política de privacidad</b>' + I('de', 18) + '</a></li>' : '') + fil('sal', VISTA ? 'Salir de la vista' : 'Cerrar sesión', 'cerrarModal();salir()', '', '<span></span>') + '</ul>';
  }
  function quien() { return '<div class="hd" style="justify-content:flex-start;flex-wrap:nowrap"><i class="cara gd">' + esc(ini(S.yo.nombre)) + '</i><div><h2>' + esc(S.yo.nombre) + '</h2><p class="mu">' + esc(rol() || cuenta()) + '</p></div></div>'; }
  function cerrarBtn() { return '<div class="pi">' + BT('Cerrar', 'cerrarModal()') + '</div>'; }
  function inspector(i) {
    var L = S.sedes, s = sede(i) || SD()[0] || {}, c = servDe(s), ok = c && c.vence >= S.hoy, r = S.recibos.find(function (x) { return x.sede === s.nombre; }), t = (S.certificados || []).find(function (x) { return x.sede === s.nombre && !x.cerrado; });
    if (w.usoMarca) usoMarca('certificados');
    ven((L.length > 1 ? '<label for="z-in">Sede<select id="z-in" onchange="CZ.inspector(this.value)">' + L.map(function (x) { return '<option value="' + esc(id(x)) + '"' + (x === s ? ' selected' : '') + '>' + esc(x.nombre) + '</option>'; }).join('') + '</select></label>' : '') + '<div class="ins">' + EMB('arma') + '<h2>' + esc(s.nombre || '') + '</h2><p class="mu">Cliente de ECOVSA</p>' + (s.estado === 'activo' ? '<p class="vig">' + I('ok', 20) + 'Servicio ' + (ok ? 'vigente' : 'activo') + '</p>' : '<p class="mu">Servicio en pausa</p>') + (ok ? '<p class="mu">Hasta el ' + fl(c.vence) + '</p>' : '') + '</div><ul class="at">' + (c ? '<li>' + ICO('doc', 'me') + '<span><b>Certificado de servicio</b><small>N.° ' + esc(c.numero || c.folio) + '</small></span>' + LI('Abrir', c.url, 'mi') + '</li>' : '<li>' + ICO('doc') + '<span><b>Certificado de servicio</b><small>Por emitirse</small></span></li>') + (t ? '<li>' + ICO('doc', 'me') + '<span><b>Tratamiento y disposición</b><small>Hasta el ' + f(t.hasta) + ', ' + kg(t.kg) + ' kg</small></span>' + LI('Abrir', t.url, 'mi') + '</li>' : '') + (r && r.recibo ? '<li>' + ICO('doc', 'me') + '<span><b>Última recolección</b><small>' + f(r.fecha) + ', ' + kg(r.kg) + ' kg</small></span>' + LI('Abrir', r.url, 'mi') + '</li>' : '') + '</ul><div class="pi">' + BT('Cerrar', 'cerrarModal()') + (instalada() ? '' : BT('Agregar a mi celular', 'cerrarModal();hojaIns()', 'p', 'cel')) + '</div>');
  }
  function ayuda() {
    P2.uso('ayuda');
    ven('<h2>¿Cómo le ayudamos?</h2><ul class="ls">' + (VISTA ? '' : fil('bru', 'Repetir el recorrido', 'cerrarModal();P2.recorrido()')) + '<li><a href="guia.html" target="_blank" rel="noopener">' + I('baj') + '<b>Descargar la guía</b>' + I('de', 18) + '</a></li><li><a href="https://wa.me/50762641647" target="_blank" rel="noopener">' + I('msg') + '<b>Escribir por WhatsApp</b>' + I('de', 18) + '</a></li>' + (pausa() ? '' : fil('msg', 'Hacer una consulta aquí', 'saMenu()')) + (instalada() ? '' : fil('cel', 'Agregar ECOVSA a mi celular', 'cerrarModal();hojaIns()')) + '</ul><p class="mu">Tel. 310-2268, WhatsApp 6264-1647, info@ecovsa.com</p>' + cerrarBtn());
  }
  /* cotizar un servicio o un producto del catálogo */
  function cotiza(n) {
    ven('<h2>' + esc(n) + '</h2><p class="mu">Cuéntenos qué necesita y Mercadeo le prepara la cotización.</p>' + (S.sedes.length > 1 ? '<label for="z-cs">Sede<select id="z-cs"><option value="">Todas</option>' + S.sedes.map(function (s) { return '<option value="' + esc(id(s)) + '">' + esc(s.nombre) + '</option>'; }).join('') + '</select></label>' : '') + '<label for="z-cn">¿Qué necesita?<textarea id="z-cn" rows="4" maxlength="500" placeholder="Ej. Dos veces por semana, unas 6 bolsas por visita"></textarea></label><p class="msg" id="z-ce" role="alert"></p><div class="pi">' + BT('Cancelar', 'cerrarModal()') + BT('Pedir cotización', 'CZ.cotizaVa(' + q(n) + ',this)', 'p') + '</div>');
  }
  function cotizaVa(n, b) {
    var t = $('z-cn').value.trim(), er = $('z-ce'); if (t.length < 3) { er.textContent = 'Escriba qué necesita para poder cotizarle.'; $('z-cn').focus(); return; }
    ocupado(b, true); llamar('api_ptlPedirServicio', SES, { item: n, tipo: 'Cotización', clienteId: ($('z-cs') || {}).value || '', fecha: '', horario: '', nota: t }).then(function (r) { ocupado(b, false); if (!r || !r.ok) { er.textContent = (r && r.error) || 'No se pudo enviar.'; return; } ven('<div class="rcb">' + EMB('arma anillo') + '<h2>Recibimos su solicitud</h2><p class="mu">Folio ' + esc(r.folio) + '. Mercadeo le contacta y la respuesta queda en Pedidos.</p></div><div class="pi">' + BT('Cerrar', 'cerrarModal()') + BT('Ver mis pedidos', "cerrarModal();ir('solicitudes')", 'p') + '</div>'); cargar(); }, function () { ocupado(b, false); er.textContent = 'Sin conexión. No se envió, intente de nuevo.'; });
  }
  var sol0 = w.solicitar;
  w.solicitar = function (t, sv, sd) { if (t === 'Cotización' && !/fumig/i.test(sv || '')) return cotiza(sv || 'Otro servicio'); return sol0.apply(this, arguments); };

  function rep() { E.scT = 0; pintar(); }
  function consulta(d, h, ids) { if (PR.exportando) return; E.rec = 0; E.scT = 0; PR.desde = d; PR.hasta = h; if (ids) PR.seleccion = ids; PR.buscar({ consulta3102: 'recibos', sedes: PR.seleccion.slice(), desde: d, hasta: h, todo: PR.modo === 'todo' }); }
  function finMes(m) { var u = m + '-' + String(new Date(Number(m.slice(0, 4)), Number(m.slice(5)), 0).getDate()).padStart(2, '0'); return m === S.hoy.slice(0, 7) ? S.hoy : u; }
  function hoja() { var h = document.querySelector('[data-hoja]'); if (h) { var p = h.querySelector('.z-pp'); if (p) { p.classList.remove('z-cae'); void p.offsetWidth; p.classList.add('z-cae'); } if (innerWidth < 761) h.scrollIntoView({ block: 'start', behavior: qt ? 'auto' : 'smooth' }); } }
  function elige(k, v) { E[k] = v; pintar(); hoja(); }
  w.CZ = {
    emblema: function () { return Z(EMB('arma anillo')); }, E: E,
    fil: function (v) { E.fil = v; pintar(); }, mes: function (v) { E.mes = v; pintar(); }, vf: function (v) { E.vf = v; pintar(); }, ped: function (v) { E.ped = v; pintar(); },
    sub: function (v) { ir(v); }, sc: function (v) { E.sc = v; P2.K2S.dia = ''; E.cer = ''; pintar(); },
    abre: function (b) { var it = b.closest('.z-it'), ya = it.classList.contains('z-ab'); document.querySelectorAll('.z-it.z-ab').forEach(function (e) { e.classList.remove('z-ab'); e.firstElementChild.setAttribute('aria-expanded', 'false'); }); if (!ya) it.classList.add('z-ab'); b.setAttribute('aria-expanded', String(!ya)); E.ab = ya ? '' : b.dataset.id; },
    dia: function (d) { var K = P2.K2S; K.dia = d; if (K.vista === 'mes' && d.slice(0, 7) !== K.mes) K.mes = d.slice(0, 7); pintar(); },
    cal: function (v) { var K = P2.K2S; K.vista = v; if (v === 'mes') K.mes = (K.dia || S.hoy).slice(0, 7); else K.wk = P2.lun(K.dia || S.hoy); pintar(); },
    mueve: function (n) { var K = P2.K2S; if (K.vista === 'mes') { var d = dt(K.mes + '-01'); d.setMonth(d.getMonth() + n); K.mes = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); } else K.wk = P2.mas(K.wk, 7 * n); K.dia = ''; pintar(); },
    recibo: function (i) { elige('rec', i); }, certI: function (i) { E.cer = listaC()[i].id; if (!enSitio()) pintar(); hoja(); }, facI: function (i) { elige('fac', facL()[i].factura); },
    cert: function (i) { E.cer = i; ir('certificados'); }, fact: function (n) { E.fac = n; E.vf = 'hojas'; ir('facturas'); if (innerWidth < 761) hoja(); },
    recS: function (i) { PR.prepararVista104(); PR.seleccion = [i]; E.rec = 0; PR.consulta = null; PR.datos = null; PR.filas = []; ir('recibos'); },
    per: function (v) { if (PR.exportando) return; var hm = S.hoy.slice(0, 7), m = v === 'ant' ? P2.mas(hm + '-01', -1).slice(0, 7) : hm; E.rd = E.ra = ''; PR.modo = v === 'rango' || v === 'todo' ? v : 'mes'; if (v === 'rango') return pintar(); if (v === 'todo') return consulta(P2.mas(S.hoy, -3650), S.hoy); PR.mes = m; consulta(m + '-01', finMes(m)); },   /* 3.204 · «Todos»: los últimos diez años, lo más que consulta el servidor por vez */
    otra: function () { consulta(PR.desde, PR.hasta); },
    rf: function (k, v) { E[k] = v; },   /* 3.196 · las fechas se guardan mientras se eligen; se consulta con el botón, para no redibujar con el calendario abierto */
    rango: function () { var a = $('z-d').value, b = $('z-a').value; if (!a || !b || a < '2015-01-01') { toast('Complete las dos fechas.'); return; } if (a > b) { toast('La fecha «Desde» va antes que «Hasta».'); return; } if (b > S.hoy) { toast('«Hasta» no puede pasar de hoy.'); return; } PR.modo = 'rango'; consulta(a, b); },
    rs: function (i) { var T = S.sedes.map(id), A = (PR.seleccion || []).map(String), L = !i ? T : A.length === T.length ? [i] : A.indexOf(i) >= 0 ? A.filter(function (x) { return x !== i; }) : A.concat(i); consulta(PR.desde, PR.hasta, L.length ? L : T); },
    filS: function (v) { var n = function (t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }; document.querySelectorAll('.z-chs button').forEach(function (b, i) { b.hidden = !!i && n(b.textContent).indexOf(n(v)) < 0; }); },
    panel: function () { E.panel = true; pintar(); },
    pague: function (n) { comprobante(); var x = $('cp-x'); if (!x) return; x.querySelectorAll('input').forEach(function (c) { c.checked = c.value === n; }); x.onchange(); },
    duda: function (n) { S.facturas.sort(function (a, b) { return (b.factura === n) - (a.factura === n); }); saAbrir('pagos', 'duda'); saFac(n, true); },
    solo: function (v, va) { E.solo = v; if (va) { CORP.site = ''; ir(corp() ? 'sedes' : V); } else pintar(); }, busca: function (v) { E.bus = v; $('z-sd').innerHTML = Z(filas()); },
    inspector: inspector, ayuda: ayuda, cotiza: cotiza, cotizaVa: cotizaVa,
    cuenta: function () { ven(quien() + cuentaL() + cerrarBtn()); },
    mas: function () { var T = TAB().map(function (n) { return n[0]; }); ven('<ul class="ls">' + NAV().filter(function (n) { return T.indexOf(n[0]) < 0; }).map(function (n) { return fil(n[2], n[1], "cerrarModal();ir('" + n[0] + "')", abierto(n[0]) ? '' : ' disabled'); }).join('') + '</ul>' + quien() + cuentaL() + cerrarBtn()); },
    whats: function (si, b) { b.setAttribute('aria-checked', String(si)); b.setAttribute('onclick', 'CZ.whats(' + !si + ',this)'); w48(si); }
  };

  /* el paseo del primer ingreso, con el menú nuevo */
  w.pxPasosCielo = function () {
    var m = function (v) { return '.z-nv [data-v="' + v + '"],.z-tab [data-v="' + v + '"]'; }, mas = ',[data-paso="mas"]', c = corp();
    return [{ s: '[data-paso="viz"]', ir: 'inicio', i: 'camion', t: 'Su próxima visita', x: 'El día que pasamos por su local y en qué va. Desde aquí también puede pedir otra fecha.' },
      { s: '[data-paso="nec"]', ir: 'inicio', i: 'lista', t: '¿Qué necesita?', x: 'Avise que su depósito está lleno, pida bolsas, una visita o háganos una consulta.' },
      { s: '[data-paso="dia"] .z-hd', ir: 'inicio', i: 'calendario', t: esNuevo() ? 'Así empieza su servicio' : 'Día por día', x: esNuevo() ? 'Los pasos hasta su primer recibo.' : 'Lo que viene y lo que ya pasó. Toque un día para ver el detalle.' }]
      .concat(c ? [{ s: m('sedes'), ir: 'sedes', i: 'sedes', t: 'Sus sedes', x: 'El avance de cada sede, su próxima visita y quién tiene acceso.' }] : [], [{ s: m('calendario'), ir: 'calendario', i: 'calendario', t: 'Visitas', x: c ? 'El calendario de todas sus sedes, por mes o por semana.' : 'Su calendario y, el día de la visita, <b>en qué va el camión</b>.' },
        { s: m('recibos') + mas, ir: 'recibos', i: 'recibo', t: 'Documentos', x: 'Los <b>recibos firmados</b> y los <b>certificados</b>, para ver, descargar o mostrar al inspector.' }], suc() ? [] : [{ s: m('facturas'), ir: 'facturas', i: 'tarjeta', t: 'Pagos', x: 'Sus facturas, su saldo y cómo pagar.' }],
        [{ s: m('servicios') + mas, ir: 'servicios', i: 'bolsa', t: 'Servicios', x: 'Lo que tiene con ECOVSA, y bolsas, envases y fumigación.' }, { s: m('solicitudes') + mas, ir: 'solicitudes', i: 'lista', t: 'Pedidos', x: 'Todo lo que nos pide, en qué va y <b>nuestra respuesta</b>.' }], c ? [{ s: m('equipo') + mas, ir: 'equipo', i: 'equipo', t: 'Accesos', x: 'Quién de su empresa entra al portal.' }] : [],
        [{ s: '[data-paso="yo"]', ir: 'inicio', i: 'ayuda', t: 'Su cuenta y la ayuda', x: 'Cambie su contraseña, repita este recorrido o descargue la guía. WhatsApp: <b>6264-1647</b>.' }]);
  };

  /* ── la entrada: el cielo detrás y el emblema más grande; los pasos y los campos son los de siempre ── */
  function cielo() {
    var e = document.querySelector('#app .ent2'); if (!e || S && !document.querySelector('#app .e2-caja')) return;
    $('app').classList.add('zz');
    if (!e.querySelector('.z-esc')) { var d = document.createElement('div'); d.innerHTML = Z(ESC); e.insertBefore(d.firstChild, e.firstChild); e.classList.add('z-fuera'); }
    if (LEGAL_PUB === null) { LEGAL_PUB = false; llamar('api_ptlPoliticas').then(function (r) { LEGAL_PUB = !!(r && r.activo); if (LEGAL_PUB) cielo(); }, function () { LEGAL_PUB = null; }); }
    if (LEGAL_PUB) { var c = e.querySelector('.e2-caja.form'); if (c && !c.querySelector('.leg0')) c.insertAdjacentHTML('beforeend', '<div class="leg0"><a href="politica.html?d=terminos" target="_blank" rel="noopener">Términos de uso</a><a href="politica.html?d=privacidad" target="_blank" rel="noopener">Política de privacidad</a></div>'); }
  }
  var esc0 = w.escena; w.escena = escena = function () { var r = esc0.apply(this, arguments); cielo(); return r; };

  /* ── agregar ECOVSA al celular: la misma hoja de siempre (cuándo sale, instalar y «Ahora no» no cambian), con el diseño del portal ── */
  w.hojaIns = hojaIns = function () {
    HOJA_YA = true; if ($('hojaI')) return;
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent), d = document.createElement('div'); d.className = 'hoja-f'; d.id = 'hojaI'; d.onclick = function (e) { if (e.target === d) ahoraNo(); };
    var li = function (i, t, x) { return '<li>' + ICO(i) + '<span><b>' + t + '</b>' + x + '</span></li>'; }, paso = function (n, t) { return '<li><i>' + n + '</i><span>' + t + '</span></li>'; };
    d.innerHTML = Z('<div class="=hoja =zz ins2" role="dialog" aria-modal="true" aria-labelledby="hj-t"><div class="icel" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><span class="iap">' + EMB('viva') + '<b>ECOVSA</b></span><i></i><i></i></div>' +
      '<h2 id="hj-t">Su portal, a un toque</h2><p class="mu">Agregue ECOVSA a la pantalla de su celular y ábralo como una aplicación más.</p>' +
      '<ul class="ibe" id="hj-l">' + li('cam', 'Su visita, el mismo día', 'Vea si el camión ya va en camino a su local.') + li('doc', 'Recibos y certificados a mano', 'Para mostrarlos cuando llegue el inspector.') + (suc() ? li('ped', 'Pida lo que necesite', 'Bolsas, envases o una visita, sin llamar.') : li('pag', 'Sus pagos claros', 'Vea su saldo y envíe su comprobante.')) + '</ul>' +
      '<ol class="ipa" id="hj-p" hidden>' + (ios ? paso(1, 'Toque <b>Compartir</b>, el cuadro con la flecha hacia arriba.') + paso(2, 'Baje y elija <b>Agregar a inicio</b>.') + paso(3, 'Toque <b>Agregar</b>. ECOVSA queda junto a sus aplicaciones.') : paso(1, 'Toque el menú del navegador, los <b>tres puntos</b>.') + paso(2, 'Elija <b>Agregar a la pantalla principal</b> o <b>Instalar aplicación</b>.') + paso(3, 'Confirme. ECOVSA queda junto a sus aplicaciones.')) + '</ol>' +
      '<button type="button" class="b p" id="hj-b">' + I('cel', 18) + 'Agregar a mi celular</button><button type="button" class="b" id="hj-n">Ahora no</button><p class="mu pe">Es gratis y entra con su mismo RUC y contraseña.</p></div>');
    document.body.appendChild(d); $('hj-n').onclick = ahoraNo;
    $('hj-b').onclick = function () {
      if (EV_INST) { var ev = EV_INST; EV_INST = null; ev.prompt(); (ev.userChoice || Promise.resolve({})).then(function (c) { cerrarHoja(); if (c && c.outcome === 'accepted') toast('Listo: ECOVSA quedó junto a sus aplicaciones'); }); return; }
      $('hj-t').textContent = 'Son tres pasos'; $('hj-l').hidden = true; $('hj-p').hidden = false; $('hj-n').hidden = true; this.textContent = 'Entendido'; this.onclick = cerrarHoja; };
  };

  /* ── ventanas: entran como una ficha; al repintarse la misma no vuelven a entrar ── */
  var mo0 = w.modal; w.modal = modal = function (h) { var a = $('fondo'), t = a ? a.querySelector('.modal').scrollTop : 0, ya = !!a; mo0.apply(this, arguments); var b = $('fondo'); if (b && ya) { b.classList.add('ya'); b.querySelector('.modal').scrollTop = t; } };

  var pi0 = w.pintar;
  w.pintar = pintar = function () {
    if (V === 'recibos' && enSitio()) return;
    var vivo = $('app'), t = null, bien = false, r; if (!S || !vivo || !vivo.querySelector('#main.z-w')) vivo = null;
    /* 3.205 · las capas de siempre dibujan aparte, sin tocar lo que el cliente está viendo; al final solo se pasa lo que cambió */
    if (vivo) { t = document.createElement('div'); t.id = 'app'; t.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:0;overflow:hidden;visibility:hidden'; vivo.parentNode.insertBefore(t, vivo); }
    try { r = pi0.apply(this, arguments); if (S) { document.documentElement.classList.add('cielo'); bien = arma(vivo); E.dat = S; } }
    finally { if (vivo) { if (!bien && t.firstChild) { vivo.textContent = ''; while (t.firstChild) vivo.appendChild(t.firstChild); } t.remove(); } }
    return r;
  };
  document.addEventListener('pointermove', function (e) { if (qt || e.pointerType !== 'mouse' || !e.target.closest) return; var c = e.target.closest('.z-cd,.z-viz,.z-aur'); if (!c) return; var r = c.getBoundingClientRect(); c.style.setProperty('--x', e.clientX - r.left + 'px'); c.style.setProperty('--y', e.clientY - r.top + 'px'); }, { passive: true });
  document.documentElement.classList.add('cielo');
  cielo(); if (S && $('main')) pintar();
})();
