# 🎓 Curriculum Vitae Web - Víctor Hassiel Ávila Monjaraz

**Versión 1.0** | Ingeniero en Software en Formación | Servicio Social 2025

---

## 📋 Descripción General

Este es un **Curriculum Vitae Web altamente visual, moderno y profesional** diseñado para presentar el perfil de un estudiante de Ingeniería en Software y Sistemas Computacionales de manera atractiva a reclutadores y empresas de tecnología.

El sitio transmite:
- ✅ Perfil técnico en programación y redes
- ✅ Capacidad de aprendizaje continuo
- ✅ Experiencia práctica y académica
- ✅ Profesionalismo y orden
- ✅ Alto potencial como programador junior / ingeniero en formación

---

## 🚀 Características Principales

### 1️⃣ **Diseño Moderno y Responsivo**
- Interfaz limpia y profesional
- Totalmente responsive (desktop, tablet, móvil)
- Paleta de colores sobria y tecnológica
- Tipografía clara y legible

### 2️⃣ **Secciones Optimizadas**
- **Hero Section**: Presentación destacada con información clave
- **Perfil Profesional**: Breve descripción y aptitudes
- **Habilidades Técnicas**: Categorización visual de skills
- **Redes y Sistemas**: Sección destacada con diferenciador
- **Experiencia Laboral**: Timeline visual
- **Proyectos**: Sección preparada para actualizaciones
- **Habilidades Blandas**: Presentación atractiva de soft skills
- **Llamado a la Acción**: CTA clara y visible
- **Contacto**: Múltiples formas de comunicación

### 3️⃣ **Animaciones y Efectos**
- Animaciones suaves de entrada (fade-in, slide)
- Efectos hover en elementos interactivos
- Tarjetas flotantes en el hero
- Scroll reveal para elementos
- Indicador de scroll animado
- Transiciones suaves y fluidas

### 4️⃣ **Información Incluida**
- **Nombre**: Víctor Hassiel Ávila Monjaraz
- **Carrera**: Ingeniería en Desarrollo de Software y Sistemas Computacionales
- **Semestre**: 7mo (Diciembre 2026)
- **Ubicación**: León, Guanajuato
- **Contacto**: 
  - Teléfono: 477 334 3253
  - Correo: hassiel_am02@outlook.com
  - LinkedIn: https://www.linkedin.com/in/hassiel-monjaraz-3195142b3/

---

## 🛠️ Stack Tecnológico

```
Frontend:
├── HTML5 (Estructura semántica)
├── CSS3 (Diseño responsive, animaciones, gradientes)
└── JavaScript Vanilla (Interactividad, eventos, scroll reveal)

Librerías Externas:
└── Font Awesome 6.4.0 (Iconografía)
```

---

## 📁 Estructura de Archivos

```
CurriculumWeb/
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos CSS (responsivo + animaciones)
├── script.js           # Funcionalidad JavaScript
└── README.md           # Este archivo
```

---

## 🎨 Diseño y Colores

### Paleta Principal
```css
--primary-color: #0066cc        /* Azul profesional */
--primary-dark: #004999         /* Azul oscuro */
--primary-light: #e6f0ff        /* Azul claro */
--secondary-color: #00a8e8      /* Cian */
--accent-color: #ffa500         /* Naranja */
```

### Tonos Adicionales
- Gris oscuro: #1a1a1a (textos)
- Gris claro: #4a4a4a (textos secundarios)
- Fondo claro: #f8f9fa
- Blanco: #ffffff

---

## 📱 Características Responsive

### Breakpoints
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Móvil**: < 768px
- **Móvil pequeño**: < 600px

### Adaptaciones
- Menú hamburguesa en móvil
- Grid adaptativo
- Ocultar elementos complejos en móvil
- Botones full-width en pequeñas pantallas
- Tipografía escalable

---

## ✨ Funcionalidades JavaScript

### 1. Menú Responsivo
- Toggle del menú hamburguesa
- Cierre automático al seleccionar link
- Indicador visual

### 2. Scroll Reveal
- Animación de elementos al entrar en viewport
- Usando IntersectionObserver API
- Efecto fade-in + translateY

