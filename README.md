# CV Web de Hassiel

Portafolio personal estático construido con HTML, CSS y JavaScript vanilla.

## Estructura

```text
Hassiel-Cv/
├── index.html          # Página de entrada y contenido del portafolio
├── css/
│   └── styles.css      # Estilos y diseño adaptable
├── js/
│   └── script.js       # Interacciones del sitio
├── assets/             # Imágenes, video, fuentes e ícono
├── docs/               # Guías y documentación
│   └── referencia/     # Configuración de referencia y ejemplos
├── tools/              # Utilidades locales
└── netlify.toml        # Configuración de publicación
```

## Ejecutar localmente

Abre `index.html` en un navegador o ejecuta `tools/ABRIR.bat` en Windows. Para usar un servidor local desde esta carpeta:

```bash
python -m http.server 8000
```

Después abre `http://localhost:8000`.

## Despliegue

Netlify publica la carpeta del proyecto, donde está `index.html`. Los recursos se cargan desde `css/`, `js/` y `assets/`.

Las guías de actualización y uso están en `docs/`.
