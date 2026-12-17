/* =========================================================
   Lógica de la web. Los textos y demos están en data.js
   ========================================================= */

const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Arma un link de WhatsApp con un mensaje ya escrito
const linkWhatsApp = (mensaje = "") =>
  `https://wa.me/${SITIO.whatsapp}${mensaje ? "?text=" + encodeURIComponent(mensaje) : ""}`;

// Todos los elementos con data-wa se convierten en links de WhatsApp
document.querySelectorAll("[data-wa]").forEach((el) => (el.href = linkWhatsApp(el.dataset.wa)));

/* ---------- Menú ---------- */
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

const alScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", alScroll, { passive: true });
alScroll();

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navToggle.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

// Marca en el menú la sección que se está viendo
const linksMenu = navLinks.querySelectorAll("a:not(.btn)");
const observerSeccion = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      linksMenu.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }),
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("main section[id]").forEach((s) => observerSeccion.observe(s));

/* ---------- Tarjetas de demos (desde data.js) ---------- */
const grid = document.getElementById("demoGrid");
const dosDigitos = (n) => String(n).padStart(2, "0");

DEMOS.forEach((demo, i) => {
  const card = document.createElement("article");
  card.className = "demo reveal";
  card.dataset.cat = demo.categoria;
  card.style.setProperty("--i", i % 2);

  const visual = demo.imagen
    ? `<button class="mock" type="button" aria-label="Ampliar ${demo.titulo}">
         <img src="${demo.imagen}" alt="Demo: ${demo.titulo}" loading="lazy" width="1280" height="800">
         <span class="mock-hint">Ampliar</span>
       </button>`
    : `<div class="mock is-mockup"></div>`;

  card.innerHTML = `
    ${visual}
    <div class="demo-info">
      <div class="demo-top"><span class="tag">${demo.rubro}</span><span class="num">${dosDigitos(i + 1)}</span></div>
      <h3>${demo.titulo}</h3>
      <p>${demo.descripcion}</p>
      <a class="demo-link" href="${linkWhatsApp(`Hola Lautaro, vi tu web y me interesa ${demo.mensaje}.`)}" target="_blank" rel="noopener">Quiero algo así</a>
    </div>`;

  // Si no hay imagen, usa la maqueta del <template>
  if (!demo.imagen && demo.maqueta) {
    const tpl = document.getElementById("maqueta-" + demo.maqueta);
    if (tpl) card.querySelector(".mock").append(tpl.content.cloneNode(true));
  }
  if (demo.imagen) card.querySelector(".mock").addEventListener("click", () => abrirVisor(demo));
  grid.append(card);
});

// Opciones del formulario según las demos
const tipoSelect = document.getElementById("tipoSelect");
[...DEMOS.map((d) => d.titulo), "Otra cosa / no estoy seguro"].forEach((t) => tipoSelect.add(new Option(t)));

/* ---------- Filtros ---------- */
const filtros = document.querySelectorAll(".filter");
filtros.forEach((btn) =>
  btn.addEventListener("click", () => {
    filtros.forEach((b) => b.classList.toggle("active", b === btn));
    const cat = btn.dataset.filter;
    grid.querySelectorAll(".demo").forEach((card) => {
      const mostrar = cat === "all" || card.dataset.cat === cat;
      card.classList.toggle("hide", !mostrar);
      if (mostrar && !sinMovimiento) {
        card.classList.remove("pop");
        void card.offsetWidth; // reinicia la animación
        card.classList.add("pop");
      }
    });
  })
);

/* ---------- Carrusel del inicio ---------- */
const slides = DEMOS.filter((d) => d.enInicio && d.imagen);
const frame = document.getElementById("showcaseFrame");
const tabs = document.getElementById("showcaseTabs");
const urlBar = document.getElementById("showcaseUrl");
const showcase = document.querySelector(".showcase");
const DURACION = 5000; // ms que se muestra cada demo
let actual = 0;
let timer;

slides.forEach((d, i) => {
  const img = document.createElement("img");
  img.src = d.imagen;
  img.alt = "Demo: " + d.titulo;
  img.width = 1280;
  img.height = 800;
  if (i > 0) img.loading = "lazy";
  frame.append(img);

  const tab = document.createElement("button");
  tab.type = "button";
  tab.className = "tab";
  tab.innerHTML = `<span class="tab-label">${d.rubro}</span><span class="tab-bar"><i></i></span>`;
  tab.style.setProperty("--dur", DURACION + "ms");
  tab.addEventListener("click", () => mostrar(i));
  tabs.append(tab);
});

const slugUrl = (txt) =>
  txt.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "") + ".demo";

function mostrar(i) {
  actual = (i + slides.length) % slides.length;
  frame.querySelectorAll("img").forEach((img, j) => img.classList.toggle("on", j === actual));
  tabs.querySelectorAll(".tab").forEach((t, j) => {
    t.classList.remove("on");
    if (j === actual) { void t.offsetWidth; t.classList.add("on"); }
  });
  urlBar.textContent = slugUrl(slides[actual].rubro);
  clearTimeout(timer);
  if (!sinMovimiento && !showcase.classList.contains("paused"))
    timer = setTimeout(() => mostrar(actual + 1), DURACION);
}
if (slides.length) mostrar(0);

// Pausa al pasar el mouse por encima
showcase.addEventListener("mouseenter", () => { clearTimeout(timer); showcase.classList.add("paused"); });
showcase.addEventListener("mouseleave", () => { showcase.classList.remove("paused"); mostrar(actual); });

/* ---------- Visor de imágenes ---------- */
const visor = document.getElementById("lightbox");
const visorImg = document.getElementById("lightboxImg");
const visorTxt = document.getElementById("lightboxCaption");

function abrirVisor(demo) {
  visorImg.src = demo.imagen;
  visorImg.alt = "Demo: " + demo.titulo;
  visorTxt.textContent = `${demo.rubro} — ${demo.titulo}`;
  visor.showModal();
}
document.getElementById("lightboxClose").addEventListener("click", () => visor.close());
visor.addEventListener("click", (e) => { if (e.target === visor) visor.close(); });

/* ---------- Formulario → WhatsApp ---------- */
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const mensaje =
    `Hola Lautaro, soy ${d.get("nombre")}.` +
    (d.get("negocio") ? `\nMi negocio: ${d.get("negocio")}` : "") +
    `\nNecesito: ${d.get("tipo")}` +
    (d.get("mensaje") ? `\n${d.get("mensaje")}` : "");
  window.open(linkWhatsApp(mensaje), "_blank");
});

/* ---------- Animaciones al hacer scroll ---------- */
// Los grupos animan a sus hijos de a uno (efecto escalonado)
document.querySelectorAll(".reveal-group").forEach((g) =>
  [...g.children].forEach((child, i) => {
    child.classList.add("reveal");
    child.style.setProperty("--i", i);
  })
);

const revelar = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        revelar.unobserve(e.target);
      }
    }),
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => revelar.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
