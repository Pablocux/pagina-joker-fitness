/* === NAVEGACIÓN === */
const header = document.getElementById("header");
const menuBtn = document.getElementById("hamburguesa");

window.addEventListener("scroll", () => {
    header.classList.toggle("abajo", window.scrollY > 300);
});

menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
    header.classList.toggle("menu-abierto");
});

/* === CARRUSEL === */
const slides = document.querySelectorAll(".list-carrusel li");
const btnNext = document.querySelector(".derecha");
const btnPrev = document.querySelector(".izquierda");
let index = 0;

function updateCarousel() {
    slides.forEach(s => s.classList.remove("active"));
    slides[index].classList.add("active");
}

btnNext.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    updateCarousel();
});

btnPrev.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
});

// Auto-play cada 8 segundos
setInterval(() => btnNext.click(), 8000);
/* === ARREGLO PARA CIERRE AUTOMÁTICO AL REDIMENSIONAR === */
window.addEventListener("resize", () => {
    // Si la pantalla es mayor a 768px (tu límite de móvil)
    if (window.innerWidth > 768) {
        // Quitamos las clases que abren el menú
        menuBtn.classList.remove("active");
        header.classList.remove("menu-abierto");
    }
});
/* === CERRAR MENÚ AL CLICAR EN UN ENLACE === */
const linksMenu = document.querySelectorAll(".menu a");

linksMenu.forEach(enlace => {
    enlace.addEventListener("click", () => {
        // Solo actuamos si el menú está abierto (evita bugs en PC)
        if (menuBtn.classList.contains("active")) {
            menuBtn.classList.remove("active");
            header.classList.remove("menu-abierto");
        }
    });
});