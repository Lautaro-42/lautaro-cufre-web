/* =========================================================
   DATOS DE LA WEB
   Para agregar un trabajo nuevo: copiá un bloque de DEMOS,
   cambiá los textos y poné la imagen en assets/demos/.
   No hace falta tocar el HTML.
   ========================================================= */

const SITIO = {
  whatsapp: "5492291465773", // formato internacional, sin + ni espacios
  email: "lautarocufre0309@gmail.com",
};

// categoria: "venta" | "catalogo" | "sistema"  (son los filtros de la sección Trabajos)
// imagen: ruta de la captura en 16:10. Si es null, se muestra la maqueta indicada en "maqueta".
// enInicio: true para que aparezca en el carrusel del inicio.
const DEMOS = [
  {
    rubro: "Indumentaria",
    categoria: "venta",
    titulo: "Tienda para marcas de ropa",
    descripcion: "Colección ordenada por categorías, con talles, colores y pedido por WhatsApp.",
    imagen: "assets/demos/ropa.webp",
    mensaje: "una tienda para mi marca de ropa",
    enInicio: true,
  },
  {
    rubro: "Gastronomía",
    categoria: "venta",
    titulo: "Menú con carrito y pedido por WhatsApp",
    descripcion: "El cliente arma su pedido y te llega completo, con el detalle y el total.",
    imagen: "assets/demos/comida.webp",
    mensaje: "un menú con pedidos por WhatsApp para mi local de comida",
    enInicio: true,
  },
  {
    rubro: "Inmobiliarias",
    categoria: "catalogo",
    titulo: "Propiedades con buscador",
    descripcion: "Búsqueda por operación, tipo y zona, con ficha de cada propiedad y consulta directa.",
    imagen: "assets/demos/inmobiliaria.webp",
    mensaje: "una web para mi inmobiliaria",
    enInicio: true,
  },
  {
    rubro: "Concesionarias",
    categoria: "catalogo",
    titulo: "Catálogo de vehículos",
    descripcion: "Stock de autos y motos filtrable por tipo, año y precio, con consulta por unidad.",
    imagen: "assets/demos/autos.webp",
    mensaje: "un catálogo web para mi concesionaria",
    enInicio: true,
  },
  {
    rubro: "Servicios",
    categoria: "sistema",
    titulo: "Reserva de turnos",
    descripcion: "Servicio, día y horario elegidos desde el celular. Para barberías, estéticas y profesionales.",
    imagen: "assets/demos/turnos.webp",
    mensaje: "una web con turnos online para mi negocio",
    enInicio: true,
  },
  {
    rubro: "Gestión",
    categoria: "sistema",
    titulo: "Sistema de ventas y stock",
    descripcion: "Panel para controlar ventas, productos y caja del día. Para panaderías, almacenes y comercios.",
    imagen: null, // cuando tengas la captura: "assets/demos/gestion.webp"
    maqueta: "panel",
    mensaje: "un sistema de gestión para mi comercio",
  },
];
