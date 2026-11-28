# Dreams Of Neptune — Web oficial

Landing page oficial de la banda **Dreams Of Neptune**: [dreamsofneptune.band](https://dreamsofneptune.band)

## Estructura

```
├── index.html          # Página principal
├── data/
│   └── band.json       # Contenido editable: banda, redes, miembros, contacto
├── assets/
│   ├── css/            # Estilos
│   ├── js/             # Scripts
│   └── img/
│       └── members/    # Fotos de los miembros
├── CNAME               # Dominio personalizado para GitHub Pages
└── LICENSE
```

## Editar el contenido

Todo el contenido de la web está en [`data/band.json`](data/band.json). No hace falta tocar el código para:

- Cambiar la biografía de la banda o de un miembro
- Añadir, quitar o modificar redes sociales
- Añadir un nuevo miembro (sube su foto a `assets/img/members/`)

> ⚠️ **Este repositorio es público.** No incluyas datos personales (teléfonos, direcciones, correos privados) ni claves o contraseñas.

### Fotos

- Formato recomendado: `.webp` (o `.jpg`), máximo ~300 KB
- Proporción cuadrada para los miembros (p. ej. 800×800 px)

## Ver en local

La página carga `band.json` con `fetch`, así que hay que servirla desde un servidor local (no abriendo el archivo directamente):

```bash
# Con Python
python -m http.server 8000

# o con Node
npx serve .
```

Y abre <http://localhost:8000>.

## Ramas

- `main` — versión publicada en producción
- `dev` — desarrollo; los cambios se integran en `main` mediante pull request

## Publicación

La web se publica con **GitHub Pages** desde la rama `main`, usando el dominio definido en `CNAME`.

## Licencia

- **Código:** MIT
- **Contenido de la banda** (nombre, logo, fotos, música, textos): todos los derechos reservados

Consulta [LICENSE](LICENSE) para más detalles.
