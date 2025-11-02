/* =========================================================
  ESTRUCTURA GENERAL
  Funcionalidad principal:
  - Menú hamburguesa responsive
  - FAQ con acordeón
  - Slider de testimonios
========================================================= */

/* ==============================
   BLOQUE: MENÚ HAMBURGUESA
   Funcionalidad: Mostrar/ocultar menú móvil
============================== */
const hamburger = document.querySelector('.hamburger');
const navList = document.getElementById('navList');

// Mostrar/ocultar menú y actualizar aria-expanded
hamburger.addEventListener('click', () => {
  navList.classList.toggle('active');
  hamburger.setAttribute(
    'aria-expanded',
    navList.classList.contains('active')
  );
});

// Cerrar menú al hacer clic en cualquier enlace dentro del nav
navList.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    navList.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});

/* ==============================
   BLOQUE: FAQ ACORDEÓN
   Funcionalidad: Mostrar respuestas
============================== */
const faqQuestions = document.querySelectorAll(".faq-question"); // Todas las preguntas

faqQuestions.forEach(button => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling; // Elemento siguiente: la respuesta
    const isActive = button.classList.contains("active"); // Comprueba si ya está activa

    // Cierra todas las demás preguntas
    faqQuestions.forEach(btn => {
      btn.classList.remove("active");
      const ans = btn.nextElementSibling;
      ans.style.height = 0; // Colapsa respuesta
      ans.style.opacity = 0; // Oculta visualmente
    });

    // Abre la pregunta clickeada si no estaba activa
    if (!isActive) {
      button.classList.add("active");
      answer.style.height = answer.scrollHeight + "px"; // Expande al tamaño de contenido
      answer.style.opacity = 1; // Hace visible
    }
  });
});


/* ==============================
   BLOQUE: SLIDER TESTIMONIOS
   Funcionalidad: Carrusel de opiniones
============================== */
const slidesWrapper = document.querySelector(".slides-wrapper"); // Contenedor de slides
const slides = document.querySelectorAll(".slide"); // Cada slide
const prevBtn = document.querySelector(".prev"); // Flecha anterior
const nextBtn = document.querySelector(".next"); // Flecha siguiente
const indicatorsContainer = document.querySelector(".indicators"); // Contenedor de puntos

let currentIndex = 0; // Índice actual del slide

// Crear indicadores dinámicamente
slides.forEach((_, i) => {
  const dot = document.createElement("span"); // Crea punto
  if (i === 0) dot.classList.add("active"); // Activa el primero
  dot.addEventListener("click", () => goToSlide(i)); // Evento click al punto
  indicatorsContainer.appendChild(dot);
});

const indicators = indicatorsContainer.querySelectorAll("span"); // Todos los puntos

// Función para actualizar slide y estado de indicadores
function updateSlide() {
  slidesWrapper.style.transform = `translateX(-${currentIndex * 100}%)`; // Mueve wrapper
  indicators.forEach(dot => dot.classList.remove("active")); // Quita activo a todos
  indicators[currentIndex].classList.add("active"); // Activa el actual
}

// Función para ir al siguiente slide
function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length; // Ciclo infinito
  updateSlide();
}

// Función para ir al slide anterior
function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length; // Ciclo infinito
  updateSlide();
}

// Función para ir a un slide específico
function goToSlide(index) {
  currentIndex = index;
  updateSlide();
}

// Eventos click flechas
nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

// Carrusel automático cada 4 segundos
setInterval(nextSlide, 4000);