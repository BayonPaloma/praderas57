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
