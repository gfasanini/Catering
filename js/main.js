const sidebar = document.querySelector(".sidebar");
const menuToggle = document.querySelector(".menu-toggle");
const navigationLinks = document.querySelectorAll(".nav-link");
const carousel = document.querySelector(".hero-carousel");
const contactDialog = document.querySelector(".contact-dialog");
const contactForm = document.querySelector(".contact-form");

if (sidebar && menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
      sidebar.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (carousel) {
  const slides = Array.from(carousel.querySelectorAll(".hero-slide"));
  const dots = Array.from(document.querySelectorAll(".carousel-dot"));
  const directionButtons = document.querySelectorAll("[data-carousel-direction]");
  const pauseButton = document.querySelector(".carousel-pause");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentSlide = 0;
  let isPaused = reducedMotion;
  let autoplayTimer;

  const showSlide = (nextIndex) => {
    currentSlide = (nextIndex + slides.length) % slides.length;

    slides.forEach((slide, index) => {
      const isCurrent = index === currentSlide;
      slide.hidden = !isCurrent;
      slide.classList.toggle("is-active", isCurrent);
    });

    dots.forEach((dot, index) => {
      const isCurrent = index === currentSlide;
      dot.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  };

  const startAutoplay = () => {
    window.clearInterval(autoplayTimer);
    if (!isPaused && slides.length > 1) {
      autoplayTimer = window.setInterval(() => showSlide(currentSlide + 1), 6000);
    }
    pauseButton.textContent = isPaused ? "Avvia" : "Pausa";
    pauseButton.setAttribute("aria-label", isPaused ? "Avvia il carosello" : "Metti in pausa il carosello");
  };

  directionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      showSlide(currentSlide + Number(button.dataset.carouselDirection));
      startAutoplay();
    });
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      startAutoplay();
    });
  });

  pauseButton.addEventListener("click", () => {
    isPaused = !isPaused;
    startAutoplay();
  });

  carousel.addEventListener("mouseenter", () => {
    window.clearInterval(autoplayTimer);
  });
  carousel.addEventListener("mouseleave", startAutoplay);
  carousel.addEventListener("focusin", () => window.clearInterval(autoplayTimer));
  carousel.addEventListener("focusout", startAutoplay);

  showSlide(0);
  startAutoplay();
}

if (contactDialog && typeof contactDialog.showModal === "function") {
  const openButton = document.querySelector("[data-contact-open]");
  const closeButton = contactDialog.querySelector(".dialog-close");

  if (openButton && closeButton) {
    openButton.addEventListener("click", () => contactDialog.showModal());
    closeButton.addEventListener("click", () => contactDialog.close());
    contactDialog.addEventListener("click", (event) => {
      if (event.target === contactDialog) {
        contactDialog.close();
      }
    });
    contactDialog.addEventListener("close", () => openButton.focus());
  }
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactForm.querySelector(".form-status").textContent =
      "Modulo compilato. Per inviare la richiesta occorre configurare un indirizzo email o un servizio di ricezione.";
  });
}
