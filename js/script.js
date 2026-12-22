/* === NAVEGACIÓN === */
const header = document.getElementById("header");
const menuBtn = document.getElementById("hamburguesa");

function cerrarMenu() {
    menuBtn.classList.remove("active");
    header.classList.remove("menu-abierto");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Abrir menú");
}

window.addEventListener("scroll", () => {
    header.classList.toggle("abajo", window.scrollY > 300);
}, { passive: true });

menuBtn.addEventListener("click", () => {
    const abierto = menuBtn.classList.toggle("active");
    header.classList.toggle("menu-abierto", abierto);
    menuBtn.setAttribute("aria-expanded", String(abierto));
    menuBtn.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});

// Cerrar el menú al pasar a escritorio
window.addEventListener("resize", () => {
    if (window.innerWidth > 768) cerrarMenu();
});

// Cerrar el menú al pulsar un enlace o Escape
document.querySelectorAll(".menu a").forEach(enlace => {
    enlace.addEventListener("click", cerrarMenu);
});
document.addEventListener("keydown", e => {
    if (e.key === "Escape") cerrarMenu();
});

/* === CARRUSEL === */
const slides = document.querySelectorAll(".list-carrusel li");
const btnNext = document.querySelector(".derecha");
const btnPrev = document.querySelector(".izquierda");
const hero = document.getElementById("hero");
let index = 0;
let timer = null;

function updateCarousel() {
    slides.forEach((s, i) => {
        s.classList.toggle("active", i === index);
        s.setAttribute("aria-hidden", String(i !== index));
        const img = s.querySelector("img");
        if (img && i === index) img.loading = "eager";
    });
}

function siguiente() {
    index = (index + 1) % slides.length;
    updateCarousel();
}

function anterior() {
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
}

if (slides.length > 1) {
    btnNext.addEventListener("click", () => { siguiente(); reiniciar(); });
    btnPrev.addEventListener("click", () => { anterior(); reiniciar(); });

    // Auto-play cada 8 s; se pausa con el ratón/foco y si el usuario prefiere menos movimiento
    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
    function iniciar() {
        if (reducirMovimiento.matches || timer) return;
        timer = setInterval(siguiente, 8000);
    }
    function parar() { clearInterval(timer); timer = null; }
    function reiniciar() { parar(); iniciar(); }

    hero.addEventListener("mouseenter", parar);
    hero.addEventListener("mouseleave", iniciar);
    hero.addEventListener("focusin", parar);
    hero.addEventListener("focusout", iniciar);
    iniciar();
} else {
    btnNext.hidden = true;
    btnPrev.hidden = true;
}

/* === FORMULARIO (DEMO: no envía datos) === */
const formContacto = document.getElementById("form-contacto");
if (formContacto) {
    formContacto.addEventListener("submit", e => {
        e.preventDefault();
        document.getElementById("aviso-demo").hidden = false;
        formContacto.reset();
    });
}
