# Dreams Of Neptune — contexto del proyecto

Landing page oficial de la banda **Dreams Of Neptune** (Morelia, Michoacán, México; formada oficialmente en 2026).

- **Sitio publicado:** https://dreamsofneptune.github.io/Band/
- **Repositorio:** https://github.com/dreamsofneptune/Band (público)
- **Idioma del sitio y de la comunicación:** español de México (`es-MX`)

## La banda

- **Miembros actuales:** Lurek (guitarra; en el estudio también voz, teclados y batería) y Pablo (bajo).
- **Género:** no quieren encasillarse. Parten del rock y el metal progresivo, pero pueden ir hacia algo más pesado o más simple. Por eso se usa una lista de estilos (`genres`) en lugar de un único género.
- **Bios de miembros:** de momento son mínimas a propósito. Todavía no deciden si serán reales o un personaje; no inventar datos biográficos.
- **Redes:** Instagram y TikTok `@dreamsofneptune.band`, YouTube `@DreamsOfNeptuneBand`.
- **Contacto:** `dreamsofneptune.band@gmail.com`.

## Estructura

```
├── index.html            # Marcado de la página (sin contenido hardcodeado de la banda)
├── data/band.json        # TODO el contenido editable: banda, bio, estilos, miembros, redes, contacto
├── assets/
│   ├── css/styles.css    # Estilos
│   ├── js/main.js        # Lee band.json y renderiza bio, estilos, miembros y redes
│   └── img/              # logos, íconos y fotos (members/ para fotos de miembros)
├── README.md             # Guía para humanos
└── LICENSE               # Código MIT; contenido de la banda: todos los derechos reservados
```

## Cómo modificar

- **Cambiar textos, redes, miembros o contacto:** editar solo `data/band.json`. No tocar HTML/JS para contenido.
  - `index.html` tiene valores de respaldo (tagline, origen, correo) en atributos `data-field`; si cambian en `band.json`, conviene actualizarlos también para SEO y para cuando no cargue JS.
  - Las etiquetas `<meta>` (description, Open Graph) están fijas en `index.html`; actualizarlas a mano si cambia la descripción.
- **Agregar una red social:** añadir `{ "name", "handle", "url" }` a `social`. Los íconos están en `ICONS` dentro de `main.js` (instagram, tiktok, youtube, spotify; las demás usan un ícono genérico).
- **Fotos de miembros:** `assets/img/members/<nombre>.webp`, cuadradas (~800×800, ≤300 KB). Si la foto no existe, se muestra la inicial del nombre.
- **Caché:** `index.html` carga `styles.css?v=N` y `main.js?v=N`. **Subir el número `N` cada vez que cambien el CSS o el JS**, si no, los navegadores siguen mostrando la versión vieja.
- **Rutas:** usar siempre rutas **relativas** (sin `/` inicial), porque el sitio vive en el subdirectorio `/Band/`.
- **Ver en local:** `python -m http.server 8000` y abrir http://localhost:8000 (no funciona abriendo el archivo directo, por el `fetch` de `band.json`).

## Dirección de diseño

**Oscuro y crudo**: póster de concierto en blanco y negro.

- Solo negro (`#000`) y blanco hueso (`#ded7cc`, el mismo tono del logo), sin colores de acento.
- Grano de fotocopia animado (`.grain`, SVG `feTurbulence`).
- Tipografías: **Anton** (títulos, condensada y pesada) e **IBM Plex Mono** (texto).
- Bordes duros, líneas de 1–2 px, sin esquinas redondeadas ni sombras de color.
- Hover = invertir blanco/negro.
- Fotos en escala de grises con alto contraste.
- Respetar `prefers-reduced-motion`.

### Logo

- `assets/img/logo-nombre.webp`: planeta con anillo + "DREAMS OF NEPTUNE". Se usa como título principal del hero.
- `assets/img/logo.webp`: solo el planeta. Se usa en la barra de navegación.
- Ambos son recortes con **fondo transparente** (la luminancia del original se usa como transparencia y el color es el blanco hueso), así funcionan sobre cualquier fondo oscuro.
- Íconos generados del planeta: `favicon-32.png`, `apple-touch-icon.png` (180) e `icon-512.png` (también imagen para redes / Open Graph).
- Los originales (PNG 1024×1536 con fondo negro, ~2.4 MB) están en `assets/img/originals/`, que está en `.gitignore` y **no se sube** al repo. Para regenerar las versiones web hace falta tenerlos en local.

Historial: la primera versión era espacial (azul/cian, planeta con anillos) y se descartó por no tener el tono buscado.

## Flujo de trabajo

- Trabajar en la rama **`dev`**; pasar a **`main`** mediante pull request.
- GitHub Pages publica automáticamente desde `main` (carpeta raíz). Tarda 1–2 minutos.
- No existe `CNAME`: el sitio usa la dirección de github.io, no un dominio propio.
- Repo público: no subir datos personales, contraseñas ni material sin publicar (ver `.gitignore`).
