// Загрузка товаров на главной странице
async function loadProducts() {
    try {
        const res = await fetch('/admin/api/products.php');
        const data = await res.json();
        if (data.success) {
            const productsGrid = document.querySelector('.products-grid');
            if (productsGrid) {
                let html = '';
                data.products.forEach(product => {
                    // Фиктивные значения для красивого шаблона
                    const isSale = true; // Всегда "Акция"
                    const oldPrice = Math.round(product.price * 1.2); // Старая цена на 20% выше
                    const type = product.name.toLowerCase().includes('электр') ? 'Электрический' : (product.name.toLowerCase().includes('уголь') ? 'Угольный' : 'Газовый');
                    const typeIcon = type === 'Электрический' ? '⚡' : (type === 'Угольный' ? '🔥' : '⛽');
                    const rating = 4 + Math.random(); // 4.0-5.0
                    const reviews = 10 + Math.floor(Math.random() * 20); // 10-30 отзывов

                    html += `
                        <div class="product-card">
                            ${isSale ? '<div class="product-badge">Акция</div>' : ''}
                            <img src="${product.image}" alt="${product.name}" class="product-image">
                            <div class="product-info">
                                <h3>${product.name}</h3>
                                <div class="product-rating">
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star-half-alt"></i>
                                    <span>(${reviews})</span>
                                </div>
                                <div style="margin-bottom:4px; color:#666; font-size:15px;">
                                    ${typeIcon} ${type}
                                </div>
                                <p class="product-desc">${product.description}</p>
                                <div class="product-price">
                                    <span style="text-decoration:line-through;color:#888;">${oldPrice.toLocaleString()} ₽</span>
                                    <span style="color:#ff6b35;font-weight:600;font-size:20px;"> ${product.price.toLocaleString()} ₽</span>
                                </div>
                                ${product.stock > 0 ? 
                                    `<button class="btn btn-primary add-to-cart" data-id="${product.id}">В корзину</button>` :
                                    `<button class="btn btn-outline" disabled>Нет в наличии</button>`
                                }
                            </div>
                        </div>
                    `;
                });
                productsGrid.innerHTML = html;

                // Добавляем обработчики для кнопок "В корзину"
                document.querySelectorAll('.add-to-cart').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const productId = e.target.dataset.id;
                        addToCart(productId);
                    });
                });
            }
        } else {
            console.error('Ошибка загрузки товаров:', data.message);
        }
    } catch (e) {
        console.error('Ошибка сервера:', e);
    }
}

// Добавление товара в корзину
async function addToCart(productId) {
    try {
        const res = await fetch('api/cart.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ product_id: productId, quantity: 1 })
        });
        const data = await res.json();
        if (data.success) {
            updateCartCount(data.cart_count);
            alert('Товар добавлен в корзину');
        } else {
            alert(data.message || 'Ошибка добавления в корзину');
        }
    } catch (e) {
        console.error('Ошибка сервера:', e);
        alert('Ошибка сервера');
    }
}

// Обновление счетчика корзины
function updateCartCount(count) {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = count;
    }
}

// Загружаем товары при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
}); 