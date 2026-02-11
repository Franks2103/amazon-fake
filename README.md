# 🛒 Shop Central — Mini E-commerce (Frontend Only)

Shop Central es un **proyecto de e-commerce frontend** inspirado en tiendas reales tipo Amazon, desarrollado **sin backend**, utilizando únicamente **HTML, CSS y JavaScript puro**.

El objetivo principal del proyecto es simular el comportamiento real de una tienda online, manteniendo una arquitectura clara, entendible y escalable, enfocada en buenas prácticas de frontend.

---

## 🚀 Características

- Catálogo de productos
- Página de detalle de producto
- Carrito de compras funcional
- Checkout fake
- Persistencia de datos con `localStorage`
- Navegación entre páginas
- Diseño responsive
- Frontend realista (no demo básica)

---

## 🧱 Tecnologías utilizadas

- **HTML5** — Estructura y contenido
- **CSS3** — Estilos y diseño responsive
- **JavaScript (Vanilla JS)** — Lógica y manejo del estado
- **LocalStorage** — Persistencia del carrito de compras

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
│   ├── main.js         # Manejo del DOM y eventos
│   └── cart.js         # Lógica del carrito
└── assets/
    └── imagenes/       # Imágenes de productos
```
## 👥 División de responsabilidades

### 🎨 HTML & CSS
- Maquetación completa de todas las páginas  
- Diseño visual y responsive  
- Estructura semántica  
- Sin lógica JavaScript  

### 😈 JavaScript
- Gestión del carrito de compras  
- Persistencia de datos con `localStorage`  
- Render dinámico de productos y carrito  
- Manejo de eventos y estado global  

---

## 🛒 Funcionalidades del carrito
- Agregar productos desde cualquier página  
- Evitar duplicados (incrementa cantidad)  
- Eliminar productos del carrito  
- Calcular total automáticamente  
- Mantener el carrito entre recargas y páginas  

---

## 🧠 Gestión del estado

El estado del carrito se guarda en `localStorage` utilizando la siguiente estructura:

```js
[
  {
    "id": "1",
    "name": "Teclado Mecánico",
    "price": 19.99,
    "image": "ruta-imagen",
    "qty": 1
  }
]
```
