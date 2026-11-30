# Los amigos de toda la vida

Página web estática para el grupo de amigos: historia, galería, música,
cumpleaños cargados desde Excel y saludos por WhatsApp.

## Páginas

| Página | Qué hace |
|---|---|
| `index.html` | Inicio con contador de días de amistad y accesos. |
| `historia.html` | Línea de tiempo de la amistad y valores del grupo. |
| `galeria.html` | Álbumes de fotos con visor (lightbox). |
| `musica.html` | Sección de música: vinilo giratorio, playlist y décadas. |
| `cumpleanos.html` | Sube tu hoja Excel/CSV con los cumpleaños y felicita por WhatsApp. |
| `contacto.html` | Acceso al grupo de WhatsApp, formulario de saludo y datos de contacto. |

## Personalizar

Edita **solo** `assets/js/config.js`:

- `sitio`: nombre, eslogan, fecha de inicio de la amistad.
- `colores`: paleta de toda la web.
- `whatsapp`: número del grupo (con prefijo de país) y enlace de invitación.
- `navegacion`: páginas del menú.
- `inicio`, `historia`, `galeria`, `musica`, `cumpleanos`, `contacto`, `footer`.

Para las fotos: ponlas en `images/` y escribe su ruta en
`galeria.albumes[].fotos[].src` (vacío = imagen de regalo automática).

## Cumpleaños desde Excel

1. Abre `cumpleanos.html`.
2. Sube tu `.xlsx`/`.csv` con columnas: `nombre, dia, mes, año, telefono, nota`
   (usa `ejemplo-cumpleaños.csv` como plantilla).
3. Cada fila tiene su botón de WhatsApp. Si falta teléfono, el saludo va al grupo.
4. Los datos cargados se guardan en el navegador (localStorage).

## Desplegar en Vercel o Netlify

Es una web estática: no necesita build.

- **Vercel**: sube esta carpeta a un repo y en vercel.com importa el proyecto
  (framework: *Other*, sin comando de build). `vercel.json` ya limpia las URLs.
- **Netlify**: arrastra la carpeta a netlify.com/drop o conecta el repo
  (`netlify.toml` y `_redirects` ya están listos).

## Notas

- Todo funciona también abriendo `index.html` directamente (sin servidor).
- La lectura de Excel usa SheetJS desde CDN (solo en la página de cumpleaños);
  si no hay internet, puedes pegar el CSV en el cuadro de texto de esa página.
