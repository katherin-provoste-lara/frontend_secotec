/**
 * app.js – Orquestador principal de la aplicación
 */

"use strict";

/* ============================================================
   INICIALIZACIÓN AL CARGAR EL DOM
   ============================================================ */
document.addEventListener("DOMContentLoaded", function () {

  /* ---- Año en footer ---- */
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Navbar scroll class ---- */
  initNavbarScroll();

  /* ---- Active nav link ---- */
  initActiveNavLink();

  /* ---- Cargar servicios desde CMS ---- */
  loadServicios();

  /* ---- Cargar testimonios ---- */
  loadTestimonios();

  /* ---- Cargar FAQ ---- */
  loadFaq();

  /* ---- Contadores animados ---- */
  initCounters();

  /* ---- Fade-in-up por scroll ---- */
  initFadeInObserver();
});

/* ============================================================
   NAVBAR
   ============================================================ */
function initNavbarScroll() {
  var navbar = document.querySelector(".sn-navbar");
  if (!navbar) return;
  window.addEventListener("scroll", function () {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }, { passive: true });
}

function initActiveNavLink() {
  var sections = document.querySelectorAll("section[id]");
  var navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  function highlight() {
    var scrollPos = window.scrollY + 100;
    sections.forEach(function (sec) {
      if (
        scrollPos >= sec.offsetTop &&
        scrollPos < sec.offsetTop + sec.offsetHeight
      ) {
        navLinks.forEach(function (link) {
          link.classList.remove("active");
          link.removeAttribute("aria-current");
          if (link.getAttribute("href") === "#" + sec.id) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", highlight, { passive: true });
  highlight();
}

/* ============================================================
   CARGA DE DATOS
   ============================================================ */

/** Carga y renderiza los servicios */
function loadServicios() {
  var grid    = document.getElementById("servicios-grid");
  var loading = document.getElementById("servicios-loading");
  if (!grid) return;

  fetchServicios()
    .then(function (data) {
      if (loading) loading.classList.add("d-none");
      ServiceCard.renderAll(data, grid);
    })
    .catch(function (err) {
      console.error("Error cargando servicios:", err);
      if (loading) loading.innerHTML =
        '<p class="text-warning">No se pudieron cargar los servicios. Inténtalo más tarde.</p>';
    });
}

/** Carga y renderiza los testimonios */
function loadTestimonios() {
  fetchTestimonios()
    .then(function (data) {
      TestimoniosCarousel.render(data);
    })
    .catch(function (err) {
      console.error("Error cargando testimonios:", err);
    });
}

/** Carga y renderiza el FAQ */
function loadFaq() {
  fetchFaq()
    .then(function (data) {
      FaqComponent.render(data);
    })
    .catch(function (err) {
      console.error("Error cargando FAQ:", err);
      var loading = document.getElementById("faq-loading");
      if (loading) loading.innerHTML =
        '<p class="text-warning">No se pudieron cargar las preguntas. Inténtalo más tarde.</p>';
    });
}

/* ============================================================
   CONTADORES ANIMADOS
   ============================================================ */
function initCounters() {
  var counters = document.querySelectorAll(".stat-number[data-target]");
  if (!counters.length) return;

  var observed = false;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !observed) {
        observed = true;
        counters.forEach(function (counter) {
          animateCounter(counter);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });

  var statsSection = document.getElementById("nosotros-stats");
  if (statsSection) observer.observe(statsSection);
}

/**
 * Anima un número desde 0 hasta data-target.
 * @param {HTMLElement} el
 */
function animateCounter(el) {
  var target   = parseInt(el.getAttribute("data-target"), 10) || 0;
  var duration = 1400; // ms
  var start    = null;

  function step(timestamp) {
    if (!start) start = timestamp;
    var progress = Math.min((timestamp - start) / duration, 1);
    // Ease-out cuadrático
    var eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

/* ============================================================
   FADE-IN-UP AL SCROLL (IntersectionObserver)
   ============================================================ */
function initFadeInObserver() {
  var elements = document.querySelectorAll(".fade-in-up");
  if (!elements.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(function (el) { observer.observe(el); });
}

/* ============================================================
   OPTIMIZACIÓN DE IMÁGENES
   Lazy-load nativo reforzado: añade loading="lazy" a todas las
   imágenes que no lo tengan y que no estén en el viewport.
   ============================================================ */
(function optimizeImages() {
  window.addEventListener("load", function () {
    document.querySelectorAll("img:not([loading])").forEach(function (img) {
      img.setAttribute("loading", "lazy");
    });

    // Reportar imágenes sin alt para accesibilidad (modo desarrollo)
    if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
      document.querySelectorAll("img:not([alt])").forEach(function (img) {
        console.warn("[Accesibilidad] Imagen sin atributo alt:", img.src);
      });
    }
  });
})();
