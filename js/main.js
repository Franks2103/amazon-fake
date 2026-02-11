import { getCart, addToCart, removeFromCart, getTotal, clearCart } from './cart.js';

// Cargar productos desde JSON
let products = [];

async function loadProducts() {
    try {
        const response = await fetch('data/products.json');
        products = await response.json();
        renderProducts();
    } catch (error) {
        console.error('Error cargando productos:', error);
    }
}

// Función para renderizar un producto
function renderProduct(product) {
    const div = document.createElement('div');
    div.className = 'product-item';
    div.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>$${product.price.toFixed(2)}</p>
        <button class="add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-image="${product.image}">Add to Cart</button>
    `;
    return div;
}

// Renderizar productos en las páginas
function renderProducts() {
    // Renderizar productos destacados en index.html
    const featuredList = document.querySelector('.featured-products .product-list');
    if (featuredList) {
        featuredList.innerHTML = '';
        const featuredProducts = products.filter(p => p.category === 'featured');
        featuredProducts.forEach(product => {
            featuredList.appendChild(renderProduct(product));
        });
    }

    // Renderizar nuevos productos en index.html
    const newArrivalsList = document.querySelector('.new-arrivals .product-list');
    if (newArrivalsList) {
        newArrivalsList.innerHTML = '';
        const newProducts = products.filter(p => p.category === 'new');
        newProducts.forEach(product => {
            newArrivalsList.appendChild(renderProduct(product));
        });
    }

    // Renderizar más vendidos en index.html
    const bestSellersList = document.querySelector('.best-sellers .product-list');
    if (bestSellersList) {
        bestSellersList.innerHTML = '';
        const bestProducts = products.filter(p => p.category === 'bestseller');
        bestProducts.forEach(product => {
            bestSellersList.appendChild(renderProduct(product));
        });
    }

    // Renderizar todos los productos en product.html (solo si no estamos en index.html)
    const allProductsList = document.querySelector('main section .product-list');
    if (allProductsList && !featuredList) {
        allProductsList.innerHTML = '';
        products.forEach(product => {
            allProductsList.appendChild(renderProduct(product));
        });
    }

    // Agregar event listeners a los botones de agregar al carrito
    attachCartListeners();
}

// Función para agregar event listeners a los botones de agregar al carrito
let cartListenerAttached = false;

function attachCartListeners() {
    // Usar delegación de eventos solo una vez para evitar listeners duplicados
    if (!cartListenerAttached) {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart')) {
                const button = e.target;
                const product = {
                    id: button.dataset.id,
                    name: button.dataset.name,
                    price: Number(button.dataset.price),
                    image: button.dataset.image,
                };

                addToCart(product);
                alert('Producto agregado al carrito');
            }
        });
        cartListenerAttached = true;
    }
}

// Cargar productos cuando se carga la página
loadProducts();


const cartContainer = document.querySelector('.carrito-lista');
if(cartContainer){
    const cart = getCart();
    cartContainer.innerHTML = '';

    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>${item.price}</p>
            <input type="number" value="${item.qty}" min="1">
            <button>Remove</button>
        `;
        div.querySelector('button').addEventListener('click', () => {
            removeFromCart(item);
            location.reload();
        });
        cartContainer.appendChild(div);
    });
    document.getElementById('total').textContent = getTotal().toFixed(2);
}


const checkoutTotal = document.getElementById('checkout-total');
if(checkoutTotal){
    checkoutTotal.textContent = getTotal().toFixed(2);
}

// Renderizar productos en el checkout
const checkoutList = document.querySelector('.checkout-lista');
if(checkoutList){
    const cart = getCart();
    checkoutList.innerHTML = '';
    
    if(cart.length === 0){
        checkoutList.innerHTML = '<p>No hay productos en el carrito. <a href="product.html">Ir a productos</a></p>';
    } else {
        cart.forEach(item => {
            const div = document.createElement('div');
            div.className = 'checkout-item';
            div.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>Precio: $${item.price.toFixed(2)}</p>
                <p>Cantidad: ${item.qty}</p>
                <p>Subtotal: $${(item.price * item.qty).toFixed(2)}</p>
            `;
            checkoutList.appendChild(div);
        });
    }
}

// Manejar el submit del formulario de checkout
const checkoutForm = document.querySelector('.checkout-confirmation');
if(checkoutForm){
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const cart = getCart();
        if(cart.length === 0){
            alert('El carrito está vacío');
            return;
        }
        
        const formData = new FormData(checkoutForm);
        const name = formData.get('name');
        const address = formData.get('address');
        const payment = formData.get('payment');
        
        if(!name || !address || !payment){
            alert('Por favor completa todos los campos');
            return;
        }
        
        // Simular procesamiento de compra
        alert(`¡Compra realizada con éxito!\n\nNombre: ${name}\nDirección: ${address}\nMétodo de pago: ${payment}\nTotal: $${getTotal().toFixed(2)}\n\nGracias por tu compra!`);
        
        // Limpiar el carrito después de la compra
        clearCart();
        
        // Redirigir a la página principal después de 1 segundo
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    });
}