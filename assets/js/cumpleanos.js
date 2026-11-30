/* ============================================================
   cumpleanos.js — carga cumpleaños desde Excel/CSV y publica
   una felicitación (elegida al azar) en la web y por WhatsApp,
   usando únicamente el nombre de la persona.
   ============================================================ */
(function () {
  "use strict";
  const { CFG, esc, icono, iconoWA, waLink, $ } = window.ATL;
  const cfg = CFG.cumpleanos;
  if (!cfg) return;

  const LS = "atl_cumpleanos";
  const LS_FELIZ = "atl_feliz";
  const LS_GIF = "atl_gif";
  const felicitaciones = cfg.felicitaciones || [];
  const gifs = cfg.gifs || [];
  let datos = [];
  let felices = {}; // mapa nombre|fecha -> índice de felicitación
  let gifsElegidos = {}; // mapa nombre|fecha -> índice de GIF

  const tabla = $("#tabla-cumple"), listado = $("#lista-cumple"), estado = $("#estado"),
        input = $("#subirExcel"), txtCSV = $("#csvTexto"), contador = $("#cont-cumple"),
        hoyCard = $("#hoy-card"), txtGrupo = $("#texto-grupo");

  /* ---------- Normalizar filas del Excel ---------- */
  function normalizar(filas) {
    const busca = (obj, nombres) => {
      for (const k in obj) if (nombres.some(n => k.trim().toLowerCase() === n)) return obj[k];
      return "";
    };
    return filas.map(f => {
      const nombre   = String(busca(f, ["nombre", "nombres", "name", "amigo", "amiga"]) || "").trim();
      const dia      = parseInt(busca(f, ["dia", "día", "day"]) || "", 10);
      const mes      = parseInt(busca(f, ["mes", "month"]) || "", 10);
      const anioRaw  = String(busca(f, ["ano", "año", "anio", "year", "año nacimiento", "nacimiento"]) || "").trim();
      const anio     = /^\d{4}$/.test(anioRaw) ? +anioRaw : 0;
      const telefono = String(busca(f, ["telefono", "teléfono", "whatsapp", "tel", "celular", "phone"]) || "").replace(/\D/g, "");
      const nota     = String(busca(f, ["nota", "mensaje", "comentario", "comentarios", "note"]) || "").trim();
      if (!nombre || !dia || !mes || mes < 1 || mes > 12 || dia < 1 || dia > 31) return null;
      return { nombre, dia, mes, anio, telefono, nota };
    }).filter(Boolean);
  }

  /* ---------- Fechas ---------- */
  const ahora = new Date(), hoy = ahora.getDate(), mesActual = ahora.getMonth() + 1, anioActual = ahora.getFullYear();
  function proximo(c) {
    let f = new Date(anioActual, c.mes - 1, c.dia);
    if (f < new Date(anioActual, mesActual - 1, hoy)) f = new Date(anioActual + 1, c.mes - 1, c.dia);
    return f;
  }
  function esHoy(c) { return c.dia === hoy && c.mes === mesActual; }
  function edad(c) { return c.anio ? anioActual - c.anio : 0; }
  const fmt = (d) => d.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
  const nombreFecha = (c) => new Date(2000, c.mes - 1, c.dia).toLocaleDateString("es-ES", { day: "numeric", month: "long" });
  const clave = (c) => c.nombre + "|" + c.dia + "/" + c.mes;

  /* ---------- Felicitación al azar (solo usa el nombre) ---------- */
  function cargarFelices() { try { const g = JSON.parse(localStorage.getItem(LS_FELIZ) || "null"); if (g && typeof g === "object") felices = g; } catch (_) {} }
  function guardarFelices() { try { localStorage.setItem(LS_FELIZ, JSON.stringify(felices)); } catch (_) {} }
  function cargarGifs() { try { const g = JSON.parse(localStorage.getItem(LS_GIF) || "null"); if (g && typeof g === "object") gifsElegidos = g; } catch (_) {} }
  function guardarGifs() { try { localStorage.setItem(LS_GIF, JSON.stringify(gifsElegidos)); } catch (_) {} }
  function obtenerIndice(c) {
    const k = clave(c);
    if (typeof felices[k] === "number" && felices[k] < felicitaciones.length) return felices[k];
    const idx = felicitaciones.length ? Math.floor(Math.random() * felicitaciones.length) : 0;
    felices[k] = idx;
    guardarFelices();
    return idx;
  }
  function obtenerGifIdx(c) {
    const k = clave(c);
    if (typeof gifsElegidos[k] === "number" && gifsElegidos[k] < gifs.length) return gifsElegidos[k];
    const idx = gifs.length ? Math.floor(Math.random() * gifs.length) : 0;
    gifsElegidos[k] = idx;
    guardarGifs();
    return idx;
  }
  function reroll(c) {
    const k = clave(c);
    felices[k] = felicitaciones.length ? Math.floor(Math.random() * felicitaciones.length) : 0;
    gifsElegidos[k] = gifs.length ? Math.floor(Math.random() * gifs.length) : 0;
    guardarFelices(); guardarGifs();
    render();
  }
  function textoFeliz(c) {
    const plantilla = felicitaciones[obtenerIndice(c)] || "¡Feliz cumpleaños, {nombre}!";
    return plantilla.replace(/\{nombre\}/g, c.nombre);
  }
  function gifFeliz(c) {
    if (!gifs.length) return "";
    return gifs[obtenerGifIdx(c)];
  }
  function mensajeConGif(c) {
    const gif = gifFeliz(c);
    const base = textoFeliz(c);
    return gif ? base + "\n\n" + gif : base;
  }

  /* ---------- Mensajes ---------- */
  function msgGrupo(lista) {
    const nombres = lista.map(c => c.nombre).join(", ");
    return cfg.mensajeGrupo
      .replaceAll("{nombres}", nombres)
      .replaceAll("{grupo}", CFG.sitio.nombre);
  }

  /* ---------- Render ---------- */
  let filtro = "todos";
  function render() {
    if (!datos.length) {
      tabla.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--suave);padding:2rem">
        Aún no hay cumpleaños. Pulsa "Actualizar lista" para subir tu Excel.</td></tr>`;
      listado.innerHTML = ""; if (hoyCard) hoyCard.innerHTML = "";
      if (resumenLista) resumenLista.textContent = "Sin datos cargados (se usan los de ejemplo).";
      return;
    }
    const ordenados = [...datos].sort((a, b) => (a.mes * 100 + a.dia) - (b.mes * 100 + b.dia));
    let visibles = ordenados;
    if (filtro === "hoy")  visibles = ordenados.filter(esHoy);
    if (filtro === "30")   visibles = ordenados.filter(c => (proximo(c) - ahora) <= 30 * 864e5);
    if (filtro === "mes")  visibles = ordenados.filter(c => c.mes === mesActual);

    tabla.innerHTML = visibles.map(c => {
      const destino = c.telefono || CFG.whatsapp.numeroGrupo;
      const fel = textoFeliz(c);
      const gif = gifFeliz(c);
      const dias = esHoy(c) ? "¡Hoy!" : Math.round((proximo(c) - ahora) / 864e5) + " días";
      return `<tr class="${esHoy(c) ? "hoy" : ""}">
        <td><strong>${esc(c.nombre)}</strong>${c.nota ? `<br><small class="texto-suave">${esc(c.nota)}</small>` : ""}</td>
        <td>${nombreFecha(c)}${c.anio ? ` <small class="texto-suave">· ${anioActual - c.anio} años</small>` : ""}</td>
        <td class="mono">${dias}</td>
        <td class="fel-cell">
          ${gif ? `<img src="${esc(gif)}" alt="GIF de cumpleaños" class="fel-gif" loading="lazy">` : ""}
          <span class="fel-texto" title="${esc(fel)}">${esc(fel.length > 60 ? fel.slice(0, 60) + "…" : fel)}</span>
          <button class="btn-mini reroll" data-reroll="${esc(clave(c))}" title="Otra felicitación">↻</button>
        </td>
        <td><a class="btn-mini" href="${esc(waLink(destino, mensajeConGif(c)))}" target="_blank" rel="noopener" title="Felicitar por WhatsApp">${iconoWA()} ${c.telefono ? "Felicitar" : "Al grupo"}</a></td>
      </tr>`;
    }).join("") || `<tr><td colspan="5" style="text-align:center;color:var(--suave);padding:1.5rem">Nada que mostrar con este filtro.</td></tr>`;

    /* Eventos de re-roll */
    tabla.querySelectorAll("[data-reroll]").forEach(b => b.addEventListener("click", () => {
      const c = datos.find(x => clave(x) === b.dataset.reroll);
      if (c) reroll(c);
    }));

    /* Panel "Hoy cumplen años" con la felicitación publicada */
    const hoyLista = ordenados.filter(esHoy);
    if (hoyCard) {
      hoyCard.innerHTML = hoyLista.length
        ? `<h3>🎉 Hoy cumplen años</h3>
           <ul class="avisos">${hoyLista.map(c => `<li style="flex-direction:column;align-items:stretch;gap:.6rem">
             <div class="fila" style="justify-content:space-between">
               <span><strong>${esc(c.nombre)}</strong> <span class="texto-suave">${edad(c) ? "· " + edad(c) + " años" : ""}</span></span>
               <a class="btn-mini" href="${esc(waLink(c.telefono || CFG.whatsapp.numeroGrupo, mensajeConGif(c)))}" target="_blank" rel="noopener">${iconoWA()} Felicitar</a>
             </div>
             ${gifFeliz(c) ? `<img src="${esc(gifFeliz(c))}" alt="GIF de cumpleaños" class="fel-gif fel-gif-grande" loading="lazy">` : ""}
             <p class="fel-publicada">${esc(textoFeliz(c))}</p>
             <button class="btn-mini reroll" data-reroll="${esc(clave(c))}" style="align-self:flex-start">↻ Otra felicitación</button>
           </li>`).join("")}</ul>
           <div class="fila mt-2">
             <button class="btn btn-whatsapp" id="btnHoyGrupo">${iconoWA()} Enviar saludo al grupo</button>
           </div>`
        : `<h3>🎂 Nadie cumple años hoy</h3><p>El próximo en soplar velas aparece en la lista.</p>`;
      hoyCard.querySelectorAll("[data-reroll]").forEach(b => b.addEventListener("click", () => {
        const c = datos.find(x => clave(x) === b.dataset.reroll);
        if (c) reroll(c);
      }));
      const b = $("#btnHoyGrupo");
      if (b) b.addEventListener("click", () =>
        window.open(waLink(CFG.whatsapp.numeroGrupo, msgGrupo(hoyLista)), "_blank"));
    }

    /* Listado próximos 30 días */
    const pronto = ordenados.filter(c => !esHoy(c) && (proximo(c) - ahora) <= 30 * 864e5);
    listado.innerHTML = pronto.length
      ? pronto.map(c => `<li style="flex-direction:column;align-items:stretch;gap:.5rem">
          <div class="fila" style="justify-content:space-between">
            <span><span class="fecha">${fmt(proximo(c))}</span> <strong>${esc(c.nombre)}</strong> <span class="texto-suave">· ${nombreFecha(c)}</span></span>
            <a class="btn-mini" href="${esc(waLink(c.telefono || CFG.whatsapp.numeroGrupo, mensajeConGif(c)))}" target="_blank" rel="noopener">${iconoWA()} Felicitar</a>
          </div>
          ${gifFeliz(c) ? `<img src="${esc(gifFeliz(c))}" alt="GIF de cumpleaños" class="fel-gif" loading="lazy">` : ""}
          <p class="fel-publicada" style="font-size:.85rem">${esc(textoFeliz(c))}</p>
        </li>`).join("")
      : `<li><span class="texto-suave">No hay cumpleaños en los próximos 30 días.</span></li>`;

    contador && (contador.textContent = `${datos.length} amigos · ${ordenados.filter(esHoy).length} hoy · ${pronto.length} próximos`);
    if (resumenLista) resumenLista.textContent = `${datos.length} cumpleaños cargados · ${ordenados.filter(esHoy).length} hoy · ${pronto.length} en los próximos 30 días.`;
  }

  /* ---------- Saludo al grupo ---------- */
  function actualizarGrupo() {
    const hoyLista = datos.filter(esHoy);
    const t = $("#texto-grupo");
    if (t) t.value = hoyLista.length ? msgGrupo(hoyLista) : "¡Hola, grupo! 👋 Os echo de menos, ¿quedamos pronto?";
  }

  /* ---------- Toggle del bloque de actualización ---------- */
  const btnToggleUpload = $("#btnToggleUpload");
  const uploadBox = $("#upload-box");
  const resumenLista = $("#resumen-lista");
  if (btnToggleUpload && uploadBox) {
    btnToggleUpload.addEventListener("click", () => {
      uploadBox.classList.toggle("oculto");
      btnToggleUpload.textContent = uploadBox.classList.contains("oculto") ? "Actualizar lista" : "Ocultar";
    });
  }
  function cargarGuardado() {
    try { const g = JSON.parse(localStorage.getItem(LS) || "null"); if (Array.isArray(g) && g.length) { datos = g; return true; } } catch (_) {}
    return false;
  }

  input && input.addEventListener("change", (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;
    if (typeof XLSX === "undefined") {
      estado.className = "estado error";
      estado.textContent = "No se pudo cargar la librería de Excel (necesitas internet la primera vez). Prueba con el cuadro de texto CSV.";
      return;
    }
    const lector = new FileReader();
    lector.onload = (ev) => {
      try {
        const wb = XLSX.read(ev.target.result, { type: "array" });
        const filas = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
        datos = normalizar(filas);
        guardar(); estado.className = "estado ok";
        estado.textContent = `✅ ${datos.length} cumpleaños cargados desde “${archivo.name}”.`;
        actualizarGrupo(); render();
      } catch (err) {
        estado.className = "estado error";
        estado.textContent = "No pude leer ese archivo. Usa el formato del ejemplo (columnas: nombre, dia, mes, año, telefono, nota).";
      }
    };
    lector.readAsArrayBuffer(archivo);
  });

  /* ---------- CSV pegado a mano ---------- */
  const btnCSV = $("#btnCSV");
  btnCSV && btnCSV.addEventListener("click", () => {
    const texto = (txtCSV.value || "").trim();
    if (!texto) { estado.className = "estado error"; estado.textContent = "Pega primero el contenido CSV."; return; }
    const lineas = texto.split(/\r?\n/).filter(l => l.trim());
    const cab = lineas[0].split(",").map(s => s.trim());
    const filas = lineas.slice(1).map(l => {
      const o = {}; cab.forEach((k, i) => o[k] = l.split(",")[i]);
      return o;
    });
    datos = normalizar(filas);
    guardar(); actualizarGrupo(); render();
    estado.className = datos.length ? "estado ok" : "estado error";
    estado.textContent = datos.length
      ? `✅ ${datos.length} cumpleaños procesados desde el texto.`
      : "No encontré filas válidas. Revisa que las columnas sean: nombre,dia,mes,año,telefono,nota";
  });

  /* ---------- Filtros ---------- */
  document.querySelectorAll("[data-filtro]").forEach(b =>
    b.addEventListener("click", () => {
      document.querySelectorAll("[data-filtro]").forEach(x => x.classList.remove("activo"));
      b.classList.add("activo"); filtro = b.dataset.filtro; render();
    }));

  /* ---------- Plantilla ---------- */
  const btnPlantilla = $("#btnPlantilla");
  btnPlantilla && btnPlantilla.addEventListener("click", () => {
    const csv = "nombre,dia,mes,año,telefono,nota\nMaría García,14,3,1975,34600000001,Le encantan las flores\nCarlos Pérez,22,7,1974,34600000002,\nAna Torres,2,12,1976,34600000003,";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = "cumpleanos-plantilla.csv"; a.click();
    URL.revokeObjectURL(a.href);
  });
  const btnBorrar = $("#btnBorrar");
  btnBorrar && btnBorrar.addEventListener("click", () => {
    datos = []; felices = {}; gifsElegidos = {};
    try { localStorage.removeItem(LS); localStorage.removeItem(LS_FELIZ); localStorage.removeItem(LS_GIF); } catch (_) {}
    actualizarGrupo(); render();
    estado.className = "estado"; estado.textContent = "Datos borrados. Se muestran los datos de ejemplo de config.js.";
    datos = [...cfg.datosEjemplo]; render();
  });

  /* ---------- Arranque ---------- */
  cargarFelices();
  cargarGifs();
  datos = cargarGuardado() ? datos : [...cfg.datosEjemplo];
  actualizarGrupo();
  render();
})();
