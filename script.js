// animacion
document.addEventListener("DOMContentLoaded", () => {
  const observerOptions = {
    root: null,
    threshold: 0.3,
  };

  const revealCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(
    revealCallback,
    observerOptions,
  );

  const elementsToAnimate = document.querySelectorAll(
    ".desc-texto h2, .desc-texto p, .financiacion-info, .financiacion-card, .etapa-texto span, .etapa-texto h2, .etapa-texto p, .texto-intercalado, .amenities-item, .galeria-header h2, .galeria-header p",
  );

  elementsToAnimate.forEach((el) => {
    el.classList.add("reveal-hidden");
    revealObserver.observe(el);
  });
});

// animacion numeros
document.addEventListener("DOMContentLoaded", () => {
  const numeros = document.querySelectorAll(".cifra-numero");

  const animarContador = (elemento) => {
    const objetivo = parseInt(elemento.dataset.valor);
    const duracion = 2000; // 2 segundos
    const inicio = performance.now();

    const actualizar = (tiempoActual) => {
      const progreso = Math.min((tiempoActual - inicio) / duracion, 1);

      // Efecto de desaceleración al llegar al final
      const suavizado = 1 - Math.pow(1 - progreso, 4);

      const valorActual = Math.floor(suavizado * objetivo);

      elemento.textContent = valorActual;

      if (progreso < 1) {
        requestAnimationFrame(actualizar);
      } else {
        elemento.textContent = objetivo;
      }
    };

    requestAnimationFrame(actualizar);
  };

  const observer = new IntersectionObserver(
    (entradas, observer) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          animarContador(entrada.target);
          observer.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.5,
    },
  );

  numeros.forEach((numero) => {
    observer.observe(numero);
  });
});

// menu
const navbar = document.getElementById("navbar");
const navbarToggle = document.getElementById("navbarToggle");
const navbarLinks = document.getElementById("navbarLinks");
const menuOverlay = document.getElementById("menuOverlay");

function actualizarNavbar() {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
}

function cerrarMenu() {
  navbarLinks.classList.remove("active");
  menuOverlay.classList.remove("active");

  navbarToggle.setAttribute("aria-expanded", "false");
  navbarToggle.setAttribute("aria-label", "Abrir menú");
}

function abrirMenu() {
  navbarLinks.classList.add("active");
  menuOverlay.classList.add("active");

  navbarToggle.setAttribute("aria-expanded", "true");
  navbarToggle.setAttribute("aria-label", "Cerrar menú");
}

actualizarNavbar();

window.addEventListener("scroll", actualizarNavbar, {
  passive: true,
});

navbarToggle.addEventListener("click", () => {
  const abierto = navbarLinks.classList.contains("active");

  if (abierto) {
    cerrarMenu();
  } else {
    abrirMenu();
  }
});

menuOverlay.addEventListener("click", cerrarMenu);

navbarLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", cerrarMenu);
});

// galerias de imagenes
const items = document.querySelectorAll(".galeria-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const btnClose = document.getElementById("lightboxClose");
const btnPrev = document.getElementById("lightboxPrev");
const btnNext = document.getElementById("lightboxNext");

let indiceActual = 0;

function mostrarImagen(i) {
  indiceActual = (i + items.length) % items.length; // vuelve al inicio/final
  const img = items[indiceActual].querySelector("img");
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = img.alt;
}

function abrir(i) {
  mostrarImagen(i);
  lightbox.classList.add("activo");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function cerrar() {
  lightbox.classList.remove("activo");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

items.forEach((item, i) => {
  item.addEventListener("click", () => abrir(i));
});

btnClose.addEventListener("click", cerrar);
btnPrev.addEventListener("click", () => mostrarImagen(indiceActual - 1));
btnNext.addEventListener("click", () => mostrarImagen(indiceActual + 1));

// Click en el fondo oscuro cierra
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) cerrar();
});

// Teclado
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("activo")) return;
  if (e.key === "Escape") cerrar();
  if (e.key === "ArrowLeft") mostrarImagen(indiceActual - 1);
  if (e.key === "ArrowRight") mostrarImagen(indiceActual + 1);
});

// Swipe en celular
let inicioX = 0;
lightbox.addEventListener("touchstart", (e) => {
  inicioX = e.touches[0].clientX;
});
lightbox.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].clientX - inicioX;
  if (Math.abs(diff) > 50) {
    mostrarImagen(indiceActual + (diff < 0 ? 1 : -1));
  }
});

// popup formulario
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contacto form");
  const popup = document.getElementById("customPopup");
  const closePopupBtn = document.getElementById("closePopup");

  if (form && popup && closePopupBtn) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      popup.classList.add("show");

      const formData = new FormData(form);

      fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })
        .then((response) => {
          if (response.ok) {
            console.log("Formulario enviado con éxito");
            form.reset();
          } else {
            console.error("Hubo un problema con el envío");
          }
        })
        .catch((error) => {
          console.error("Error de red:", error);
        });
    });

    closePopupBtn.addEventListener("click", () => {
      window.location.href = "/";
    });
  }
});
