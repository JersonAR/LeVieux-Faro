/* Eco Cabañas Le Vieux · "Sigue la flecha" */
(function () {
  "use strict";
  var C = window.LEVIEUX_CONFIG;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function wa(num, txt) { return "https://wa.me/" + num + "?text=" + encodeURIComponent(txt); }
  function abrirWA(txt) {
    if (C.demo) { console.info("[demo] WhatsApp:\n" + txt); return false; }
    window.open(wa(C.whatsapp, txt), "_blank", "noopener");
    return true;
  }

  /* ================= Fecha de hoy en México ================= */
  function hoyMX() {
    var p = new Intl.DateTimeFormat("en-CA", { timeZone: C.zonaHoraria, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    return p; // AAAA-MM-DD
  }
  function aUTC(iso) { var a = iso.split("-"); return Date.UTC(+a[0], +a[1] - 1, +a[2]); }
  function isoDe(ms) { return new Date(ms).toISOString().slice(0, 10); }
  var fmtFecha = new Intl.DateTimeFormat("es-MX", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric" });
  var fmtHora = new Intl.DateTimeFormat("es-MX", { timeZone: C.zonaHoraria, hour: "numeric", minute: "2-digit", hour12: true });
  function hora(d) { return fmtHora.format(d).replace(/\s?a\.?\s?m\.?/i, " a. m.").replace(/\s?p\.?\s?m\.?/i, " p. m."); }

  /* ================= EL POSTE: navegación ================= */
  var poste = $("[data-poste]"), toggle = $("[data-poste-toggle]");
  var velo = document.createElement("div"); velo.className = "poste-velo"; document.body.appendChild(velo);
  function abrirPoste(si) {
    poste.classList.toggle("abierto", si); velo.classList.toggle("ve", si);
    toggle.setAttribute("aria-expanded", si ? "true" : "false");
    if (si) { var f = $(".flecha", poste); if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 120); }
  }
  toggle.addEventListener("click", function () { abrirPoste(!poste.classList.contains("abierto")); });
  velo.addEventListener("click", function () { abrirPoste(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && poste.classList.contains("abierto")) { abrirPoste(false); toggle.focus(); } });
  $$(".poste-flechas .flecha").forEach(function (a) { a.addEventListener("click", function () { abrirPoste(false); }); });

  var flechas = {}; $$(".poste-flechas .flecha").forEach(function (a) { flechas[a.getAttribute("href").slice(1)] = a; });
  var dock = $("[data-dock]");
  if ("IntersectionObserver" in window) {
    var visibles = {};
    var ioNav = new IntersectionObserver(function (es) {
      es.forEach(function (e) { visibles[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0; });
      var mejor = null, max = 0;
      Object.keys(visibles).forEach(function (id) { if (visibles[id] > max) { max = visibles[id]; mejor = id; } });
      Object.keys(flechas).forEach(function (id) { flechas[id].classList.toggle("activa", id === mejor); });
      Object.keys(flechas).forEach(function (id) { if (id === mejor) flechas[id].setAttribute("aria-current", "true"); else flechas[id].removeAttribute("aria-current"); });
      if (dock) dock.classList.toggle("ve", !!mejor && mejor !== "inicio" && mejor !== "reservar");
    }, { threshold: [0, .15, .3, .5, .7] });
    $$("[data-seccion]").forEach(function (s) { ioNav.observe(s); });

    var ioVe = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("ve"); ioVe.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -15% 0px" });
    $$(".sec").forEach(function (s) { ioVe.observe(s); });
  } else {
    $$(".sec").forEach(function (s) { s.classList.add("ve"); });
  }

  /* ================= Foto real de las cabañas cuando exista ================= */
  if (C.fotos && C.fotos.cabanas) {
    var cf = $("[data-cabanas-foto]");
    cf.innerHTML = '<img src="' + C.fotos.cabanas + '" alt="Cabaña de Eco Cabañas Le Vieux" loading="lazy">';
    cf.hidden = false;
  }

  /* ================= Cabañas ================= */
  var cajaCab = $("[data-cabanas]");
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  if (C.cabanas && C.cabanas.length) {
    cajaCab.innerHTML = C.cabanas.map(function (c) {
      return '<article class="cabana"><h3>' + esc(c.nombre) + "</h3>" + (c.capacidad ? "<p>" + esc(c.capacidad) + "</p>" : "") +
        (c.detalles && c.detalles.length ? "<ul>" + c.detalles.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" : "") +
        '<p class="cabana-precio">' + (c.precio ? esc(c.precio) : "Tarifa por WhatsApp") + "</p></article>";
    }).join("");
  } else {
    cajaCab.innerHTML = '<div class="cabana cabana-vacia"><p>¿Cuántas cabañas hay libres, para cuántos y a qué precio? Depende de tus fechas: escríbenos y te decimos.</p>' +
      '<a class="btn btn-flecha btn-amarillo" href="#reservar" data-reservar-tipo="cabana"><span>Preguntar por fechas</span></a></div>';
  }

  /* ================= Atardecer de hoy (cálculo astronómico) ================= */
  function solUTC(iso, lat, lng, pone) {
    var a = iso.split("-"), y = +a[0], m = +a[1], d = +a[2];
    var N = Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 864e5);
    var rad = Math.PI / 180, lngH = lng / 15;
    var t = N + ((pone ? 18 : 6) - lngH) / 24;
    var M = 0.9856 * t - 3.289;
    var L = (M + 1.916 * Math.sin(M * rad) + 0.020 * Math.sin(2 * M * rad) + 282.634 + 360) % 360;
    var RA = (Math.atan(0.91764 * Math.tan(L * rad)) / rad + 360) % 360;
    RA = (RA + Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90) / 15;
    var sinD = 0.39782 * Math.sin(L * rad), cosD = Math.cos(Math.asin(sinD));
    var cosH = (Math.cos(90.833 * rad) - sinD * Math.sin(lat * rad)) / (cosD * Math.cos(lat * rad));
    var H = Math.acos(cosH) / rad; if (!pone) H = 360 - H; H /= 15;
    var T = H + RA - 0.06571 * t - 6.622;
    var UT = ((T - lngH) % 24 + 24) % 24;
    var ms = Date.UTC(y, m - 1, d) + UT * 36e5;
    // el ocaso en UTC cae al día siguiente (México es UTC-6)
    if (pone && UT < 12) ms += 864e5;
    return new Date(ms);
  }
  var elOcaso = $("[data-ocaso]"), elFalta = $("[data-falta]"), solArco = $("[data-arco-sol]");
  function atardecer() {
    var hoy = hoyMX(), ahora = new Date();
    var sale = solUTC(hoy, C.lat, C.lng, false), pone = solUTC(hoy, C.lat, C.lng, true);
    elOcaso.textContent = hora(pone);
    var falta = pone - ahora;
    if (falta > 0) {
      var h = Math.floor(falta / 36e5), mi = Math.round((falta % 36e5) / 6e4);
      if (mi === 60) { h++; mi = 0; }
      elFalta.textContent = "Faltan " + (h ? h + " h " : "") + mi + " min. Llega con tiempo.";
    } else {
      var man = isoDe(aUTC(hoy) + 864e5);
      elFalta.textContent = "Ya se metió. Mañana se mete a las " + hora(solUTC(man, C.lat, C.lng, true)) + ".";
    }
    var p = Math.max(0, Math.min(1, (ahora - sale) / (pone - sale)));
    var ang = Math.PI * (1 - p);
    solArco.style.left = (50 + 50 * Math.cos(ang)) + "%";
    solArco.style.top = (100 - 100 * Math.sin(ang)) + "%";
  }
  atardecer(); setInterval(atardecer, 60000);

  /* ================= Reserva ================= */
  var form = $("[data-form]");
  var inLlegada = $("[data-llegada]"), inSalida = $("[data-salida]");
  var cuenta = { adultos: 2, ninos: 0 }, lim = { adultos: [1, 30], ninos: [0, 20] };
  var ayudas = {
    cabana: "Te contestamos con las cabañas libres y su precio.",
    dia: "Para los jacuzzis naturales y el bar durante el día.",
    mesa: "Para apartar mesa en El Bar del Viejo, por ejemplo para el atardecer."
  };
  var nombresTipo = { cabana: "Cabaña", dia: "Pasadía (jacuzzis y bar)", mesa: "Mesa en El Bar del Viejo" };
  function tipo() { return form.tipo.value; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function fechaTxt(iso) { return cap(fmtFecha.format(new Date(aUTC(iso)))); }
  function noches() {
    if (!inLlegada.value || !inSalida.value) return 0;
    return Math.round((aUTC(inSalida.value) - aUTC(inLlegada.value)) / 864e5);
  }
  function ajustarTipo() {
    var t = tipo(), esCab = t === "cabana";
    $("[data-campo-salida]").hidden = !esCab;
    $("[data-campo-hora]").hidden = esCab;
    inSalida.required = esCab;
    $("[data-etq-llegada]").textContent = esCab ? "Llegada" : "Día de tu visita";
    $("[data-ayuda-tipo]").textContent = ayudas[t];
  }
  function ajustarFechas() {
    var hoy = hoyMX();
    inLlegada.min = hoy;
    if (inLlegada.value) {
      var minS = isoDe(aUTC(inLlegada.value) + 864e5);
      inSalida.min = minS;
      if (inSalida.value && inSalida.value < minS) inSalida.value = minS;
    } else inSalida.min = isoDe(aUTC(hoy) + 864e5);
    var n = noches();
    $("[data-noches]").textContent = tipo() === "cabana" && n > 0 ? n + (n === 1 ? " noche" : " noches") : "";
  }
  function mensaje() {
    var t = tipo(), L = [];
    L.push("Hola, Le Vieux 👋 Quiero apartar:");
    L.push("• " + nombresTipo[t]);
    if (t === "cabana") {
      L.push("• Llegada: " + (inLlegada.value ? fechaTxt(inLlegada.value) : "(por elegir)"));
      L.push("• Salida: " + (inSalida.value ? fechaTxt(inSalida.value) : "(por elegir)") + (noches() > 0 ? " (" + noches() + (noches() === 1 ? " noche)" : " noches)") : ""));
    } else {
      L.push("• Día: " + (inLlegada.value ? fechaTxt(inLlegada.value) : "(por elegir)"));
      if (form.hora.value) L.push("• Hora aproximada: " + form.hora.value);
    }
    var p = cuenta.adultos + (cuenta.adultos === 1 ? " adulto" : " adultos");
    if (cuenta.ninos) p += ", " + cuenta.ninos + (cuenta.ninos === 1 ? " niño" : " niños");
    L.push("• Personas: " + p);
    L.push("• Nombre: " + (form.nombre.value.trim() || "(tu nombre)"));
    var com = form.comentario.value.trim();
    if (com) L.push("• Comentario: " + com);
    L.push("");
    L.push(t === "cabana" ? "¿Tienen lugar y cuánto sale?" : "¿Tienen lugar ese día?");
    return L.join("\n");
  }
  function vista() { $("[data-vista]").textContent = mensaje(); }
  function contador(k, d) {
    var v = Math.max(lim[k][0], Math.min(lim[k][1], cuenta[k] + d));
    if (v === cuenta[k]) return;
    cuenta[k] = v;
    var o = $('[data-valor="' + k + '"]'); o.textContent = v;
    o.classList.remove("salta"); void o.offsetWidth; o.classList.add("salta");
    pintarBotones(); vista();
  }
  function pintarBotones() {
    Object.keys(cuenta).forEach(function (k) {
      $('[data-menos="' + k + '"]').disabled = cuenta[k] <= lim[k][0];
      $('[data-mas="' + k + '"]').disabled = cuenta[k] >= lim[k][1];
    });
  }
  $$("[data-menos]").forEach(function (b) { b.addEventListener("click", function () { contador(b.dataset.menos, -1); }); });
  $$("[data-mas]").forEach(function (b) { b.addEventListener("click", function () { contador(b.dataset.mas, 1); }); });
  form.addEventListener("change", function (e) {
    if (e.target.name === "tipo") ajustarTipo();
    ajustarFechas(); vista();
  });
  form.addEventListener("input", function (e) { e.target.classList.remove("invalido"); vista(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var err = [], malos = [], hoy = hoyMX();
    if (!inLlegada.value) { err.push(tipo() === "cabana" ? "Elige tu fecha de llegada." : "Elige el día de tu visita."); malos.push(inLlegada); }
    else if (inLlegada.value < hoy) { err.push("La fecha ya pasó."); malos.push(inLlegada); }
    if (tipo() === "cabana") {
      if (!inSalida.value) { err.push("Elige tu fecha de salida."); malos.push(inSalida); }
      else if (noches() < 1) { err.push("La salida debe ser después de la llegada."); malos.push(inSalida); }
    }
    if (form.nombre.value.trim().length < 2) { err.push("Escribe tu nombre."); malos.push(form.nombre); }
    var cajaErr = $("[data-error]"), ok = $("[data-ok]");
    $$(".invalido", form).forEach(function (x) { x.classList.remove("invalido"); });
    if (err.length) {
      malos.forEach(function (x) { x.classList.add("invalido"); });
      cajaErr.textContent = err.join(" "); cajaErr.hidden = false; ok.hidden = true;
      malos[0].focus(); return;
    }
    cajaErr.hidden = true;
    var abierto = abrirWA(mensaje());
    ok.textContent = abierto ? "Listo: se abrió WhatsApp con tu mensaje. Mándalo y espera nuestra respuesta." : "Modo prueba: mensaje armado, no se abrió WhatsApp.";
    ok.hidden = false;
  });
  ajustarTipo(); ajustarFechas(); pintarBotones(); vista();

  /* Botones "Consultar disponibilidad" que preseleccionan el tipo */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-reservar-tipo]");
    if (!a) return;
    var r = form.querySelector('input[name="tipo"][value="' + a.dataset.reservarTipo + '"]');
    if (r) { r.checked = true; ajustarTipo(); ajustarFechas(); vista(); }
  });

  /* ================= Preguntas rápidas por WhatsApp ================= */
  var preguntas = {
    albercas: "Hola, Le Vieux 👋 ¿Cómo están los jacuzzis naturales? Quiero ir el día ____. ¿Qué incluye la entrada si voy solo de pasadía?",
    carta: "Hola, Le Vieux 👋 ¿Me pueden mandar la carta del bar y del restaurante con precios?",
    llegar: "Hola, Le Vieux 👋 ¿Me pueden mandar la ubicación exacta de la nueva entrada?"
  };
  $$("[data-preguntar]").forEach(function (a) {
    a.href = wa(C.whatsapp, preguntas[a.dataset.preguntar]); a.target = "_blank"; a.rel = "noopener";
  });

  /* ================= Cómo llegar ================= */
  var copiar = $("[data-copiar]");
  copiar.addEventListener("click", function () {
    var t = $("[data-plus]").textContent;
    var listo = function () { copiar.textContent = "¡Copiado!"; setTimeout(function () { copiar.textContent = "Copiar"; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(listo, function () { copiar.textContent = "No se pudo"; });
    else copiar.textContent = "No se pudo";
  });
  var cajaMapa = $("[data-mapa-caja]");
  $("[data-cargar-mapa]").addEventListener("click", function () {
    cajaMapa.innerHTML = '<iframe src="' + C.mapaEmbed + '" title="Mapa: Eco Cabañas Le Vieux en Faro de Bucerías" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
  });

  /* ================= Vendedor (Jerson) ================= */
  var V = C.vendedor;
  if (V && V.mostrar) {
    var url = V.webUrl || location.href.split("#")[0];
    var msgV = "Hola " + V.nombre + ", vi la web de Le Vieux (" + url + ") y me interesa tenerla para mi negocio.";
    $$("[data-dueno], [data-dueno-flotante]").forEach(function (a) { a.href = wa(V.whatsapp, msgV); });
    var flot = $("[data-dueno-flotante]");
    flot.hidden = false; $("[data-credito]").hidden = false;
    window.addEventListener("scroll", function () {
      flot.classList.toggle("ve", window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 600);
    }, { passive: true });
  }
})();
