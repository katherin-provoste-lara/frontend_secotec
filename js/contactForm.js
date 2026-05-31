/**
 * contactForm.js – Formulario de contacto con seguridad
 */

"use strict";

(function () {
  /* ---- Referencias DOM ---- */
  const form       = document.getElementById("contactForm");
  const submitBtn  = document.getElementById("submitBtn");
  const btnText    = document.getElementById("btn-text");
  const btnSpinner = document.getElementById("btn-spinner");
  const successEl  = document.getElementById("form-success");
  const errorEl    = document.getElementById("form-error");
  const msgArea    = document.getElementById("mensaje");
  const msgCount   = document.getElementById("mensaje-count");

  if (!form) return;

  /* ---- Contador de caracteres del textarea ---- */
  if (msgArea && msgCount) {
    msgArea.addEventListener("input", function () {
      msgCount.textContent = msgArea.value.length;
    });
  }

  /* ---- Utilidad: escapar HTML para prevenir XSS ---- */
  function sanitize(str) {
    if (typeof str !== "string") return "";
    return str.trim()
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;");
  }

  /* ---- Validación de email (Regex RFC 5322 simplificado) ---- */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* ---- Rate limiting básico (cliente) ---- */
  let lastSubmit = 0;
  const RATE_LIMIT_MS = 30000; // 30 segundos entre envíos

  /* ---- Validación personalizada campo a campo ---- */
  function validateField(input) {
    input.classList.remove("is-invalid", "is-valid");
    let valid = input.checkValidity();

    // Validación extra para email
    if (input.id === "email" && input.value) {
      valid = isValidEmail(input.value);
    }

    if (valid) {
      input.classList.add("is-valid");
    } else {
      input.classList.add("is-invalid");
    }
    return valid;
  }

  /* Validación en tiempo real (blur) */
  form.querySelectorAll("input, select, textarea").forEach(function (el) {
    if (el.id === "website") return; // no validar honeypot
    el.addEventListener("blur", function () { validateField(el); });
    el.addEventListener("input", function () {
      if (el.classList.contains("is-invalid")) validateField(el);
    });
  });

  /* ---- Envío del formulario ---- */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    successEl.classList.add("d-none");
    errorEl.classList.add("d-none");

    /* --- Trampa honeypot: si el campo oculto tiene valor, es un bot --- */
    const honeypot = document.getElementById("website");
    if (honeypot && honeypot.value.trim() !== "") {
      // Silenciosamente ignorar (no revelar al bot que fue detectado)
      return;
    }

    /* --- Rate limiting --- */
    const now = Date.now();
    if (now - lastSubmit < RATE_LIMIT_MS) {
      const wait = Math.ceil((RATE_LIMIT_MS - (now - lastSubmit)) / 1000);
      errorEl.textContent = `Por favor espera ${wait} segundos antes de volver a enviar.`;
      errorEl.classList.remove("d-none");
      return;
    }

    /* --- Validar todos los campos requeridos --- */
    const fields = form.querySelectorAll("input:not(#website), select, textarea");
    let allValid = true;
    fields.forEach(function (el) {
      if (!validateField(el)) allValid = false;
    });

    if (!allValid) {
      // Hace foco en el primer campo inválido
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    /* --- Recopilar y sanitizar datos --- */
    const payload = {
      nombre:    sanitize(document.getElementById("nombre").value),
      email:     sanitize(document.getElementById("email").value),
      empresa:   sanitize(document.getElementById("empresa").value),
      servicio:  sanitize(document.getElementById("servicio").value),
      mensaje:   sanitize(document.getElementById("mensaje").value),
      timestamp: new Date().toISOString()
    };

    /* --- Mostrar spinner, deshabilitar botón --- */
    btnText.classList.add("d-none");
    btnSpinner.classList.remove("d-none");
    submitBtn.disabled = true;
    submitBtn.setAttribute("aria-busy", "true");

    /* --- Simulación de envío a servidor (reemplazar con fetch real) ---
     * En producción:
     *   fetch('/api/contacto', {
     *     method: 'POST',
     *     headers: { 'Content-Type': 'application/json' },
     *     body: JSON.stringify(payload)
     *   })
     * ----------------------------------------------------------------- */
    new Promise(function (resolve) {
      setTimeout(function () { resolve({ ok: true }); }, 1200);
    })
    .then(function (res) {
      if (res.ok) {
        lastSubmit = Date.now();
        form.reset();
        form.querySelectorAll(".is-valid, .is-invalid").forEach(function (el) {
          el.classList.remove("is-valid", "is-invalid");
        });
        if (msgCount) msgCount.textContent = "0";
        successEl.classList.remove("d-none");
        successEl.focus();
      } else {
        throw new Error("Server error");
      }
    })
    .catch(function () {
      errorEl.classList.remove("d-none");
      errorEl.focus();
    })
    .finally(function () {
      btnText.classList.remove("d-none");
      btnSpinner.classList.add("d-none");
      submitBtn.disabled = false;
      submitBtn.removeAttribute("aria-busy");
    });
  });

})();
