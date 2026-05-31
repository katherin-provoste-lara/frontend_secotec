# Centro de Negocios Santiago – SERCOTEC
## Landing Page · Evaluación Sumativa U3 · Desarrollo Frontend

---

## Descripción
La landing page incluye componentes reutilizables, consumo dinámico de datos (CMS/API), accesibilidad WCAG 2.1, formulario seguro anti-bot y optimización de rendimiento.

---

## Estructura del proyecto

```
sercotec/
├── index.html                   # Página principal
├── css/
│   └── styles.css               # Estilos personalizados (Bootstrap como base)
├── js/
│   ├── data.js                  # Capa de datos / CMS simulado (reemplazable por API real)
│   ├── serviceCard.js           # Componente tarjeta de servicio reutilizable
│   ├── testimoniosCarousel.js   # Componente carrusel de testimonios
│   ├── faq.js                   # Componente FAQ dinámico
│   ├── contactForm.js           # Formulario de contacto con seguridad
│   └── app.js                   # Orquestador principal
├── img/
│   └── logo.png                 # Logo SERCOTEC
├── guia-buenas-practicas.md     # Guía de buenas prácticas del proyecto
└── README.md
```

---

## Instalación y uso

### Opción 1: Servidor local recomendado

```bash
# Clonar el repositorio
git clone https://github.com/TU-USUARIO/sercotec-landing.git
cd sercotec-landing

# Iniciar servidor local (Node.js requerido)
npx serve .
```

Luego abrir `http://localhost:3000` en el navegador.

### Opción 2: Abrir directamente

Abrir `index.html` directamente en el navegador (Chrome, Edge o Firefox recomendados).

---

## Componentes desarrollados

### `ServiceCard` · `js/serviceCard.js`
Tarjeta de servicio reutilizable. Incluye imagen/ícono, título, descripción y botón "Contáctanos" que pre-rellena el formulario de contacto.

```javascript
// Crear una tarjeta individual
const card = ServiceCard.create({
  id:          'marketing-digital',
  title:       'Marketing Digital',
  description: 'Estrategias de marketing digital para tu empresa.',
  icon:        'bi-megaphone',
  image:       'img/marketing.jpg'  // Opcional; si está vacío, usa el ícono
});
document.getElementById('servicios-grid').appendChild(card);

// Renderizar un array completo
ServiceCard.renderAll(arrayDeServicios, document.getElementById('servicios-grid'));
```

---

### `TestimoniosCarousel` · `js/testimoniosCarousel.js`
Carrusel responsivo de testimonios. Soporta móvil y escritorio, con navegación por teclado (←/→) y pausa en foco.

```javascript
TestimoniosCarousel.render([
  {
    id:       1,
    texto:    'Excelente apoyo del Centro de Negocios.',
    autor:    'María González',
    empresa:  'Artesanías MG',
    cargo:    'Fundadora',
    estrellas: 5
  }
]);
```

---

### `FaqComponent` · `js/faq.js`
Acordeón FAQ generado dinámicamente desde un array de datos o API.

```javascript
FaqComponent.render([
  {
    id:       'faq-1',
    pregunta: '¿Quiénes pueden acceder a los servicios?',
    respuesta: 'Las micro, pequeñas y medianas empresas de la RM.'
  }
]);
```

---

### Formulario de contacto · `js/contactForm.js`
Formulario con:
- Validación HTML5 + JavaScript en tiempo real
- Honeypot anti-bot
- Rate limiting (30 segundos entre envíos)
- Sanitización XSS de datos
- Feedback accesible con `aria-live`

---

## Reemplazar el CMS simulado por una API real

En `js/data.js`, las funciones `fetchServicios()`, `fetchTestimonios()` y `fetchFaq()` simulan llamadas a una API. Para conectar con un backend real o Postman:

```javascript
// Antes (simulado):
function fetchServicios() {
  return new Promise((resolve) => { setTimeout(() => resolve(SERVICIOS_DATA), 400); });
}

// Después (API real):
function fetchServicios() {
  return fetch('https://tu-api.cl/api/v1/servicios')
    .then(r => r.json());
}
```

---

## Ramas del repositorio

| Rama | Descripción |
|------|-------------|
| `main` | Código de producción estable |
| `develop` | Integración de funcionalidades |
| `feature/tarjeta-servicio` | Componente ServiceCard |
| `feature/carrusel-testimonios` | Componente TestimoniosCarousel |
| `feature/formulario-contacto` | Formulario seguro |
| `feature/faq-dinamico` | Componente FAQ |

---

## Tecnologías

- Bootstrap 5.3.3
- Bootstrap Icons 1.11.3
- JavaScript ES6
- Google Fonts
---
