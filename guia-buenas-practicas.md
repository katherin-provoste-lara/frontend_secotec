# Guía de Buenas Prácticas – Desarrollo Frontend con Bootstrap 5 + JavaScript
### Centro de Negocios Santiago · SERCOTEC
**Proyecto:** Landing Page Corporativa  
**Versión:** 1.0  
**Fecha:** 2026  

---

## Índice

1. [Estructura de archivos y directorios](#1-estructura-de-archivos-y-directorios)  
2. [Convenciones de nomenclatura](#2-convenciones-de-nomenclatura)  
3. [Uso de variables CSS](#3-uso-de-variables-css)  
4. [Componentes Bootstrap – Buenas prácticas](#4-componentes-bootstrap--buenas-prácticas)  
5. [JavaScript – Estilo y patrones](#5-javascript--estilo-y-patrones)  
6. [Accesibilidad (WCAG 2.1)](#6-accesibilidad-wcag-21)  
7. [Usabilidad y diseño centrado en el usuario](#7-usabilidad-y-diseño-centrado-en-el-usuario)  
8. [Seguridad frontend](#8-seguridad-frontend)  
9. [Optimización de rendimiento](#9-optimización-de-rendimiento)  
10. [Control de versiones (Git)](#10-control-de-versiones-git)  

---

## 1. Estructura de archivos y directorios

Una estructura coherente facilita el mantenimiento y la incorporación de nuevos desarrolladores al equipo.

```
proyecto/
├── index.html                  # Punto de entrada único
├── css/
│   └── styles.css              # Estilos personalizados (no modificar Bootstrap directamente)
├── js/
│   ├── data.js                 # Capa de datos / CMS simulado
│   ├── serviceCard.js          # Componente Tarjeta de Servicio
│   ├── testimoniosCarousel.js  # Componente Carrusel
│   ├── faq.js                  # Componente FAQ
│   ├── contactForm.js          # Lógica del formulario
│   └── app.js                  # Orquestador principal
├── img/
│   ├── logo.png
│   └── [otras imágenes]
└── README.md
```

**Reglas:**
- Un archivo por componente o módulo lógico.
- `app.js` solo orquesta; la lógica específica va en su propio archivo.
- Nunca modificar los archivos de Bootstrap directamente; usar CSS/JS personalizado.
- Las imágenes deben estar comprimidas antes de añadirse al repositorio (ver sección 9).

---

## 2. Convenciones de nomenclatura

### HTML – IDs y clases personalizadas

Usar el prefijo `sn-` (sigla del proyecto: **S**ercotec **N**egocios) para todas las clases propias y evitar colisiones con Bootstrap.

```html
<!-- Correcto -->
<nav class="sn-navbar">
<section class="sn-section-dark">
<div class="sn-card">

<!-- Incorrecto: sin prefijo, puede colisionar -->
<nav class="navbar-custom">
<div class="card-dark">
```

Los IDs deben ser únicos y descriptivos. Usar `kebab-case`:

```html
<!-- CORRECTO -->
<section id="servicios-grid">
<div id="form-success">

<!-- INCORRECTO -->
<section id="serviciosGrid">
<div id="FormSuccess">
```

### CSS – Metodología BEM adaptada a Bootstrap

Para componentes propios, aplicar BEM (Bloque__Elemento--Modificador):

```css
/* Bloque */
.service-card { }

/* Elemento */
.service-card__title { }
.service-card__body  { }
.service-card__btn   { }

/* Modificador */
.stat-card--accent   { }
.section-label--light { }
```

### JavaScript – Variables y funciones

- Variables locales: `camelCase`
- Constantes globales: `UPPER_SNAKE_CASE`
- Funciones: `camelCase` con verbos descriptivos (`renderAll`, `fetchServicios`, `buildSlide`)
- Módulos IIFE: nombre `PascalCase` (`ServiceCard`, `FaqComponent`)

```javascript
// Correcto
const RATE_LIMIT_MS = 30000;
function fetchServicios() { ... }
const ServiceCard = (function() { ... })();

// Incorrecto
var rateLimit = 30000;
function getData() { ... }
var sc = (function() { ... })();
```

---

## 3. Uso de variables CSS

Centralizar todos los valores de diseño en `:root` dentro de `styles.css`. Esto garantiza consistencia y facilita cambios globales de marca.

```css
:root {
  /* Colores de marca */
  --sn-primary:    #003d7a;
  --sn-primary-lt: #1a5fa8;
  --sn-accent:     #e8a020;
  --sn-dark:       #0d1b2e;

  /* Tipografía */
  --font-head: 'Montserrat', sans-serif;
  --font-body: 'Open Sans', sans-serif;

  /* Espaciado y bordes */
  --sn-radius:    12px;
  --sn-radius-lg: 20px;
  --sn-shadow:    0 4px 24px rgba(0,61,122,.10);

  /* Transiciones */
  --sn-transition: .25s ease;
}
```

**Ejemplo de uso correcto:**

```css
/* Usar siempre la variable */
.sn-card { border-radius: var(--sn-radius); box-shadow: var(--sn-shadow); }

/* Nunca hardcodear el valor si ya existe como variable */
.sn-card { border-radius: 12px; box-shadow: 0 4px 24px rgba(0,61,122,.10); }
```

**Regla:** si un valor de diseño aparece más de una vez, conviértelo en variable CSS.

---

## 4. Componentes Bootstrap – Buenas prácticas

### 4.1 No sobrescribir Bootstrap con `!important` en exceso

```css
/* Incrementar especificidad de forma natural */
.sn-navbar .nav-link { color: rgba(255,255,255,.80); }

/* Solo usar !important cuando sea estrictamente necesario */
.nav-link { color: white !important; }
```

### 4.2 Usar las utilidades de Bootstrap antes de escribir CSS propio

```html
<!-- Usar utilidades Bootstrap (d-flex, gap-3, mt-4, etc.) -->
<div class="d-flex flex-wrap gap-3 mt-4">

<!-- No crear clases propias para lo que Bootstrap ya resuelve -->
<div class="my-flex-container">
```

### 4.3 Inicializar componentes JS de Bootstrap correctamente

```javascript
// Usar la API de Bootstrap en vez de jQuery o manipulación directa
const bsCarousel = bootstrap.Carousel.getOrCreateInstance(carouselEl, {
  interval: 5000,
  pause: 'hover'
});

// No acceder al DOM interno de Bootstrap
document.querySelector('.carousel-item').style.display = 'block';
```

### 4.4 Formularios: siempre usar `novalidate` + validación propia

Bootstrap requiere `novalidate` para mostrar sus estilos de validación. Combínalo con validación JS:

```html
<form id="miFormulario" novalidate>
  <input type="email" class="form-control" required />
</form>
```

```javascript
form.addEventListener('submit', function(e) {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }
  // Procesar envío
});
```

### 4.5 Carrusel: accesibilidad obligatoria

Siempre incluir `aria-label` en el carrusel y en cada `carousel-item`:

```html
<div id="miCarousel" class="carousel" aria-label="Nombre descriptivo">
  <div class="carousel-item" role="group" aria-roledescription="diapositiva"
       aria-label="1 de 4">
  </div>
</div>
```

---

## 5. JavaScript – Estilo y patrones

### 5.1 Usar `"use strict"` en todos los archivos

```javascript
"use strict";
// Código del módulo
```

### 5.2 Módulo IIFE para encapsular lógica de componentes

Evita contaminar el scope global y permite exponer solo lo necesario:

```javascript
"use strict";

const MiComponente = (function () {

  // Función privada (no accesible desde fuera)
  function _ayudante(dato) {
    return dato.trim();
  }

  // Función pública
  function render(datos) {
    datos.forEach(function(d) {
      console.log(_ayudante(d));
    });
  }

  return { render }; // Solo se expone render
})();

// Uso:
MiComponente.render(['dato 1', ' dato 2 ']);
```

### 5.3 Manejar siempre los errores de Promesas

```javascript
// CORRECTO
fetchServicios()
  .then(function(data) { renderServicios(data); })
  .catch(function(err) { console.error('Error:', err); mostrarError(); })
  .finally(function()  { ocultarSpinner(); });

// NO: Promesa sin .catch() – errores silenciados
fetchServicios().then(function(data) { renderServicios(data); });
```

### 5.4 Validar existencia de elementos DOM antes de usarlos

```javascript
// CORRECTO
const grid = document.getElementById('servicios-grid');
if (!grid) return; // Salida temprana si no existe

// INCORRECTO: Error en tiempo de ejecución si el elemento no está
document.getElementById('servicios-grid').innerHTML = '';
```

### 5.5 Sanitizar siempre los datos antes de insertarlos en el DOM

```javascript
function sanitize(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Datos del servidor siempre sanitizados
elemento.innerHTML = `<h3>${sanitize(dato.titulo)}</h3>`;

// INCORRECTO: Riesgo de XSS
elemento.innerHTML = `<h3>${dato.titulo}</h3>`;
```

### 5.6 Usar `const` y `let`; nunca `var`

```javascript
// CORRECTO
const MAX_ITEMS = 8;
let contador = 0;

// INCORRECTO
var MAX_ITEMS = 8;
var contador  = 0;
```

---

## 6. Accesibilidad (WCAG 2.1)

### 6.1 Atributos ARIA obligatorios

| Elemento              | Atributo requerido                              |
|-----------------------|-------------------------------------------------|
| `<img>`               | `alt` descriptivo (vacío si es decorativa)      |
| `<button>` con ícono  | `aria-label` o texto visible                    |
| Modales / carruseles  | `aria-label` y `role` apropiado                 |
| Formularios           | `<label>` asociado a cada `<input>` con `for`   |
| Secciones de página   | `aria-labelledby` apuntando al `<h2>` de la sección |
| Listas de contenido   | `role="list"` en el padre, `role="listitem"` en hijos |
| Mensajes de estado    | `aria-live="polite"` para actualizaciones dinámicas |

### 6.2 Contraste de colores

- **Texto normal:** ratio mínimo 4.5:1 (AA)
- **Texto grande (≥18pt o 14pt negrita):** ratio mínimo 3:1

Herramienta recomendada: [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

### 6.3 Navegación por teclado

Todos los elementos interactivos deben ser alcanzables y operables con teclado:

```javascript
// Añadir soporte de teclado a componentes personalizados
carouselEl.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowLeft')  { bsCarousel.prev(); e.preventDefault(); }
  if (e.key === 'ArrowRight') { bsCarousel.next(); e.preventDefault(); }
});
```

### 6.4 Focus visible

Nunca eliminar el outline de foco sin reemplazarlo:

```css
/* Focus visible personalizado */
:focus-visible {
  outline: 3px solid var(--sn-accent);
  outline-offset: 3px;
}

/* Nunca hacer esto */
* { outline: none; }
```

### 6.5 Texto alternativo en imágenes

```html
<!-- Imagen informativa -->
<img src="img/equipo.jpg" alt="Equipo de asesores del Centro de Negocios Santiago" />

<!-- Imagen decorativa -->
<img src="img/patron.svg" alt="" aria-hidden="true" />

<!-- INCORRECTO: Alt ausente o genérico -->
<img src="img/equipo.jpg" />
<img src="img/equipo.jpg" alt="imagen" />
```

---

## 7. Usabilidad y diseño centrado en el usuario

### 7.1 Feedback inmediato en formularios

El usuario debe saber en tiempo real si su entrada es correcta:

```javascript
// Validar al perder el foco, no solo al enviar
input.addEventListener('blur', function() { validateField(input); });
```

### 7.2 Estados de carga explícitos

Siempre mostrar que algo está cargando cuando hay operaciones asíncronas:

```html
<div id="servicios-loading" aria-live="polite" aria-label="Cargando servicios">
  <div class="spinner-border" role="status">
    <span class="visually-hidden">Cargando…</span>
  </div>
</div>
```

### 7.3 Responsive por defecto

Usar el sistema de grillas de Bootstrap correctamente. Siempre diseñar **mobile-first**:

```html
<!-- Mobile-first: base 12/12 columnas, luego escalando -->
<div class="col-12 col-sm-6 col-lg-3">
```

### 7.4 Botones: tamaño mínimo táctil

El área clickeable de cualquier elemento interactivo debe ser de al menos **44×44 px** (WCAG 2.5.5).

### 7.5 Mensajes de error descriptivos

```html
<!-- Mensaje específico -->
<div class="invalid-feedback">Ingresa un correo válido, por ejemplo: nombre@empresa.cl</div>

<!-- INCORRECTO: Mensaje genérico -->
<div class="invalid-feedback">Campo inválido</div>
```

---

## 8. Seguridad frontend

### 8.1 Sanitización de datos (XSS)

Todo dato proveniente de una API, formulario o URL debe sanitizarse antes de insertarse en el DOM.

### 8.2 Honeypot anti-bot

Incluir un campo oculto en todos los formularios. Los bots automáticos lo rellenan; los humanos no:

```html
<!-- Campo honeypot: invisible para humanos -->
<div style="position:absolute;left:-9999px;opacity:0;" aria-hidden="true">
  <input type="text" name="website" tabindex="-1" autocomplete="off" />
</div>
```

```javascript
// Verificar antes de procesar el formulario
const honeypot = document.getElementById('website');
if (honeypot && honeypot.value.trim() !== '') return; // Es un bot
```

### 8.3 Rate limiting del lado cliente

Evitar envíos repetitivos en corto tiempo:

```javascript
const RATE_LIMIT_MS = 30000; // 30 segundos
let lastSubmit = 0;

form.addEventListener('submit', function(e) {
  const now = Date.now();
  if (now - lastSubmit < RATE_LIMIT_MS) { return; }
  lastSubmit = now;
  // ...
});
```

### 8.4 No exponer información sensible en el cliente

```javascript
// Nunca guardar tokens o credenciales en JS del cliente
const API_KEY = 'sk-abc123'; // Visible en el navegador

// Usar variables de entorno del servidor; el cliente nunca ve la key
fetch('/api/endpoint'); // El servidor agrega la autenticación
```

### 8.5 Validación del lado cliente ≠ Validación del lado servidor

La validación JS es solo UX. El servidor SIEMPRE debe revalidar los datos recibidos.

---

## 9. Optimización de rendimiento

### 9.1 Imágenes

- **Comprimir** antes de incluir en el proyecto: usar [Squoosh](https://squoosh.app/) o `sharp` en el proceso de build.
- Formato recomendado: **WebP** (fallback a JPG/PNG).
- Siempre especificar `width` y `height` para evitar Layout Shift (CLS).
- Usar `loading="lazy"` en imágenes fuera del viewport.

```html
<!-- CORRECTO -->
<img src="img/servicio.webp" alt="Descripción"
     width="600" height="400" loading="lazy" />
```

### 9.2 Cargar scripts al final del `<body>`

```html
<!-- CORRECTO -->
<body>
  <!-- Contenido HTML -->
  <script src="js/app.js"></script>
</body>
```

### 9.3 Usar CDN para librerías externas

Aprovechar el caché del navegador y reducir la carga del servidor propio:

```html
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
```

### 9.4 IntersectionObserver para animaciones

Animar solo los elementos visibles, evitando trabajo innecesario del navegador:

```javascript
const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // Dejar de observar tras activar
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in-up').forEach(function(el) {
  observer.observe(el);
});
```

### 9.5 Usar `passive: true` en scroll listeners

```javascript
window.addEventListener('scroll', handler, { passive: true }); // CORRECTO
window.addEventListener('scroll', handler);                      // INCORRECTO: bloquea el hilo principal
```

---

## 10. Control de versiones (Git)

### 10.1 Estructura del repositorio

```
Repositorio GitHub público
├── main          ← Código de producción estable
├── develop       ← Integración de features
└── feature/      ← 
    ├── feature/tarjeta-servicio
    ├── feature/carrusel-testimonios
    ├── feature/formulario-contacto
    └── feature/faq-dinamico
```

### 10.2 Convención de commits (Conventional Commits)

```
tipo(ámbito): descripción corta en español

Ejemplos:
feat(servicios): agregar componente tarjeta de servicio reutilizable
fix(formulario): corregir validación de campo email
style(css): ajustar padding del navbar en mobile
docs(readme): añadir instrucciones de instalación
refactor(app): extraer función fetchServicios a data.js
chore(deps): actualizar Bootstrap a 5.3.3
```

**Tipos válidos:** `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

### 10.3 Flujo de trabajo

```bash
# 1. Crear rama desde develop
git checkout develop
git pull origin develop
git checkout -b feature/nombre-funcionalidad

# 2. Desarrollar y hacer commits descriptivos
git add .
git commit -m "feat(carousel): implementar carrusel de testimonios accesible"

# 3. Push y abrir Pull Request hacia develop
git push origin feature/nombre-funcionalidad
# → Abrir PR en GitHub, asignar revisores

# 4. Code review y merge
# 5. Eliminar rama tras merge
git branch -d feature/nombre-funcionalidad
```

## Instalación
1. Clonar el repositorio: `git clone https://github.com/usuario/repo.git`
2. Abrir `index.html` en el navegador o usar un servidor local:
   `npx serve .`

## Componentes desarrollados
- **ServiceCard** – Tarjeta de servicio reutilizable (`js/serviceCard.js`)
- **TestimoniosCarousel** – Carrusel responsivo (`js/testimoniosCarousel.js`)
- **FaqComponent** – Acordeón FAQ dinámico (`js/faq.js`)

## Ejemplo de uso – ServiceCard
\`\`\`javascript
const card = ServiceCard.create({
  id: 'marketing-digital',
  title: 'Marketing Digital',
  description: 'Descripción del servicio...',
  icon: 'bi-megaphone',
  image: ''
});
document.getElementById('servicios-grid').appendChild(card);
\`\`\`
```

---