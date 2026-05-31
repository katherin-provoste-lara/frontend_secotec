/**
 * testimoniosCarousel.js – Componente Carrusel de Testimonios
 *
 * Responsivo (móvil / escritorio), con soporte de accesibilidad:
 * - ARIA roles y labels
 * - Pausa automática al focus/hover
 * - Teclado: ArrowLeft / ArrowRight
 */

"use strict";

const TestimoniosCarousel = (function () {

  /**
   * Escapa HTML básico.
   * @param {string} str
   * @returns {string}
   */
  function _sanitize(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Genera el bloque de estrellas en HTML.
   * @param {number} count  - Número de estrellas (1-5)
   * @returns {string}
   */
  function _buildStars(count) {
    const filled  = Math.min(Math.max(parseInt(count) || 5, 1), 5);
    const empty   = 5 - filled;
    const label   = `${filled} de 5 estrellas`;
    let html = `<div class="testimonial-stars mb-2" aria-label="${label}" role="img">`;
    for (let i = 0; i < filled; i++) html += `<i class="bi bi-star-fill" aria-hidden="true"></i>`;
    for (let i = 0; i < empty;  i++) html += `<i class="bi bi-star"      aria-hidden="true"></i>`;
    html += "</div>";
    return html;
  }

  /**
   * Construye un <div class="carousel-item"> a partir de un objeto testimonio.
   * @param {Object}  testimonio
   * @param {boolean} isActive   - true solo para el primer ítem
   * @returns {HTMLElement}
   */
  function _buildSlide(testimonio, isActive) {
    const item = document.createElement("div");
    item.className = "carousel-item" + (isActive ? " active" : "");
    item.setAttribute("role", "group");
    item.setAttribute("aria-roledescription", "diapositiva");
    item.setAttribute("aria-label", `Testimonio de ${_sanitize(testimonio.autor)}`);

    item.innerHTML = `
      <div class="testimonial-slide">
        <figure class="testimonial-card" role="figure"
                aria-label="Testimonio de ${_sanitize(testimonio.autor)}, ${_sanitize(testimonio.empresa)}">
          ${_buildStars(testimonio.estrellas)}
          <blockquote class="testimonial-text mb-3">
            <p>"${_sanitize(testimonio.texto)}"</p>
          </blockquote>
          <figcaption>
            <p class="testimonial-author mb-0">${_sanitize(testimonio.autor)}</p>
            <p class="testimonial-role">
              ${_sanitize(testimonio.cargo)} · ${_sanitize(testimonio.empresa)}
            </p>
          </figcaption>
        </figure>
      </div>
    `;
    return item;
  }

  /**
   * Construye un botón indicador para el carrusel.
   * @param {number}  index
   * @param {boolean} isActive
   * @param {string}  autor
   * @returns {HTMLElement}
   */
  function _buildIndicator(index, isActive, autor) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("data-bs-target", "#testimoniosCarousel");
    btn.setAttribute("data-bs-slide-to", index.toString());
    btn.setAttribute("aria-label", `Ir al testimonio de ${autor}`);
    if (isActive) {
      btn.classList.add("active");
      btn.setAttribute("aria-current", "true");
    }
    return btn;
  }

  /**
   * Renderiza todos los testimonios en el carrusel Bootstrap.
   * @param {Array} testimonios
   */
  function render(testimonios) {
    const inner      = document.getElementById("testimonios-inner");
    const indicators = document.getElementById("testimonios-indicators");
    if (!inner || !indicators) return;

    inner.innerHTML      = "";
    indicators.innerHTML = "";

    testimonios.forEach(function (t, i) {
      inner.appendChild(_buildSlide(t, i === 0));
      indicators.appendChild(_buildIndicator(i, i === 0, t.autor));
    });

    /* Accesibilidad: pausar en hover y focus */
    const carouselEl = document.getElementById("testimoniosCarousel");
    if (!carouselEl) return;

    const bsCarousel = bootstrap.Carousel.getOrCreateInstance(carouselEl, {
      interval: 5000,
      pause: "hover",
      wrap: true
    });

    /* Teclado: flechas ← → */
    carouselEl.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft")  { bsCarousel.prev(); e.preventDefault(); }
      if (e.key === "ArrowRight") { bsCarousel.next(); e.preventDefault(); }
    });

    /* Pausar cuando algún elemento interior recibe foco */
    carouselEl.addEventListener("focusin",  function () { bsCarousel.pause(); });
    carouselEl.addEventListener("focusout", function () { bsCarousel.cycle(); });
  }

  return { render };
})();
