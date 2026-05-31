/**
 * faq.js – Componente FAQ dinámico
 *
 * Consume los datos desde fetchFaq() (data.js) y genera el acordeón Bootstrap.
 * Accesible: cada panel sigue el patrón ARIA disclosure/accordion.
 */

"use strict";

const FaqComponent = (function () {

  /**
   * Escapa HTML básico.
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
   * Genera un ítem del acordeón a partir de un objeto pregunta.
   * @param {Object}  faq
   * @param {number}  index    - 0-based
   * @returns {HTMLElement}
   */
  function _buildItem(faq, index) {
    const item = document.createElement("div");
    item.className = "accordion-item";

    const headingId = `faq-heading-${faq.id}`;
    const bodyId    = `faq-body-${faq.id}`;

    item.innerHTML = `
      <h3 class="accordion-header" id="${headingId}">
        <button class="accordion-button ${index !== 0 ? "collapsed" : ""}"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#${bodyId}"
                aria-expanded="${index === 0 ? "true" : "false"}"
                aria-controls="${bodyId}">
          ${_sanitize(faq.pregunta)}
        </button>
      </h3>
      <div id="${bodyId}"
           class="accordion-collapse collapse ${index === 0 ? "show" : ""}"
           aria-labelledby="${headingId}"
           data-bs-parent="#faqAccordion">
        <div class="accordion-body">
          ${_sanitize(faq.respuesta)}
        </div>
      </div>
    `;
    return item;
  }

  /**
   * Renderiza todas las preguntas en el acordeón.
   * @param {Array} faqList
   */
  function render(faqList) {
    const accordion = document.getElementById("faqAccordion");
    const loading   = document.getElementById("faq-loading");
    if (!accordion) return;

    accordion.innerHTML = "";
    faqList.forEach(function (item, i) {
      accordion.appendChild(_buildItem(item, i));
    });

    if (loading) loading.classList.add("d-none");

    /* Animación fade-in */
    const items = accordion.querySelectorAll(".accordion-item");
    items.forEach(function (el, i) {
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
      el.style.transition = "opacity .4s ease, transform .4s ease";
      setTimeout(function () {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, i * 80);
    });
  }

  return { render };
})();
