document.addEventListener('DOMContentLoaded', () => {
    const products = document.querySelectorAll('.product');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    let total = 0;
    const cart = {};

    products.forEach(product => {
        const button = product.querySelector('button');
        button.addEventListener('click', () => {
            const id = product.dataset.id;
            const name = product.dataset.name;
            const price = parseFloat(product.dataset.price);

            if (cart[id]) {
                cart[id].quantity++;
            } else {
                cart[id] = { name, price, quantity: 1 };
            }

            total += price;
            updateCart();
        });
    });

    function updateCart() {
        cartItems.innerHTML = '';
        for (const id in cart) {
            const item = cart[id];
            const li = document.createElement('li');
            li.textContent = `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`;
            cartItems.appendChild(li);
        }
        cartTotal.textContent = total.toFixed(2);
    }
});
