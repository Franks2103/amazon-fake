export function getCart(){
    return JSON.parse(localStorage.getItem('cart')) || [];
}

export function saveCart(cart){
    localStorage.setItem('cart', JSON.stringify(cart));
}

export function addToCart(product){
    const cart = getCart();
    const item = cart.find(p => p.id === product.id);

    if(item){
        item.qty++;
    }else{
        cart.push({...product, qty: 1});
    }
    saveCart(cart);
}

export function removeFromCart(product){
    let cart = getCart();
    cart = cart.filter(p => p.id !== product.id);
    saveCart(cart);
}


export function getTotal(){
    const cart = getCart();
    return cart.reduce((total, item) => total + item.price * item.qty, 0);
}

export function clearCart(){
    localStorage.removeItem('cart');
}
