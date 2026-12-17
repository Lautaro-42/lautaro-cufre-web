// ===== Configuración =====
const WHATSAPP = "5492291465773"; // tu número en formato internacional, sin + ni espacios

// Arma un link de WhatsApp con un mensaje ya escrito
function linkWhatsApp(mensaje) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

// ===== Menú: fondo al hacer scroll + menú móvil =====
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);
});

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
});
// Cierra el menú móvil al tocar un link
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navToggle.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

// ===== Fotos de las demos =====
// Si existe la imagen (ej: assets/demos/ropa.jpg), reemplaza la maqueta dibujada con CSS.
// Si todavía no la subiste, queda la maqueta.
document.querySelectorAll(".mock[data-img]").forEach((mock) => {
  const img = new Image();
  img.alt = mock.closest(".demo").querySelector("h3").textContent;
  img.loading = "lazy";
  img.onload = () => mock.replaceChildren(img);
  img.src = mock.dataset.img;
});

// ===== Filtros de demos =====
const filtros = document.querySelectorAll(".filter");
const demos = document.querySelectorAll(".demo");

filtros.forEach((btn) => {
  btn.addEventListener("click", () => {
    filtros.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.filter;
    demos.forEach((d) => {
      d.classList.toggle("hide", cat !== "all" && d.dataset.cat !== cat);
    });
  });
});

// ===== Botones "Quiero una así" → WhatsApp con mensaje armado =====
document.querySelectorAll(".demo-link").forEach((link) => {
  link.href = linkWhatsApp(`Hola Lautaro, vi tu web y me interesa ${link.dataset.msg}.`);
  link.target = "_blank";
  link.rel = "noopener";
});

// ===== Formulario → abre WhatsApp con los datos =====
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const datos = new FormData(e.target);
  const mensaje =
    `Hola Lautaro, soy ${datos.get("nombre")}.` +
    (datos.get("negocio") ? `\nMi negocio: ${datos.get("negocio")}` : "") +
    `\nNecesito: ${datos.get("tipo")}` +
    (datos.get("mensaje") ? `\n${datos.get("mensaje")}` : "");
  window.open(linkWhatsApp(mensaje), "_blank");
});

// ===== Animación de aparición al hacer scroll =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".section-head, .demo, .includes, .compare, .steps, .faq, .contact-grid").forEach((el) => el.classList.add("reveal"));
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Año automático en el footer
document.getElementById("year").textContent = new Date().getFullYear();
