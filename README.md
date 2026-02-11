JAJAJA 🤝 listo, te dejo un README.md PRO, bien escrito, claro, y con Markdown limpio, como para GitHub sin vergüenza.

Puedes copiar/pegar tal cual 👇

# 🛒 Shop Central — Mini E-commerce (Frontend Only)

Shop Central es un **proyecto de e-commerce frontend** inspirado en tiendas reales tipo Amazon, desarrollado **sin backend**, usando únicamente **HTML, CSS y JavaScript puro**.

El objetivo del proyecto es simular el funcionamiento real de una tienda online, manteniendo una arquitectura clara, entendible y escalable.

---

## 🚀 Características principales

- Catálogo de productos
- Página de detalle de producto
- Carrito de compras funcional
- Checkout fake
- Persistencia con `localStorage`
- Navegación entre páginas
- Diseño responsive
- Frontend realista (no demo básica)

---

## 🧱 Tecnologías utilizadas

- **HTML5** — Estructura del sitio
- **CSS3** — Estilos y diseño responsive
- **JavaScript (Vanilla JS)** — Lógica y estado de la aplicación
- **LocalStorage** — Persistencia del carrito

---

## 📂 Estructura del proyecto

```txt
mini-store/
├── index.html          # Home / productos destacados
├── product.html        # Catálogo completo
├── cart.html           # Carrito de compras
├── checkout.html       # Checkout fake
├── css/
│   └── styles.css      # Estilos globales
├── js/
│   ├── main.js         # DOM y eventos
│   └── cart.js         # Lógica del carrito
└── assets/
    └── imagenes/       # Imágenes de productos

👥 División de trabajo
🎨 HTML & CSS

Maquetación completa de las páginas

Diseño visual y responsive

Estructura semántica

Sin lógica JavaScript

😈 JavaScript

Gestión del carrito

Persistencia con localStorage

Render dinámico del carrito y totales

Manejo de eventos y estado

🛒 Funcionalidades del carrito

Agregar productos desde cualquier página

Evitar duplicados (aumenta cantidad)

Eliminar productos

Calcular total automáticamente

Mantener el carrito entre recargas

🧠 Cómo funciona el estado

El carrito se guarda en localStorage con la siguiente estructura:

[
  {
    id: "1",
    name: "Teclado Mecánico",
    price: 19.99,
    image: "ruta-imagen",
    qty: 1
  }
]


Esto permite:

Persistencia entre páginas

Recuperación automática del estado

Simulación de backend

▶️ Cómo ejecutar el proyecto

Clona o descarga el repositorio

Abre index.html en el navegador
(recomendado usar Live Server)

No se necesita instalación ni dependencias.

🔮 Posibles mejoras futuras

Búsqueda en tiempo real

Filtros por precio y categoría

Modificación de cantidades en el carrito

Contador en el icono del carrito

Página “Gracias por tu compra”

Modo oscuro

Wishlist de productos

📌 Notas finales

Este proyecto está pensado como:

Práctica realista de frontend

Base escalable para agregar backend

Ejemplo de separación clara entre estructura, estilo y lógica