### 3. Smooth Scroll
- Navegación suave entre secciones
- Links internos (#id)

### 4. Efectos de Scroll
- Navbar sombra dinámica
- Parallax en hero (opcional)

### 5. Detección de Dispositivo
- Desactiva animaciones complejas en móvil
- Optimización de rendimiento

---

## 🚀 Cómo Usar

### 1. Abrir en Navegador
```bash
# Simplemente abre el archivo index.html en tu navegador
# O usa un servidor local
```

### 2. Con Python (Servidor Local)
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Luego abre: http://localhost:8000
```

### 3. Con Node.js (http-server)
```bash
npm install -g http-server
http-server

# Luego abre: http://localhost:8080
```

### 4. Con Visual Studio Code
```bash
# Instala la extensión "Live Server"
# Click derecho en index.html > Open with Live Server
```

---

## ✏️ Cómo Personalizar

### 1. Cambiar Información Personal
Edita el archivo `index.html`:
```html
<h1>Tu Nombre Aquí</h1>
<p class="hero-subtitle">Tu Título Aquí</p>
<!-- Busca y reemplaza toda la información personal -->
```

### 2. Actualizar Habilidades
En la sección `#habilidades`:
```html
<div class="skill-tag">Mi Nueva Habilidad</div>
```

### 3. Agregar Experiencia
En la sección `#experiencia`:
```html
<div class="timeline-item">
    <h3>Tu Experiencia</h3>
    <!-- Agrega tu información -->
</div>
```

### 4. Cambiar Colores
En `styles.css`, modifica las variables CSS:
```css
:root {
    --primary-color: #TU_COLOR;
    --secondary-color: #TU_COLOR;
    /* ... etc */
}
```

### 5. Agregar/Quitar Proyectos
Reemplaza la sección vacía con tus proyectos:
```html
<div class="proyecto-card">
    <h3>Mi Proyecto</h3>
    <!-- Detalles del proyecto -->
</div>
```

---

## 🌐 Desplegar en Internet

### Opción 1: GitHub Pages
```bash
1. Crea un repositorio: username.github.io
2. Sube los archivos
3. Tu sitio estará en: https://username.github.io
```

### Opción 2: Netlify
```bash
1. Arrastra la carpeta a netlify.com
2. ¡Automáticamente deployado!
3. Obtén un dominio gratis
```

### Opción 3: Vercel
```bash
1. Conecta tu repositorio de GitHub
2. Deploy automático
3. URL automática
```

### Opción 4: Hosting Tradicional
```bash
1. Compra hosting (GoDaddy, Bluehost, etc.)
2. Sube via FTP
3. Configura dominio
```

---

## 📊 SEO y Metadata

El sitio incluye:
- ✅ Meta tags apropiados
- ✅ Semantic HTML5
- ✅ Responsive meta viewport
- ✅ Título descriptivo
- ✅ Descripción clara
- ✅ Estructura de heading lógica

### Para mejorar SEO:
1. Agrega Google Analytics
2. Genera sitemap.xml
3. Agrega robots.txt
4. Optimiza imágenes
5. Mejora Core Web Vitals

---

## 🔍 Navegación

**Menú Principal:**
- Inicio
- Perfil
- Habilidades
- Redes & Sistemas
- Experiencia
- Contacto

**Botones de Contacto:**
- Teléfono
- Correo
- LinkedIn

---

## 📈 Estadísticas y Tracking

El sitio incluye funciones para rastrear:
- Clics en botones de contacto
- Navegación entre secciones
- Integrables con Google Analytics

---

## ⚡ Optimización de Rendimiento

- ✅ CSS minificado y organizado
- ✅ JavaScript modular
- ✅ Lazy loading para imágenes
- ✅ Animaciones optimizadas
- ✅ Detección de dispositivo móvil
- ✅ Minimal external dependencies

---

## 🐛 Solución de Problemas

### Los links no funcionan
- Verifica que los `id` en HTML coincidan con los `href` en links

### Las animaciones son lentas
- Verifica el rendimiento del navegador
- Disminuye la cantidad de animaciones simultáneas

### Responsive no funciona
- Verifica el meta viewport en el `<head>`
- Abre DevTools (F12) y verifica media queries

### Font Awesome no carga
- Verifica tu conexión a internet
- Revisa la URL de CDN en el HTML

---

## 📝 Notas Importantes

1. **Seguridad**: No incluyas contraseñas ni datos sensibles
2. **Contacto**: Verifica que teléfono y email sean correctos
3. **Links Externos**: Regularmente verifica que los links externos sigan activos
4. **Actualizaciones**: Mantén el CV actualizado con nuevas experiencias
5. **Backup**: Guarda copias de respaldo regularmente

---

## 🎯 Próximas Mejoras Sugeridas

- [ ] Agregar formulario de contacto funcional
- [ ] Integrar Google Analytics
- [ ] Agregar certificados/diplomas
- [ ] Sección de blog/artículos
- [ ] Integración con GitHub API (mostrar repos)
- [ ] Dark mode toggle
- [ ] Multi-idioma (ES/EN)
- [ ] Descargar CV en PDF
- [ ] Integración con email service
- [ ] Testimonios/referencias

---

## 📞 Contacto del Propietario

**Víctor Hassiel Ávila Monjaraz**
- 📍 León, Guanajuato (37109)
- 📱 477 334 3253
- 📧 hassiel_am02@outlook.com
- 🔗 LinkedIn: https://www.linkedin.com/in/hassiel-monjaraz-3195142b3/

---

## 📄 Licencia

Este proyecto es de uso personal. Siéntete libre de modificarlo y personalizarlo según tus necesidades.

---

## ✅ Checklist de Lanzamiento

Antes de mostrar a reclutadores:

- [ ] Revisa toda la información es correcta
- [ ] Prueba todos los links de contacto
- [ ] Verifica en móvil (iOS y Android)
- [ ] Prueba en diferentes navegadores
- [ ] Verifica velocidad de carga
- [ ] Comprueba ortografía y gramática
- [ ] Actualiza LinkedIn con el link del CV web
- [ ] Prueba desde diferentes ubicaciones geográficas
- [ ] Verifica que los botones redirigen correctamente
- [ ] Realiza una última revisión visual

---

## 🚀 ¡Listo para Impresionar!

Este CV Web está diseñado para:
- ✨ Destacar entre otros candidatos
- 📈 Mostrar profesionalismo y orden
- 💻 Demostrar conocimientos técnicos
- 🎯 Transmitir potencial de crecimiento
- 🤝 Facilitar contacto con reclutadores

**¡Mucho éxito en tu búsqueda de Servicio Social!**

---

*Última actualización: Diciembre 2025*
