# 📚 Guía de Actualizaciones y Personalizaciones

Este documento te ayudará a mantener tu CV Web actualizado y personalizado.

---

## 🔄 Actualizaciones Frecuentes

### Cada Mes
- [ ] Revisa la ortografía y gramática
- [ ] Actualiza el estado de proyectos
- [ ] Verifica que los links externos funcionen
- [ ] Revisa la sección de contacto

### Cada Semestre
- [ ] Actualiza el número de semestre
- [ ] Agrega nuevas habilidades aprendidas
- [ ] Actualiza la fecha de graduación si cambió
- [ ] Agrega nuevas experiencias académicas
- [ ] Revisa y actualiza LinkedIn

### Anualmente
- [ ] Revisa todo el contenido
- [ ] Actualiza color scheme si lo deseas
- [ ] Agrega/quita secciones según sea necesario
- [ ] Optimiza imágenes y recursos
- [ ] Verifica SEO y metadata

---

## 📝 Cómo Agregar Experiencia Laboral

### Paso 1: Localiza la sección en HTML
```html
<section id="experiencia" class="experiencia">
```

### Paso 2: Agrega un nuevo timeline-item
```html
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <h3>Tu Puesto</h3>
        <p class="role-highlight">Empresa / Tecnología</p>
        <ul class="experience-list">
            <li>Descripción de responsabilidad 1</li>
            <li>Descripción de responsabilidad 2</li>
            <li>Descripción de responsabilidad 3</li>
        </ul>
    </div>
</div>
```

### Ejemplo: Añadir Internado
```html
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <h3>Internado - Desarrollo Full Stack</h3>
        <p class="role-highlight">TechCompany / Angular y Node.js</p>
        <ul class="experience-list">
            <li>Desarrollé componentes Angular reutilizables</li>
            <li>Creé APIs REST con Node.js y Express</li>
            <li>Implementé autenticación JWT</li>
            <li>Colaboré con equipo de 3 desarrolladores</li>
        </ul>
    </div>
</div>
```

---

## 🎨 Cómo Agregar Proyectos

### Paso 1: Localiza la sección proyectos
```html
<section id="proyectos" class="proyectos">
```

### Paso 2: Reemplaza la sección vacía
```html
<div class="proyectos-container">
    <div class="proyecto-card">
        <div class="proyecto-header">
            <h3>Nombre del Proyecto</h3>
            <p class="proyecto-tech">Tecnologías: Angular, Node.js, MySQL</p>
        </div>
        <p class="proyecto-description">
            Breve descripción del proyecto (1-2 líneas)
        </p>
        <div class="proyecto-features">
            <span class="feature-tag">Responsive</span>
            <span class="feature-tag">API REST</span>
            <span class="feature-tag">Autenticación</span>
        </div>
        <div class="proyecto-links">
            <a href="#" target="_blank" class="btn btn-secondary">
                Ver Proyecto
            </a>
            <a href="#" target="_blank" class="btn btn-secondary">
                Ver Código
            </a>
        </div>
    </div>
</div>
```

### Paso 3: Agrega estilos CSS (si es necesario)
```css
.proyectos-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.proyecto-card {
    background: var(--bg-light);
    padding: 2rem;
    border-radius: 12px;
    box-shadow: var(--shadow);
    transition: var(--transition);
}

.proyecto-card:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-lg);
}

.proyecto-tech {
    color: var(--primary-color);
    font-size: 0.9rem;
    margin: 0.5rem 0;
}

.feature-tag {
    display: inline-block;
    background: var(--primary-light);
    color: var(--primary-color);
    padding: 0.3rem 0.8rem;
    border-radius: 15px;
    font-size: 0.8rem;
    margin: 0.3rem 0.3rem 0.3rem 0;
}

.proyecto-links {
    display: flex;
    gap: 1rem;
    margin-top: 1.5rem;
}
```

---

## 🏆 Cómo Agregar Certificados

### Opción 1: Nueva Sección Dedicada
```html
<section id="certificados" class="certificados">
    <div class="container">
        <h2 class="section-title">Certificados y Cursos</h2>
        
        <div class="certificados-grid">
            <div class="certificado-card">
                <div class="certificado-icon">
                    <i class="fas fa-certificate"></i>
                </div>
                <h3>Angular Advanced</h3>
                <p class="certificado-issuer">Udemy | 2024</p>
                <p class="certificado-description">Curso completo de Angular con TypeScript y RxJS</p>
                <a href="#" target="_blank" class="btn btn-secondary btn-small">Ver Certificado</a>
            </div>
        </div>
    </div>
</section>
```

### Opción 2: Agregar a Perfil
```html
<div class="highlight-card">
    <i class="fas fa-certificate"></i>
    <h3>Certificado en Cybersecurity</h3>
    <p>Coursera | Noviembre 2024</p>
</div>
```

---

## 🎓 Cómo Actualizar Educación

### En la sección Perfil:
```html
<p>
    Soy estudiante de <strong>Ingeniería en Desarrollo de Software y Sistemas 
    Computacionales</strong> cursando el <strong>8vo semestre</strong> 
    (graduación <strong>Junio 2026</strong>).
</p>
```

### En el Hero:
```html
<div class="info-item">
    <span class="info-label">Semestre:</span>
    <span class="info-value">8vo (Junio 2026)</span>
</div>
```

---

## 💻 Cómo Agregar Nueva Habilidad

### En la sección de Habilidades Técnicas:
```html
<div class="skill-category">
    <div class="category-header">
        <i class="fas fa-mobile"></i>
        <h3>Mobile Development</h3>
    </div>
    <div class="skill-items">
        <div class="skill-tag">React Native</div>
        <div class="skill-tag">Flutter</div>
        <div class="skill-tag">Swift</div>
    </div>
</div>
```

