/* ============================================================
   main.js — lógica compartida de "Los amigos de toda la vida"
   ============================================================ */
(function () {
  "use strict";
  const CFG = window.SITE_CONFIG || {};
  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  /* --- Iconos SVG en línea (sin dependencias externas) --- */
  const P = {
    inicio: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
    libro: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    camara: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    musica: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    pastel: '<path d="M12 2a2 2 0 0 1 2 2v1h-4V4a2 2 0 0 1 2-2z"/><path d="M4 12h16v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M4 12c0-2 1.5-3 3-3h10c1.5 0 3 1 3 3"/><path d="M12 8v4"/>',
    usuarios: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.2c2.9.3 5.5 2.7 5.5 5.8"/>',
    whatsapp: '<path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.6 54.1 35.2 34.9 54.7 81.2 54.5 130.5.1 101.8-82.6 184.6-184.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pausa: '<rect x="5" y="4" width="4" height="16" rx="1"/><rect x="15" y="4" width="4" height="16" rx="1"/>',
    subir: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    descargar: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    papelera: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    correo: '<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/>',
    telefono: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    flecha: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    arriba: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    cerrar: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    estrella: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    corazon: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    reloj: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
    youtube: '<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>',
    infinito: '<path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"/>'
  };
  const icono = (nombre, vb) =>
    `<svg viewBox="${vb || "0 0 24 24"}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[nombre] || P.corazon}</svg>`;
  const iconoWA = () =>
    `<svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">${P.whatsapp}</svg>`;

  /* --- Enlace de WhatsApp --- */
  const waLink = (telefono, texto) =>
    "https://wa.me/" + String(telefono).replace(/\D/g, "") + "?text=" + encodeURIComponent(texto);

  /* --- Imagen placeholder (se usa hasta que pongas fotos reales) --- */
  const PALETAS = [["#e0a458", "#8a5a2b"], ["#c96f4a", "#5c2e1e"], ["#7a5c3e", "#2e241a"], ["#a4713c", "#3a2c18"], ["#5c4a2a", "#1c150e"]];
  const placeholder = (texto, i) => {
    const [c1, c2] = PALETAS[(i || 0) % PALETAS.length];
    const svg =
      `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>` +
      `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>` +
      `<stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/></linearGradient></defs>` +
      `<rect width='800' height='600' fill='url(#g)'/>` +
      `<circle cx='400' cy='255' r='110' fill='rgba(255,255,255,.10)'/>` +
      `<circle cx='400' cy='255' r='70' fill='none' stroke='rgba(255,255,255,.25)' stroke-width='3'/>` +
      `<text x='400' y='470' font-family='Georgia' font-size='52' fill='rgba(255,255,255,.9)' text-anchor='middle'>${esc(texto || "").slice(0, 26)}</text>` +
      `<text x='400' y='520' font-family='Georgia' font-size='24' fill='rgba(255,255,255,.55)' text-anchor='middle'>Sustituye esta imagen en config.js</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };

  /* --- Aplicar colores de config (cada clave se convierte en --clave) --- */
  if (CFG.colores) {
    const r = document.documentElement.style;
    Object.entries(CFG.colores).forEach(([k, v]) => r.setProperty("--" + k, v));
  }

  /* --- Navbar --- */
  const nav = $("#nav");
  if (nav && CFG.navegacion) {
    const pagina = location.pathname.split("/").pop() || "index.html";
    const waHref = (CFG.whatsapp && (CFG.whatsapp.enlaceGrupo || waLink(CFG.whatsapp.numeroGrupo, CFG.whatsapp.saludoDefault))) || "#";
    nav.innerHTML =
      `<nav class="nav" aria-label="Principal"><div class="nav-inner">
        <a class="nav-logo" href="index.html">${icono("infinito")}<span>${esc(CFG.sitio.nombre)}</span></a>
        <ul class="nav-links">
          ${CFG.navegacion.map((p) =>
            `<li><a href="${esc(p.href)}" class="${pagina === p.href ? "activa" : ""}">${esc(p.titulo)}</a></li>`).join("")}
          <li><a class="btn btn-whatsapp" style="padding:.55rem 1.2rem" href="${esc(waHref)}" target="_blank" rel="noopener" aria-label="WhatsApp">${iconoWA()}<span>WhatsApp</span></a></li>
        </ul>
        <button class="nav-toggle" aria-label="Abrir menú" aria-expanded="false">${icono("menu")}</button>
      </div></nav>`;
    const toggle = $(".nav-toggle"), links = $(".nav-links");
    toggle.addEventListener("click", () => {
      const abierto = links.classList.toggle("abierto");
      toggle.setAttribute("aria-expanded", abierto);
      toggle.innerHTML = icono(abierto ? "cerrar" : "menu");
    });
  }

  /* --- Footer --- */
  const foot = $("#footer");
  if (foot && CFG.footer) {
    foot.innerHTML =
      `<footer class="footer"><div class="contenedor">
        <div class="footer-grid">
          <div>
            <a class="nav-logo" href="index.html">${icono("infinito")}<span>${esc(CFG.sitio.nombre)}</span></a>
            <p class="lema">${esc(CFG.footer.lema)}</p>
          </div>
          <div><h4>Páginas</h4><ul>
            ${CFG.navegacion.map((p) => `<li><a href="${esc(p.href)}">${esc(p.titulo)}</a></li>`).join("")}
          </ul></div>
          <div><h4>Contacto</h4><ul>
            <li><a href="${esc(CFG.whatsapp.enlaceGrupo || waLink(CFG.whatsapp.numeroGrupo, CFG.whatsapp.saludoDefault))}" target="_blank" rel="noopener">WhatsApp del grupo</a></li>
            ${CFG.contacto && CFG.contacto.email ? `<li><a href="mailto:${esc(CFG.contacto.email)}">${esc(CFG.contacto.email)}</a></li>` : ""}
          </ul></div>
        </div>
        <div class="footer-base">
          <span>© <span id="anio"></span> ${esc(CFG.footer.copyright)}</span>
          <span class="mono">${esc(CFG.sitio.anioInicio)} — ${new Date().getFullYear()}</span>
        </div>
      </div></footer>`;
    const a = $("#anio"); if (a) a.textContent = new Date().getFullYear();
  }

  /* --- Botones flotantes --- */
  const flot = $("#flotantes");
  if (flot) {
    flot.innerHTML =
      `<button class="flotante arriba" id="btnArriba" title="Volver arriba" aria-label="Volver arriba">${icono("arriba")}</button>`;

    const arriba = $("#btnArriba");
    addEventListener("scroll", () => arriba.classList.toggle("ver", scrollY > 600), { passive: true });
    arriba.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* --- Contador de días de amistad --- */
  const cont = $("[data-contador-amistad]");
  if (cont && CFG.sitio.fechaInicio) {
    const inicio = new Date(CFG.sitio.fechaInicio + "T00:00:00");
    const ahora = new Date();
    let meses = (ahora.getFullYear() - inicio.getFullYear()) * 12 + (ahora.getMonth() - inicio.getMonth());
    if (ahora.getDate() < inicio.getDate()) meses--;
    const anios = Math.floor(meses / 12), resto = meses % 12;
    const dias = Math.floor((ahora - inicio) / 864e5);
    cont.innerHTML =
      `<div class="caja"><div class="num">${anios}</div><div class="eti">Años</div></div>
       <div class="caja"><div class="num">${resto}</div><div class="eti">Meses</div></div>
       <div class="caja"><div class="num">${dias.toLocaleString("es-ES")}</div><div class="eti">Días de amistad</div></div>`;
  }

  /* --- Efecto "decodificar" del título (como la web de los 50) --- */
  $$("[data-scramble]").forEach((el) => {
    const objetivo = el.dataset.scramble, chars = "✦★·—01ABCDEF";
    let it = 0;
    const total = objetivo.length * 1;
    const t = setInterval(() => {
      el.textContent = objetivo.split("").map((c, i) =>
        i < it / 1 ? c : (c === "\n" ? "\n" : chars[Math.floor(Math.random() * chars.length)])).join("");
      it++;
      if (it > total) { clearInterval(t); el.textContent = objetivo; }
    }, 10);
  });

  /* --- Revelado al hacer scroll --- */
  const io = new IntersectionObserver((entries) =>
    entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")), { threshold: .12 });
  $$("[data-reveal]").forEach((el) => io.observe(el));

  /* --- Lightbox global --- */
  let lb;
  window.abrirLightbox = function (src, titulo) {
    lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-label", titulo || "Imagen");
    lb.innerHTML = `<button class="cerrar" aria-label="Cerrar">&times;</button>
      <img src="${esc(src)}" alt="${esc(titulo || "")}"><p class="cap">${esc(titulo || "")}</p>`;
    document.body.appendChild(lb);
    document.body.style.overflow = "hidden";
    const cerrar = () => { lb.remove(); lb = null; document.body.style.overflow = ""; };
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("cerrar")) cerrar(); });
    addEventListener("keydown", function k(ev) { if (ev.key === "Escape") { cerrar(); removeEventListener("keydown", k); } });
  };

  /* --- Exportamos lo que usan las demás páginas --- */
  window.ATL = { CFG, esc, icono, iconoWA, waLink, placeholder, $, $$ };
})();
;

