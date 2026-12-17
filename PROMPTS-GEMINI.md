# Prompts para generar las fotos de las demos (Gemini)

Cada imagen va en `assets/demos/`. Después, en `data.js`, poné la ruta en el campo `imagen` de esa demo (por ejemplo `"assets/demos/gestion.webp"`).

**Formato:** horizontal 16:10 (por ejemplo 1600×1000), en JPG.

---

## 1. Ropa → `ropa.jpg`

```
Captura de pantalla plana de la página de inicio de una tienda online de ropa urbana llamada "NØRTE", vista de escritorio, formato horizontal 16:10. Sin navegador, sin laptop, sin marco: solo la página web ocupando toda la imagen.

Diseño minimalista en blanco y negro, estilo streetwear premium. Arriba, una barra de navegación fina con el logo "NØRTE" a la izquierda y los links "Colección", "Lookbook", "Contacto" y "Carrito (2)" a la derecha. Debajo, un banner grande con la foto de un modelo con buzo con capucha negro sobre fondo de concreto gris, el título grande "DROP 02" en tipografía condensada en negrita y un botón rectangular blanco que dice "Ver colección". Más abajo, una grilla de 4 productos (buzos, remeras, gorros) con fotos de estudio sobre fondo gris claro, nombre corto y precio en pesos argentinos (por ejemplo "$32.000").

Estilo de diseño web profesional real, tipografía limpia, mucho espacio en blanco, sin textos inventados ilegibles, sin marcas reales.
```

## 2. Comida → `comida.jpg`

```
Captura de pantalla plana de una página web de una hamburguesería llamada "FUEGO", vista de escritorio, formato horizontal 16:10. Sin navegador ni dispositivo: solo la web ocupando toda la imagen.

A la izquierda, el menú: encabezado rojo intenso con el nombre "FUEGO" y debajo tarjetas blancas de productos con foto real de hamburguesa, nombre ("Doble smash", "Bacon crispy", "Veggie"), precio en pesos argentinos y un botón circular rojo "+". A la derecha, un panel lateral oscuro titulado "Tu pedido" con el detalle del carrito, una línea de total "$29.000" y un botón verde grande que dice "Pedir por WhatsApp".

Colores: rojo, blanco crema y negro. Fotos de comida apetitosas y realistas. Diseño moderno, limpio y profesional. Sin marcas reales.
```

## 3. Inmobiliaria → `inmobiliaria.jpg`

```
Captura de pantalla plana de la página de inicio de una inmobiliaria llamada "Costa Propiedades", vista de escritorio, formato horizontal 16:10. Sin navegador ni dispositivo: solo la web ocupando toda la imagen.

Arriba, un banner con la foto de una casa moderna con pileta al atardecer y el título elegante en tipografía serif "Encontrá tu próximo hogar". Sobre la foto, una barra de búsqueda blanca con tres selectores ("Operación", "Tipo", "Zona") y un botón dorado "Buscar". Debajo, una fila de 3 tarjetas de propiedades con foto, precio ("USD 98.000", "USD 145.000", "$450.000/mes"), ambientes y metros cuadrados, y un pequeño ícono de ubicación.

Paleta: azul marino, blanco cálido y detalles dorados. Estilo sobrio, elegante y profesional. Sin marcas reales.
```

## 4. Concesionaria → `autos.jpg`

```
Captura de pantalla plana de la página de catálogo de una concesionaria llamada "Ruta Motors", vista de escritorio, formato horizontal 16:10. Sin navegador ni dispositivo: solo la web ocupando toda la imagen.

Fondo oscuro grafito. A la izquierda, una columna de filtros con las opciones "Autos", "Motos", "0 km", "Usados" (con "Autos" seleccionado en rojo) y un control deslizante de precio. A la derecha, una grilla de 6 tarjetas de vehículos con fotos realistas de autos de estudio (sedán, pick-up, hatchback, SUV), cada una con año, kilometraje, tipo de combustible y un botón "Consultar".

Paleta: negro, gris y rojo como acento. Diseño moderno, profesional, tipografía sans-serif limpia. Los autos no deben mostrar logos ni marcas reales.
```

## 5. Sistema de gestión → `gestion.jpg`

```
Captura de pantalla plana de un panel de administración web (dashboard) para un comercio, vista de escritorio, formato horizontal 16:10. Sin navegador ni dispositivo: solo la interfaz ocupando toda la imagen.

A la izquierda, una barra lateral azul marino con el menú "Inicio", "Ventas", "Productos", "Stock", "Caja". Arriba, tres tarjetas de resumen: "Ventas de hoy $248.000", "Pedidos 37", "Stock bajo 4" (el 4 en naranja). En el centro, un gráfico de barras azul de ventas de los últimos 7 días. Abajo, una tabla con las últimas ventas (hora, producto, cantidad, total).

Fondo gris muy claro, tarjetas blancas, estilo SaaS moderno, limpio y profesional, tipografía sans-serif. Números legibles.
```

## 6. Turnos → `turnos.jpg`

```
Captura de pantalla plana de la página de reserva de turnos de una barbería llamada "Barbería Clásica", vista de escritorio, formato horizontal 16:10. Sin navegador ni dispositivo: solo la web ocupando toda la imagen.

A la izquierda, una mitad oscura (marrón casi negro) con foto de fondo de un barbero trabajando, el título en tipografía serif "Reservá tu turno online" y tres botones de servicio: "Corte", "Barba", "Combo" (con "Corte" seleccionado en dorado). A la derecha, una mitad color crema con un calendario mensual de "Diciembre" con un día marcado, una fila de horarios disponibles ("10:00", "11:30", "15:00", con "11:30" seleccionado) y un botón oscuro ancho que dice "Confirmar turno".

Paleta: marrón oscuro, crema y dorado. Estilo clásico y elegante, diseño profesional. Sin marcas reales.
```

---

## Consejos

- **Si sale con un navegador o una laptop alrededor**, pedile: *"Quitá el dispositivo y el marco, quiero solo la captura de la página web a pantalla completa."*
- **Si el texto sale deformado**, pedile que corrija solo esa parte: *"Corregí el texto del botón para que diga exactamente 'Pedir por WhatsApp'."* Las IA todavía fallan con el texto chico, así que revisá cada imagen antes de publicarla.
- **Si no sale en 16:10**, recortala después (por ejemplo con photopea.com, que es gratis).
- **Pesá menos de 300 KB por imagen** para que la web cargue rápido. Podés comprimirlas en squoosh.app.
- Son **demos conceptuales**, y la web ya las presenta así. Cuando tengas trabajos reales (como Bakano's), reemplazalos por capturas de verdad.
