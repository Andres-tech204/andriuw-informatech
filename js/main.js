(() => {
  const config = window.SITE_CONFIG || {};
  const header = document.querySelector("[data-header]");
  const nav = document.querySelector("[data-nav]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const yearEl = document.querySelector("[data-year]");
  const form = document.querySelector("[data-contact-form]");
  const formStatus = document.querySelector("[data-form-status]");
  const toast = document.querySelector("[data-toast]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isWhatsAppConfigured = () => /^\d{10,15}$/.test(String(config.whatsappNumber || "").trim());

  const buildWhatsAppUrl = (message) => {
    const text = encodeURIComponent(message || config.whatsappDefaultMessage || "");
    return `https://wa.me/${config.whatsappNumber}?text=${text}`;
  };

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
      toast.hidden = true;
    }, 4200);
  };

  const openWhatsApp = (message) => {
    if (!isWhatsAppConfigured()) {
      showToast("El contacto por WhatsApp se activará cuando el número esté disponible.");
      return false;
    }

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    return true;
  };

  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  const closeMobileNav = () => {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  };

  const toggleMobileNav = () => {
    if (!nav || !navToggle) return;
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("nav-open", isOpen);
  };

  const setupNavigation = () => {
    if (navToggle) {
      navToggle.addEventListener("click", toggleMobileNav);
    }

    navLinks.forEach((link) => {
      link.addEventListener("click", () => closeMobileNav());
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMobileNav();
    });

    window.addEventListener("scroll", setHeaderState, { passive: true });
    setHeaderState();
  };

  const setupReveal = () => {
    const items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    items.forEach((item) => observer.observe(item));
  };

  const setupWhatsAppActions = () => {
    document.querySelectorAll("[data-whatsapp]").forEach((element) => {
      element.addEventListener("click", (event) => {
        event.preventDefault();
        const customMessage = element.getAttribute("data-whatsapp-message");
        openWhatsApp(customMessage);
      });
    });

    document.querySelectorAll("[data-whatsapp-label]").forEach((element) => {
      element.textContent = isWhatsAppConfigured()
        ? `+${config.whatsappNumber}`
        : "Número pendiente de configurar";
    });
  };

  const isHttpUrl = (value) => /^https?:\/\/\S+$/i.test(String(value || "").trim());

  const applyPortfolioLink = (selector, url) => {
    const safeUrl = String(url || "").trim();
    document.querySelectorAll(selector).forEach((link) => {
      if (isHttpUrl(safeUrl)) {
        link.href = safeUrl;
        link.hidden = false;
      } else {
        link.hidden = true;
        link.removeAttribute("href");
      }
    });
  };

  const setupPortfolioDemo = () => {
    applyPortfolioLink('[data-demo-link="rollitos"]', config.portfolio?.rollitosDemoUrl);
    applyPortfolioLink('[data-demo-link="nachitos"]', config.portfolio?.nachitosPaginaUrl);
  };

  const setupSocialLinks = () => {
    const social = config.social || {};
    document.querySelectorAll("[data-social]").forEach((link) => {
      const network = link.getAttribute("data-social");
      const url = social[network];

      if (url) {
        link.href = url;
        link.hidden = false;
      } else {
        link.hidden = true;
      }
    });

    const socialWrap = document.querySelector("[data-social-list]");
    const socialBlock = document.querySelector("[data-social-block]");
    if (socialWrap) {
      const visibleLinks = socialWrap.querySelectorAll("[data-social]:not([hidden])");
      socialWrap.hidden = visibleLinks.length === 0;
      if (socialBlock) socialBlock.hidden = visibleLinks.length === 0;
    }
  };

  const getFieldError = (field) => {
    const value = field.value.trim();

    if (field.required && !value) {
      return "Este campo es obligatorio.";
    }

    if (field.name === "name" && value && value.length < 2) {
      return "Ingresa un nombre válido.";
    }

    if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return "Ingresa un correo válido.";
    }

    if (field.name === "message" && value && value.length < 12) {
      return "Describe el problema con un poco más de detalle.";
    }

    return "";
  };

  const setFieldState = (field, error) => {
    const group = field.closest(".form-field");
    const errorEl = group ? group.querySelector("[data-error]") : null;
    field.setAttribute("aria-invalid", error ? "true" : "false");
    if (group) group.classList.toggle("has-error", Boolean(error));
    if (errorEl) errorEl.textContent = error;
  };

  const setupForm = () => {
    if (!form) return;

    const fields = [...form.querySelectorAll("input, select, textarea")];

    fields.forEach((field) => {
      field.addEventListener("blur", () => setFieldState(field, getFieldError(field)));
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") {
          setFieldState(field, getFieldError(field));
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalid = null;
      fields.forEach((field) => {
        const error = getFieldError(field);
        setFieldState(field, error);
        if (error && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        if (formStatus) {
          formStatus.textContent = "Revisa los campos marcados antes de continuar.";
          formStatus.dataset.state = "error";
        }
        return;
      }

      const data = new FormData(form);
      const message = [
        "Hola, quiero solicitar asistencia con Andriuw InformaTech.",
        "",
        `Nombre: ${data.get("name")}`,
        `Correo: ${data.get("email")}`,
        `Servicio: ${data.get("service")}`,
        `Descripción: ${data.get("message")}`,
      ].join("\n");

      const opened = openWhatsApp(message);

      if (formStatus) {
        if (opened) {
          formStatus.textContent =
            "Se abrió WhatsApp con tu mensaje. El envío se completa cuando confirmas el chat.";
          formStatus.dataset.state = "success";
        } else {
          formStatus.textContent =
            "El mensaje está listo. El envío por WhatsApp se habilitará cuando el número esté disponible.";
          formStatus.dataset.state = "error";
        }
      }
    });
  };

  const setupIcons = () => {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  };

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  setupIcons();
  setupNavigation();
  setupReveal();
  setupWhatsAppActions();
  setupSocialLinks();
  setupPortfolioDemo();
  setupForm();
})();
