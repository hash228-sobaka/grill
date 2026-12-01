document.addEventListener('DOMContentLoaded', function() {
    // Элементы DOM
    const cartItemsList = document.getElementById('cart-items-list');
    const cartEmpty = document.getElementById('cart-empty');
    const recommendations = document.getElementById('recommendations');
    const totalItemsEl = document.getElementById('total-items');
    const subtotalEl = document.getElementById('subtotal');
    const deliveryEl = document.getElementById('delivery');
    const totalEl = document.getElementById('total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const promoCodeInput = document.getElementById('promo-code');
    const applyPromoBtn = document.getElementById('apply-promo');
    const promoMessage = document.getElementById('promo-message');
    const orderModal = document.getElementById('order-modal');
    const modalClose = document.getElementById('modal-close');
    const orderForm = document.getElementById('order-form');

    // Инициализация корзины
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let promoDiscount = 0;
    let deliveryCost = 0;

    // Отображение корзины
    function renderCart() {
        // Очищаем список
        cartItemsList.innerHTML = '';
        
        // Проверяем пустую корзину
        if (cart.length === 0) {
            cartEmpty.style.display = 'flex';
            cartItemsList.style.display = 'none';
            checkoutBtn.disabled = true;
        } else {
            cartEmpty.style.display = 'none';
            cartItemsList.style.display = 'block';
            checkoutBtn.disabled = false;
            
            // Добавляем товары
            cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.dataset.id = item.id;
                cartItem.innerHTML = `
                    <div class="item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="item-details">
                        <h3>${item.name}</h3>
                        <div class="item-price">${item.price.toLocaleString()} ₽</div>
                    </div>
                    <div class="item-quantity">
                        <button class="quantity-btn minus"><i class="fas fa-minus"></i></button>
                        <input type="number" value="${item.quantity}" min="1">
                        <button class="quantity-btn plus"><i class="fas fa-plus"></i></button>
                    </div>
                    <div class="item-total">${(item.price * item.quantity).toLocaleString()} ₽</div>
                    <button class="item-remove"><i class="fas fa-times"></i></button>
                `;
                cartItemsList.appendChild(cartItem);
            });
        }
        
        // Обновляем итоги
        updateTotals();
        
        // Добавляем обработчики событий
        addCartEventListeners();

        // После блока корзины добавляю визуальный блок:
        const visualBlock = document.createElement('div');
        visualBlock.className = 'cart-visual-block';
        visualBlock.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin:32px 0 0 0;">
                <i class="fas fa-smile-beam" style="font-size:2.2rem;color:#ff6b35;"></i>
                <span style="font-size:1.2rem;color:#444;">Приятных покупок!</span>
            </div>
        `;
        cartItemsList.parentNode.appendChild(visualBlock);
    }

    // Обновление итоговой суммы
    function updateTotals() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        // Доставка бесплатна от 30000 ₽
        deliveryCost = subtotal >= 30000 ? 0 : 500;
        
        const total = subtotal - (subtotal * promoDiscount) + deliveryCost;
        
        totalItemsEl.textContent = totalItems;
        subtotalEl.textContent = subtotal.toLocaleString() + ' ₽';
        deliveryEl.textContent = deliveryCost === 0 ? 'Бесплатно' : '500 ₽';
        totalEl.textContent = total.toLocaleString() + ' ₽';
        
        // Обновляем счетчик в шапке
        updateHeaderCart(totalItems);
    }

    // Обновление счетчика в шапке
    function updateHeaderCart(count) {
        document.querySelectorAll('.cart-count').forEach(el => {
            el.textContent = count;
        });
    }

    // Добавление обработчиков событий для корзины
    function addCartEventListeners() {
        // Удаление товара
        document.querySelectorAll('.item-remove').forEach(btn => {
            btn.addEventListener('click', function() {
                const itemId = parseInt(this.closest('.cart-item').dataset.id);
                removeFromCart(itemId);
            });
        });
        
        // Уменьшение количества
        document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
            btn.addEventListener('click', function() {
                const input = this.nextElementSibling;
                if (parseInt(input.value) > 1) {
                    input.value = parseInt(input.value) - 1;
                    updateCartItem(this);
                }
            });
        });
        
        // Увеличение количества
        document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
            btn.addEventListener('click', function() {
                const input = this.previousElementSibling;
                input.value = parseInt(input.value) + 1;
                updateCartItem(this);
            });
        });
        
        // Ручное изменение количества
        document.querySelectorAll('.item-quantity input').forEach(input => {
            input.addEventListener('change', function() {
                if (parseInt(this.value) < 1) this.value = 1;
                updateCartItem(this);
            });
        });
    }

    // Удаление товара из корзины
    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        saveCart();
        renderCart();
    }

    // Обновление товара в корзине
    function updateCartItem(element) {
        const cartItem = element.closest('.cart-item');
        const itemId = parseInt(cartItem.dataset.id);
        const quantity = parseInt(cartItem.querySelector('.item-quantity input').value);
        
        const item = cart.find(item => item.id === itemId);
        if (item) {
            item.quantity = quantity;
            saveCart();
            updateTotals();
            
            // Обновляем итоговую цену для этого товара
            cartItem.querySelector('.item-total').textContent = (item.price * item.quantity).toLocaleString() + ' ₽';
        }
    }

    // Сохранение корзины в localStorage
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    // Применение промокода
    function applyPromoCode() {
        const promoCode = promoCodeInput.value.trim();
        
        // Проверяем промокоды
        if (promoCode === 'GRILL10') {
            promoDiscount = 0.1; // 10% скидка
            promoMessage.textContent = 'Промокод применен! Скидка 10%';
            promoMessage.style.color = 'green';
        } else if (promoCode === 'GRILL5') {
            promoDiscount = 0.05; // 5% скидка
            promoMessage.textContent = 'Промокод применен! Скидка 5%';
            promoMessage.style.color = 'green';
        } else if (promoCode) {
            promoMessage.textContent = 'Промокод недействителен';
            promoMessage.style.color = 'red';
            promoDiscount = 0;
        } else {
            promoMessage.textContent = '';
            promoDiscount = 0;
        }
        
        updateTotals();
    }

    // Показ уведомления
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Обработка отправки заказа
    async function submitOrder(e) {
        e.preventDefault();
        
        // Проверяем, есть ли товары в корзине
        if (cart.length === 0) {
            showNotification('Корзина пуста!', 'error');
            return;
        }

        // Получаем данные формы
        const formData = {
            name: document.getElementById('customer-name').value,
            phone: document.getElementById('customer-phone').value,
            email: document.getElementById('customer-email').value,
            address: document.getElementById('customer-address').value,
            items: cart.map(item => ({
                id: item.id,
                quantity: item.quantity,
                price: item.price
            })),
            total: parseFloat(totalEl.textContent.replace(/[^\d.-]/g, ''))
        };

        try {
            const response = await fetch('process_order.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (result.success) {
                // Очищаем корзину
                cart = [];
                saveCart();
                renderCart();
                
                // Показываем сообщение об успехе
                showNotification('Заказ успешно оформлен!');
                
                // Перенаправляем на страницу успешного заказа
                window.location.href = `order-success.html?id=${result.order_id}`;
            } else {
                showNotification(result.message, 'error');
            }
        } catch (error) {
            showNotification('Произошла ошибка при оформлении заказа', 'error');
            console.error('Error:', error);
        }
    }

    // Инициализация
    function init() {
        renderCart();
        
        // Добавляем обработчик отправки формы
        if (orderForm) {
            orderForm.addEventListener('submit', submitOrder);
        }
        
        // Обработчики событий
        applyPromoBtn.addEventListener('click', applyPromoCode);
        checkoutBtn.addEventListener('click', submitOrder);
        modalClose.addEventListener('click', closeModal);
        
        // Закрытие модального окна при клике вне его
        orderModal.addEventListener('click', function(e) {
            if (e.target === orderModal) {
                closeModal();
            }
        });
        
        // Закрытие при нажатии ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal();
            }
        });
    }

    init();
});