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

// ===== Efecto de "código escribiéndose" en el hero =====
const lineas = [
  ['<span class="c">// tu negocio, online</span>'],
  ['<span class="k">const</span> ', 'tuNegocio = {'],
  ['  web: ', '<span class="s">"profesional"</span>,'],
  ['  pedidos: ', '<span class="s">"por WhatsApp"</span>,'],
  ['  diseño: ', '<span class="s">"a tu medida"</span>,'],
  ['  celular: ', '<span class="p">true</span>'],
  ['};'],
  [''],
  ['<span class="k">publicar</span>(tuNegocio); <span class="c">// 🚀</span>'],
];

const codeEl = document.getElementById("typedCode");
const textoPlano = (html) => html.replace(/<[^>]+>/g, "");
let lineaActual = 0;
let html = "";

function escribirLinea() {
  if (lineaActual >= lineas.length) {
    codeEl.innerHTML = html + '<span class="cursor"></span>';
    return;
  }
  const partes = lineas[lineaActual].join("");
  const total = textoPlano(partes).length;
  let i = 0;
  const timer = setInterval(() => {
    i++;
    // Mostramos la línea en texto plano mientras se escribe, y coloreada al terminar
    codeEl.innerHTML = html + textoPlano(partes).slice(0, i) + '<span class="cursor"></span>';
    if (i >= total) {
      clearInterval(timer);
      html += partes + "\n";
      lineaActual++;
      setTimeout(escribirLinea, 120);
    }
  }, 28);
}
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  codeEl.innerHTML = lineas.map((l) => l.join("")).join("\n");
} else {
  setTimeout(escribirLinea, 500);
}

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
  link.href = linkWhatsApp(`Hola Lautaro! Vi tu web y me interesa ${link.dataset.msg}.`);
  link.target = "_blank";
  link.rel = "noopener";
});

// ===== Formulario → abre WhatsApp con los datos =====
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const datos = new FormData(e.target);
  const mensaje =
    `Hola Lautaro! Soy ${datos.get("nombre")}.` +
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
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Año automático en el footer
document.getElementById("year").textContent = new Date().getFullYear();
