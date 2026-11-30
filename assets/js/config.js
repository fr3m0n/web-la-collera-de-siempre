/* ============================================================
   CONFIGURACIÓN PRINCIPAL — "Los amigos de toda la vida"
   Edita SOLO este archivo para cambiar textos, enlaces,
   colores, canciones, cumpleaños y fotos de toda la web.
   ============================================================ */
window.SITE_CONFIG = {

  /* --- Datos generales del sitio --- */
  sitio: {
    nombre: "La collera de siempre",
    tagline: "Amigos de toda la vida",
    fechaInicio: "1976-06-15",   // día en que comenzó la amistad (AAAA-MM-DD)
    anioInicio: 1976,
    frase: "No importa cuánto pase el tiempo: siempre hay un lugar donde volver.",
    autorFrase: "El grupo"
  },

  /* --- Colores (se aplican a toda la web) --- */
  colores: {
    primario: "#0ea5e9",   // celeste intenso (títulos, enlaces, acentos)
    secundario: "#7dd3fc", // celeste claro (segundo acento)
    fondo: "#0f1115",      // casi negro azulado
    fondo2: "#171b24",     // superficie alternativa
    texto: "#f2ede6",      // texto claro cálido
    suave: "rgba(242,237,230,.68)",
    linea: "rgba(242,237,230,.12)",
    "linea-fuerte": "rgba(242,237,230,.3)",
    tarjeta: "rgba(255,255,255,.05)",
    entrada: "rgba(0,0,0,.35)",
    nav: "rgba(15,17,21,.8)",
    flotante: "rgba(20,23,30,.92)",
    polvo: "rgba(255,255,255,.4)",
    brillo1: "rgba(14,165,233,.2)",
    brillo2: "rgba(125,211,252,.16)",
    pie: "#0a0c10"
  },

  whatsapp: {
    numeroGrupo: "34600000000",              // Nº con prefijo de país (para mensajes directos)
    enlaceGrupo: "https://chat.whatsapp.com/TU_ENLACE_DEL_GRUPO", // o deja "" para usar solo el número
    saludoDefault: "Hola 👋 ¡Cuánto tiempo! Os echo de menos."
  },

  /* --- Menú de navegación (añade/quita páginas aquí) --- */
  navegacion: [
    { titulo: "Inicio",      href: "index.html",     icono: "inicio" },
    { titulo: "Historia",    href: "historia.html",  icono: "libro" },
    { titulo: "Galería",     href: "galeria.html",   icono: "camara" },
    { titulo: "Música",      href: "musica.html",    icono: "musica" },
    { titulo: "Cumpleaños",  href: "cumpleanos.html",icono: "pastel" },
    { titulo: "El Grupo",    href: "contacto.html",  icono: "usuarios" }
  ],

  /* --- Página de inicio --- */
  inicio: {
    titulo: "Amigos de\ntoda la vida",
    subtitulo: "Un rincón para quienes comparten más que años: comparten historia.",
    cta1: { texto: "Conocer nuestra historia", href: "historia.html" },
    cta2: { texto: "Unirte al grupo", href: "contacto.html" },
    tarjetas: [
      { icono: "libro",   titulo: "Nuestra historia", texto: "Del primer encuentro a hoy, capítulo a capítulo.", href: "historia.html" },
      { icono: "camara",  titulo: "Galería",          texto: "Las fotos que guardamos y las que aún están por venir.", href: "galeria.html" },
      { icono: "musica",  titulo: "Banda sonora",     texto: "Las canciones que sonaron en nuestros mejores momentos.", href: "musica.html" },
      { icono: "pastel",  titulo: "Cumpleaños",       texto: "Nunca más se te olvidará felicitar a nadie.", href: "cumpleanos.html" }
    ]
  },

  /* --- Historia del grupo --- */
  historia: {
    titulo: "Nuestra historia",
    subtitulo: "Cada año sumado, cada anécdota guardada.",
    capitulos: [
      { anio: "1985", titulo: "Todo comenzó",        texto: "Nos conocimos en aquella primera reunión y algo nos dijo que esto iba a durar para siempre." },
      { anio: "1992", titulo: "Los primeros viajes", texto: "Fines de semana largos, música a todo volumen y planes que nunca salían como estaban previstos… y así eran mejores." },
      { anio: "2001", titulo: "La distancia",       texto: "La vida nos llevó a distintas ciudades, pero las llamadas nocturnas y las cartas (luego los mensajes) nos mantuvieron cerca." },
      { anio: "2010", titulo: "Las bodas y los bautizos", texto: "Época de celebraciones: nadie faltaba a nada, y los grupos de fotos crecían más rápido que las familias." },
      { anio: "2020", titulo: "El confinamiento",    texto: "Nos vimos por pantalla cada semana. Descubrimos que ni una pandemia podía con esta amistad." },
      { anio: "Hoy",  titulo: "Seguimos aquí",       texto: "Con canas de más y risas de siempre. Porque lo nuestro no caduca." }
    ],
    valores: [
      { titulo: "Lealtad", texto: "Siempre respondemos cuando alguien del grupo llama." },
      { titulo: "Memoria", texto: "Recordamos cada cumpleaños, cada aniversario y cada anécdota." },
      { titulo: "Alegría", texto: "Reírnos juntos sigue siendo nuestro plan favorito." }
    ]
  },

  /* --- Galería (deja src vacío para usar un placeholder) --- */
  galeria: {
    titulo: "Galería de recuerdos",
    subtitulo: "Sustituye las rutas de imágenes en config.js por tus propias fotos.",
    albumes: [
      { titulo: "Nuestro lugar de encuentro", descripcion: "Donde siempre nos reunimos", fotos: [
        { src: "images/lugar-de-encuentro.png", titulo: "Nuestro punto de encuentro" }
      ]},
      { titulo: "Los primeros años", descripcion: "Cuando todo era posible", fotos: [
        { src: "", titulo: "La primera foto juntos" },
        { src: "", titulo: "Verano del 86" },
        { src: "", titulo: "La quedada de los domingos" }
      ]},
      { titulo: "Las grandes reuniones", descripcion: "Mesas largas y noches largas", fotos: [
        { src: "", titulo: "La cena de los 20 años" },
        { src: "", titulo: "Fin de semana en la sierra" },
        { src: "", titulo: "La sorpresa de los 40" }
      ]},
      { titulo: "Hoy", descripcion: "Seguimos escribiendo", fotos: [
        { src: "", titulo: "La última comida" },
        { src: "", titulo: "Risas de ayer y hoy" },
        { src: "", titulo: "Lo que nos queda por vivir" }
      ]}
    ]
  },

  /* --- Música --- */
  musica: {
    radioUrl: "https://stream.zeno.fm/8fwxmkmhka0uv",   // Radio en directo (botón flotante)
    radioPlayerUrl: "https://zeno.fm/player/8fwxmkmhka0uv",   // Reproductor embebido (metadatos en vivo)
    radioNombre: "Radio Los de Siempre — en directo",   // Texto de la marquesina (cinta)
    titulo: "Nuestra banda sonora",
    subtitulo: "Las canciones que pusieron música a nuestra historia.",
    playlist: [
      { titulo: "September",       artista: "Earth, Wind & Fire", anio: 1978, audio: "", enlace: "https://www.youtube.com/results?search_query=Earth+Wind++Fire+September" },
      { titulo: "Vivir mi vida",   artista: "Marc Anthony",       anio: 2013, audio: "", enlace: "https://www.youtube.com/results?search_query=Marc+Anthony+Vivir+Mi+Vida" },
      { titulo: "Te quiero",       artista: "Hombres G",          anio: 1986, audio: "", enlace: "https://www.youtube.com/results?search_query=Hombres+G+Te+Quiero" },
      { titulo: "Don't Stop Me Now", artista: "Queen",            anio: 1979, audio: "", enlace: "https://www.youtube.com/results?search_query=Queen+Don't+Stop+Me+Now" },
      { titulo: "La flaca",        artista: "Jarabe de Palo",     anio: 1996, audio: "", enlace: "https://www.youtube.com/results?search_query=Jarabe+de+Palo+La+Flaca" }
    ],
    decadas: [
      { epoca: "Los 80", texto: "Los casetes, la radio y las cintas grabadas de prisita." },
      { epoca: "Los 90", texto: "La discoteca de siempre y los éxitos que aún sabemos tararear." },
      { epoca: "Los 2000", texto: "Los móviles con linterna y las listas de reproducción compartidas." },
      { epoca: "Hoy", texto: "Un grupo de WhatsApp y canciones que nos devuelven el tiempo." }
    ]
  },

  /* --- Cumpleaños (se sobrescriben con el Excel) --- */
  cumpleanos: {
    titulo: "Cumpleaños del grupo",
    subtitulo: "Sube tu hoja Excel y felicita a cada amigo con un solo clic.",
    datosEjemplo: [
      { nombre: "María García",    dia: 14, mes: 3,  anio: 1975, telefono: "34600000001", nota: "Le encantan las flores" },
      { nombre: "Carlos Pérez",    dia: 22, mes: 7,  anio: 1974, telefono: "34600000002", nota: "" },
      { nombre: "Ana Torres",      dia: 2,  mes: 12, anio: 1976, telefono: "34600000003", nota: "Vive lejos, no la olvides" },
      { nombre: "Luis Rodríguez",  dia: 14, mes: 3,  anio: 0,    telefono: "",            nota: "Sin teléfono: saludo al grupo" },
      { nombre: "Marta López",     dia: 30, mes: 11, anio: 1973, telefono: "34600000004", nota: "" }
    ],
    // Felicitaciones variadas (se elige una al azar por persona, usando solo su nombre)
    felicitaciones: [
      "¡Feliz cumpleaños, {nombre}! Hoy celebro que existes y que la vida me regaló cruzarme contigo. Gracias por cada risa, cada abrazo y cada momento compartido. Que este nuevo año te traiga tanta felicidad como la que tú nos das. ¡Te quiero mucho, amigo/a!",
      "Hoy el mundo es un poco mejor porque {nombre} está de cumpleaños. Eres de esas personas que dejan huella sin darse cuenta, de las que hacen que cualquier día ordinario se vuelva especial. Que se cumplan todos tus deseos y que nunca te falte un motivo para sonreír. ¡Feliz día, {nombre}!",
      "{nombre}, feliz cumpleaños. Que la vida te regale tantas alegrías como las que tú has regalado a los demás. Eres un tesoro en nuestras vidas y hoy queremos recordártelo: gracias por estar, por ser y por seguir aquí con nosotros. ¡A celebrar por todo lo alto!",
      "¡Feliz cumple, {nombre}! Que este nuevo año de vida venga cargado de aventuras, salud, amor y momentos inolvidables. Que cada mañana te despiertes con ganas de comerte el mundo y cada noche te acuestes agradecido por todo lo bueno. ¡Brindo por ti y por nuestra amistad!",
      "Querido {nombre}, que tu cumpleaños sea el inicio de un año espectacular. No importa cuántos años pasen: tú sigues siendo esa persona especial que siempre alegra el camino. Que la vida te sonría tanto como tú nos haces sonreír a los demás. ¡Feliz día, amigo/a!",
      "¡Feliz cumpleaños, {nombre}! Brindo por ti, por tu sonrisa y por muchos años más compartiendo vida, risas y silencios cómodos. Eres de los que se quedan para siempre en el corazón. Hoy el pastel es para ti y la alegría es para todos. ¡Un abrazo enorme!",
      "{nombre}, feliz cumpleaños. Que cada vela que apagues encienda un nuevo sueño y que cada sueño se haga realidad. Gracias por ser esa persona en la que siempre se puede confiar, la que está cuando se la necesita. Hoy te celebramos con todo el cariño del mundo. ¡Disfruta tu día!",
      "¡Feliz cumple, {nombre}! Hoy toca pastel, música y abrazos. Que la felicidad te persiga todo el año y que nunca te falte un motivo para celebrar ni alguien con quien hacerlo. Eres parte de nuestra historia y eso no caduca. ¡A festejar!",
      "Feliz cumpleaños, {nombre}. Eres de esas personas que hacen el mundo más bonito solo con estar en él. Gracias por cada consejo, cada carcajada y cada momento compartido. Hoy queremos que te sientas tan especial como lo eres para nosotros. ¡Feliz día, de corazón!",
      "¡{nombre}, feliz cumpleaños! Que este día sea tan especial como tú. Un abrazo enorme de parte de todos los que te queremos. Que este nuevo año te traiga todo lo que sueñas y un poco más, y que nunca olvides lo importante que eres para nosotros.",
      "Hoy celebro que {nombre} está un año más sabio, más divertido y más querido. ¡Feliz cumpleaños y a festejar! Gracias por ser ese amigo/a que siempre responde, que siempre está y que siempre sabe cómo sacarnos una sonrisa. ¡Por muchos años más juntos!",
      "¡Feliz cumple, {nombre}! Que la suerte, el amor y la salud te acompañen siempre. ¡Salud! Porque la verdadera riqueza no está en lo que tenemos, sino en los amigos que hicimos y los recuerdos que compartimos. Y tú eres uno de los mejores. ¡Feliz día!",
      "{nombre}, feliz cumpleaños. Que tu día esté tan lleno de alegría como tú la regalas a los demás. No hay mejor regalo que tu amistad y hoy queremos celebrarlo contigo. Que este nuevo año sea tu mejor capítulo hasta ahora. ¡A por él!",
      "¡Feliz cumpleaños, {nombre}! Que este nuevo año te traiga todo lo que sueñas y un poco más. Eres de los que dejan huella, de los que se quedan en el corazón para siempre. Hoy brindamos por ti, por tu sonrisa y por nuestra amistad. ¡Feliz día!",
      "Querido {nombre}, feliz cumpleaños. Brindo por tu salud, tu alegría y por nuestra amistad, que como el buen vino mejora con los años. Gracias por cada momento compartido y por ser parte de nuestra historia. ¡Que este año sea increíble para ti!",
      "¡{nombre}, feliz cumple! Que los años te traigan más sonrisas que canas. ¡A celebrar! Porque lo nuestro no caduca, y tú eres una parte esencial de lo que somos. Que nunca te falte un motivo para reír ni alguien con quien hacerlo. ¡Feliz día, amigo/a!",
      "Feliz cumpleaños, {nombre}. Que cada día de este nuevo año sea una aventura increíble. Gracias por ser esa persona en la que siempre se puede confiar, la que está cuando se la necesita. Hoy te celebramos con todo el cariño del mundo. ¡Que la vida te sonría siempre!",
      "¡Feliz cumple, {nombre}! Hoy el pastel es para ti y la alegría es para todos. ¡Un abrazo! Porque la verdadera riqueza está en los amigos que hicimos y los recuerdos que compartimos. Y hoy celebramos que tú eres uno de ellos. ¡Feliz cumpleaños!",
      "{nombre}, feliz cumpleaños. Que la vida te sonría tanto como tú nos haces sonreír. Eres un regalo para quienes te rodean y hoy queremos recordártelo. Que este nuevo año venga con salud, amor y muchos motivos para celebrar. ¡Feliz día!",
      "¡Feliz cumpleaños, {nombre}! Que este año sea tu mejor capítulo hasta ahora. ¡A por él! Gracias por ser ese amigo/a que siempre responde, que siempre está y que siempre sabe cómo sacarnos una sonrisa. ¡Por muchos años más juntos, {nombre}!",
      "Feliz cumple, {nombre}. Que nunca te falte un motivo para celebrar y alguien con quien hacerlo. Eres parte de nuestra historia y eso no caduca. Que este nuevo año venga con salud, amor y muchos momentos para recordar. ¡Feliz cumpleaños!",
      "¡{nombre}, feliz cumpleaños! Que la felicidad sea tu compañera de todos los días. No hay mejor regalo que tu amistad y hoy queremos celebrarlo contigo. Que la vida te trate tan bien como tú tratas a los demás. ¡Un abrazo enorme!",
      "Feliz cumpleaños, {nombre}. Eres un regalo para quienes te rodean. ¡Disfruta tu día! Gracias por existir, por ser como eres y por seguir aquí con nosotros. Que este nuevo año sea tan especial como tú lo eres para nosotros. ¡Feliz día!",
      "¡Feliz cumple, {nombre}! Que este nuevo año venga con salud, amor y muchos motivos para sonreír. Eres de los que dejan huella, de los que se quedan en el corazón para siempre. Hoy brindamos por ti y por nuestra amistad. ¡Feliz cumpleaños!",
      "{nombre}, feliz cumpleaños. Que cada vela sea un sueño y cada sueño se haga realidad. Gracias por ser esa persona en la que siempre se puede confiar. Que la vida te sonría tanto como tú nos haces sonreír. ¡Feliz día, {nombre}!"
    ],
    mensajeGrupo: "🎉 Hoy cumplen años {nombres}. ¡Un aplauso enorme para ellos! Son parte de nuestra historia y merecen todo el cariño del mundo. 🥂 Un abrazo de {grupo}.",
    // GIFs celebratorios para acompañar las felicitaciones (se elige uno al azar por persona)
    gifs: [
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjdkaHh2ampxb2F2NWtndHYxZjh5ZTFuYnIzaGxla2hneTI5bTB1NCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/juVQWYwE2L3CSTs58e/giphy.gif",
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjdkaHh2ampxb2F2NWtndHYxZjh5ZTFuYnIzaGxla2hneTI5bTB1NCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/LYBaBreLbCGeTbPCIL/giphy.gif",
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjdkaHh2ampxb2F2NWtndHYxZjh5ZTFuYnIzaGxla2hneTI5bTB1NCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/u7ca6wkY5WZ7ETrkRP/giphy.gif",
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjdkaHh2ampxb2F2NWtndHYxZjh5ZTFuYnIzaGxla2hneTI5bTB1NCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l41YaloV350UxWNag/giphy.gif",
      "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NG1kdHlkaGRoNHBnc2pvZHljM3FhcndtdXJuMDQ5aTR1ang0MXpqaCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/hwEcNpHUFdWza7o0e2/giphy.gif",
      "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3Y3E1YW5jendkN205anVhM2h1cGR4YTF1N3lubzU4azNiM2E4cjV3ayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3o6gben1fyr2NAxAqc/giphy.gif",
      "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3Mmp6Y2t3d3J3MnVxYnQxdTdsdmh5YmVicnB0YnVsczk0eWZ3Z25vNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/ELjmzBEMfVm1lqWQP9/giphy.gif",
      "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3eWNmNGRoYTJzNmYzcHRhZ3BoeDIxN2w5M2s2N3dvcW90aXdyYXNkZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/UEkjeJ01cNFlE8U6XX/giphy.gif"
    ],
  },

  /* --- Contacto / El grupo --- */
  contacto: {
    titulo: "El grupo",
    subtitulo: "Aquí es donde todo empieza: únete y forma parte de la historia.",
    descripcion: "Somos un grupo de amigos que llevamos {anios} años compartiendo risas, viajes, cenas y canciones. Si tú también eres uno de los nuestros, deja que te contemos cómo funciona esto.",
    email: "",
    telefono: "+34 600 000 000",
    direccion: "La esquina de siempre, Urb San Andres",
    mapaUrl: "",  // iframe de Google Maps o "" para ocultar
    redes: [
      { icono: "instagram", etiqueta: "Instagram", href: "#" },
      { icono: "youtube",   etiqueta: "YouTube",   href: "#" },
      { icono: "correo",    etiqueta: "Email",     href: "mailto:hola@losdesiempre.example" }
    ]
  },

  /* --- Pie de página --- */
  footer: {
    lema: "Porque la amistad, como el buen vino, mejora con los años.",
    enlaces: ["Inicio", "Historia", "Galería", "Música", "Cumpleaños", "El Grupo"],
    copyright: "Hecho con cariño por La collera de siempre"
  }
};
