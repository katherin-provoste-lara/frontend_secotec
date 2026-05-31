"use strict";

const ServiceCard = (function () {

  /**
   * Genera el HTML del ícono o imagen del servicio.
   * @param {Object} servicio
   * @returns {string}
   */
  function _renderMedia(servicio) {
    if (servicio.image) {
      return `<img src="${_sanitize(servicio.image)}"
                   alt="${_sanitize(servicio.title)}"
                   loading="lazy"
                   onerror="this.parentElement.innerHTML='<span class=&quot;service-card__icon-fallback&quot; aria-hidden=&quot;true&quot;><i class=&quot;bi ${servicio.icon}&quot;></i></span>'" />`;
    }
    return `<span class="service-card__icon-fallback" aria-hidden="true">
              <i class="bi ${_sanitize(servicio.icon)}"></i>
            </span>`;
  }

  /**
   * Escapa HTML básico para prevenir XSS.
   * @param {string} str
   * @returns {string}
   */
  function _sanitize(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;");
  }

  /**
   * Crea y devuelve el elemento DOM de la tarjeta.
   * @param {Object} servicio  - Objeto con { id, title, description, icon, image }
   * @returns {HTMLElement}    - Elemento <div class="col"> con la tarjeta dentro
   */
  function create(servicio) {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-lg-3 fade-in-up";
    col.setAttribute("role", "listitem");

    const card = document.createElement("article");
    card.className = "service-card";
    card.setAttribute("aria-label", `Servicio: ${servicio.title}`);

    card.innerHTML = `
      <div class="service-card__img-wrapper" aria-hidden="true">
        ${_renderMedia(servicio)}
      </div>
      <div class="service-card__body">
        <h3 class="service-card__title">${_sanitize(servicio.title)}</h3>
        <p class="service-card__desc">${_sanitize(servicio.description)}</p>
        <button class="service-card__btn"
                type="button"
                aria-label="Contáctanos sobre ${_sanitize(servicio.title)}">
          Contáctanos <i class="bi bi-arrow-right" aria-hidden="true"></i>
        </button>
      </div>
    `;

    /* Comportamiento del botón: pre-rellenar #servicio en el form */
    const btn = card.querySelector(".service-card__btn");
    btn.addEventListener("click", function () {
      const selectEl = document.getElementById("servicio");
      if (selectEl) {
        // Busca la opción cuyo value coincide con el id del servicio
        const matchingOption = Array.from(selectEl.options)
          .find(opt => opt.value === servicio.id);
        if (matchingOption) {
          selectEl.value = servicio.id;
          // Dispara change para que Bootstrap valide en tiempo real
          selectEl.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }
      // Hace scroll al formulario de contacto
      const contactSection = document.getElementById("contacto");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
        // Foco accesible en el select tras scroll
        setTimeout(() => {
          const s = document.getElementById("servicio");
          if (s) s.focus();
        }, 500);
      }
    });

    col.appendChild(card);
    return col;
  }

  /**
   * Renderiza un array de servicios en el contenedor indicado.
   * @param {Array}       servicios  - Array de objetos servicio
   * @param {HTMLElement} container  - Elemento donde inyectar las tarjetas
   */
  function renderAll(servicios, container) {
    container.innerHTML = "";
    servicios.forEach(function (srv) {
      container.appendChild(create(srv));
    });
    // Activar animaciones de aparición
    requestAnimationFrame(function () {
      container.querySelectorAll(".fade-in-up").forEach(function (el, i) {
        setTimeout(function () { el.classList.add("visible"); }, i * 80);
      });
    });
  }

  return { create, renderAll };
})();