### Habilidades Blandas:
```html
<div class="soft-skill-card">
    <div class="skill-icon">
        <i class="fas fa-balance-scale"></i>
    </div>
    <h3>Liderazgo</h3>
    <p>Capacidad para dirigir equipos y tomar decisiones difíciles</p>
</div>
```

---

## 🌍 Cómo Cambiar Información de Contacto

### Email:
1. Busca: `hassiel_am02@outlook.com`
2. Reemplaza en:
   - Links `<a href="mailto:...">`
   - Sección de contacto
   - Footer

### Teléfono:
1. Busca: `477 334 3253`
2. Reemplaza en:
   - Links `<a href="tel:...">`
   - Info boxes
   - Sección de contacto

### LinkedIn:
1. Busca: `https://www.linkedin.com/in/victor-hassiel-avila-monjaraz-014141386/`
2. Reemplaza en todos los botones y links

---

## 🎨 Cómo Cambiar Colores

### Opción 1: Cambiar variables CSS
En `css/styles.css`:
```css
:root {
    --primary-color: #0066cc;           /* Cambiar este color */
    --primary-dark: #004999;
    --primary-light: #e6f0ff;
    --secondary-color: #00a8e8;         /* O este */
    --accent-color: #ffa500;            /* O este */
}
```

### Opción 2: Usar herramienta online
1. Ve a: https://coolors.co/
2. Genera una paleta
3. Copia los códigos HEX
4. Pega en las variables CSS

### Colores Recomendados por Industria:
**Tech**: Azul (#0066cc), Cian (#00a8e8), Negro (#1a1a1a)
**Startup**: Naranja (#ffa500), Verde (#00cc88), Blanco (#ffffff)
**Finanzas**: Verde oscuro (#004d00), Gris (#4a4a4a), Blanco

---

## 📱 Cómo Verificar Responsividad

### Navegadores:
1. Abre DevTools (F12)
2. Click en "Toggle device toolbar"
3. Prueba diferentes tamaños:
   - iPhone 12: 390 x 844
   - iPad: 768 x 1024
   - Desktop: 1920 x 1080

### Dispositivos Reales:
1. Accede a tu CV desde móvil/tablet
2. Prueba todos los botones
3. Verifica que los links funcionen

---

## 🚀 Cómo Hacer que se vea mejor en LinkedIn

### 1. Foto de Perfil
- Usa una profesional
- Fondo limpio y simple
- Viste apropiadamente

### 2. Descripción
Incluye un link a tu CV Web:
```
Ingeniero en Software en formación
Especializado en desarrollo web y redes
🔗 Mi CV Web: [URL]

Disponible para Servicio Social
```

### 3. Experience
Agrega cada proyecto importante con descripción

### 4. Skills
Endosa tus habilidades técnicas

### 5. Recomendaciones
Pide a profesores o compañeros que te recomienden

---

## ✅ Checklist Antes de Compartir

- [ ] Toda la información es correcta
- [ ] No hay faltas de ortografía
- [ ] Todos los links funcionan
- [ ] Se ve bien en móvil
- [ ] Información de contacto está actualizada
- [ ] Foto o avatar actualizado (si aplica)
- [ ] Colores representan tu estilo
- [ ] Animaciones funcionan correctamente
- [ ] No hay errores en la consola (F12)
- [ ] Velocidad de carga es aceptable

---

## 🆘 Solución de Problemas Comunes

### Los cambios no se ven
- Limpia el caché del navegador (Ctrl + Shift + Del)
- Recarga la página (Ctrl + F5)
- Cierra y abre el navegador

### Links internos no funcionan
- Verifica que el `id` existe en el HTML
- Asegúrate que el `href` coincide exactamente
- Ejemplo: `<a href="#perfil">` debe tener `<section id="perfil">`

### Estilos se ven raros
- Verifica que css/styles.css esté linkeado correctamente
- Asegúrate de no tener conflictos de CSS
- Abre DevTools y busca errores (pestaña Console)

### Animaciones no funcionan
- Verifica que js/script.js esté linkeado
- Comprueba que JavaScript está habilitado
- Revisa la consola para errores

---

## 📊 Herramientas Útiles

- **Colores**: https://coolors.co/
- **Iconos**: https://fontawesome.com/
- **Tipografía**: https://fonts.google.com/
- **Optimizador de Imágenes**: https://tinypng.com/
- **SEO**: https://seotoolsforexcel.com/
- **Velocidad**: https://pagespeed.web.dev/
- **Validador HTML**: https://validator.w3.org/

---

## 📖 Recursos de Aprendizaje

- **CSS Tricks**: https://css-tricks.com/
- **MDN Web Docs**: https://developer.mozilla.org/
- **W3Schools**: https://www.w3schools.com/
- **Animaciones**: https://animate.style/

---

## 💡 Ideas para Mejorar

1. **Dark Mode**: Agrega opción de tema oscuro
2. **Blog**: Sección con artículos técnicos
3. **GitHub Integration**: Muestra tus repos
4. **Formulario de Contacto**: Recibe mensajes directamente
5. **PDF Download**: Descarga el CV en PDF
6. **Multi-idioma**: Soporte para inglés
7. **Analytics**: Trackea quién visita
8. **Testimonios**: Videos de recomendaciones
9. **Visitas en Tiempo Real**: Contador de visitantes
10. **Integración con API**: Datos en tiempo real

---

## 📞 Soporte

Si necesitas ayuda con personalizaciones más complejas:
- Consulta la documentación MDN
- Busca en Stack Overflow
- Revisa los comentarios en el código
- Contacta a alguien con experiencia en web

---

**¡Mantén tu CV actualizado y siempre listo para impresionar!** 🚀
