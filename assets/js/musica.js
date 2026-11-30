/* ============================================================
   musica.js — sección "Nuestra banda sonora"
   El reproductor principal suena la radio de Zeno (si hay radioUrl).
   ============================================================ */
(function () {
  "use strict";
  const { CFG, esc, icono, $ } = window.ATL;
  const cfg = CFG.musica;
  if (!cfg) return;

  const vinilo = $("#vinilo");
  const info = $("#pista-actual");
  const btnPlay = $("#btnPlay");
  const btnAnt = $("#btnAnt");
  const btnSig = $("#btnSig");
  const barra = $("#barra");
  const progreso = barra ? barra.parentElement : null;
  const lista = $("#playlist");

  const esRadio = !!cfg.radioUrl;
  const audio = new Audio();
  let sonando = false;

  if (esRadio) {
    if (btnAnt) btnAnt.style.display = "none";
    if (btnSig) btnSig.style.display = "none";
    if (progreso) progreso.style.display = "none";
    audio.src = cfg.radioUrl;
    audio.loop = false;
    if (info) info.innerHTML = `<div class="pista"><strong>${esc(cfg.radioNombre || "Radio en directo")}</strong><small>Pulsa Play o el vinilo para escuchar</small></div>`;
  }

  // Playlist (opcional): solo resalta la fila al hacer clic
  if (lista && cfg.playlist && cfg.playlist.length) {
    lista.innerHTML = cfg.playlist.map((c, i) => `
      <div class="cancion" data-i="${i}" data-reveal>
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        <div class="info">
          <strong>${esc(c.titulo)}</strong>
          <small>${esc(c.artista)} · ${esc(c.anio)}</small>
        </div>
        <div class="acciones">
          <span class="chip">${esc(String(c.anio).slice(0, 3) + "0s")}</span>
        </div>
      </div>`).join("");
    lista.addEventListener("click", (e) => {
      const row = e.target.closest(".cancion");
      if (row) row.classList.toggle("activa");
    });
  } else if (lista) {
    lista.parentElement && (lista.parentElement.style.display = "none");
  }

  function reproducir() {
    if (!esRadio) return;
    if (audio.paused) {
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(() => { sonando = true; vinilo && vinilo.classList.add("sonando"); btnPlay.innerHTML = icono("pausa"); })
         .catch((err) => { console.error("No se pudo reproducir:", err); if (info) info.innerHTML = `<div class="pista"><strong>${esc(cfg.radioNombre || "Radio en directo")}</strong><small>Error al reproducir. Prueba en tu navegador.</small></div>`; });
      }
    } else {
      audio.pause(); sonando = false; vinilo && vinilo.classList.remove("sonando"); btnPlay.innerHTML = icono("play");
    }
  }
  btnPlay && btnPlay.addEventListener("click", reproducir);
  vinilo && vinilo.addEventListener("click", reproducir);

  /* Marquee con el nombre de la radio (o títulos si no hay radio) */
  const mq = $("#marquee-musica");
  if (mq) {
    let textos;
    if (cfg.radioNombre) {
      textos = (cfg.radioNombre + "  ✦  ").repeat(6);
    } else if (cfg.playlist && cfg.playlist.length) {
      textos = cfg.playlist.map((c) => `${c.titulo} · ${c.artista}`).join("  ✦  ") + "  ✦  ";
    } else {
      textos = "";
    }
    mq.innerHTML = `<div class="marquee-track"><span>${esc(textos)}</span><span aria-hidden="true">${esc(textos)}</span></div>`;
  }

  /* Línea de tiempo por décadas */
  const dec = $("#decadas");
  if (dec && cfg.decadas) {
    dec.innerHTML = cfg.decadas.map((d) => `
      <div class="tarjeta" data-reveal>
        <div class="ic">${icono("musica")}</div>
        <h3>${esc(d.epoca)}</h3>
        <p>${esc(d.texto)}</p>
      </div>`).join("");
  }

  /* Re-observar elementos [data-reveal] añadidos dinámicamente */
  const io = new IntersectionObserver((es) =>
    es.forEach((e) => e.isIntersecting && e.target.classList.add("visible")), { threshold: .12 });
  document.querySelectorAll("[data-reveal]:not(.visible)").forEach((el) => io.observe(el));
})();
