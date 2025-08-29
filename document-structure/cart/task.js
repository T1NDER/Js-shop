const cart = document.querySelector(".cart");
const cartProducts = document.querySelector(".cart__products");
const products = document.querySelectorAll(".product");

function setupQuantityControls() {
    products.forEach(product => {
        const decBtn = product.querySelector('.product__quantity-control_dec');
        const incBtn = product.querySelector('.product__quantity-control_inc');
        const quantityValue = product.querySelector('.product__quantity-value');
        
        decBtn.addEventListener('click', () => {
            let value = parseInt(quantityValue.textContent);
            if (value > 1) {
                quantityValue.textContent = value - 1;
            }
        });
        
        incBtn.addEventListener('click', () => {
            let value = parseInt(quantityValue.textContent);
            quantityValue.textContent = value + 1;
        });
        
        const addBtn = product.querySelector('.product__add');
        addBtn.addEventListener('click', () => {
            addToCart(product);
        });
    });
}


function addToCart(product) {

    const productId = product.getAttribute('data-id');
    const productImage = product.querySelector('.product__image').src;
    const quantity = parseInt(product.querySelector('.product__quantity-value').textContent);
    
    
    const existingProduct = cartProducts.querySelector(`.cart__product[data-id="${productId}"]`);
    
    if (existingProduct) {
    
        const countElement = existingProduct.querySelector('.cart__product-count');
        const currentCount = parseInt(countElement.textContent);
        countElement.textContent = currentCount + quantity;
    } else {
        
        const cartProduct = document.createElement("div");
        const cartProductImg = document.createElement("img");
        const cartProductCount = document.createElement("div");

        cartProduct.className = "cart__product";
        cartProductImg.className = "cart__product-image";
        cartProductCount.className = "cart__product-count";

        cartProduct.setAttribute("data-id", productId);
        cartProductImg.setAttribute("src", productImage);
        cartProductCount.textContent = quantity;
        
        cartProduct.appendChild(cartProductImg);
        cartProduct.appendChild(cartProductCount);
        cartProducts.appendChild(cartProduct);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    setupQuantityControls();
});