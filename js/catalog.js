document.addEventListener('DOMContentLoaded', function() {
    // Товары для каталога
    const products = [
        {
            id: 1,
            name: "Weber Spirit II E-310",
            type: "gas",
            brand: "weber",
            price: 34990,
            oldPrice: 37990,
            rating: 4.5,
            reviews: 24,
            image: "img/cat/4.webp",
            description: "Газовый гриль с 3 конфорками, площадь приготовления 529 кв.см",
            badge: "Топ продаж",
            specs: {
                type: "Газовый",
                area: "529 кв.см",
                power: "3 конфорки"
            }
        },
        {
            id: 2,
            name: "Char-Broil Performance 650",
            type: "gas",
            brand: "char-broil",
            price: 42500,
            rating: 4,
            reviews: 18,
            image: "img/cat/6.webp",
            description: "Газовый гриль с 4 конфорками, площадь приготовления 650 кв.см",
            specs: {
                type: "Газовый",
                area: "650 кв.см",
                power: "4 конфорки"
            }
        },
        {
            id: 3,
            name: "Broil King Baron S490",
            type: "gas",
            brand: "broil-king",
            price: 56990,
            rating: 5,
            reviews: 32,
            image: "img/cat/2.jpg",
            description: "Мощный газовый гриль с 4 конфорками и боковой горелкой",
            badge: "Новинка",
            specs: {
                type: "Газовый",
                area: "720 кв.см",
                power: "4 конфорки"
            }
        },
        {
            id: 4,
            name: "Weber Original Kettle",
            type: "charcoal",
            brand: "weber",
            price: 14990,
            rating: 5,
            reviews: 45,
            image: "img/cat/1.webp",
            description: "Классический угольный гриль, диаметр 57 см",
            specs: {
                type: "Угольный",
                diameter: "57 см"
            }
        },
        {
            id: 5,
            name: "Napoleon Rogue 525",
            type: "gas",
            brand: "napoleon",
            price: 48500,
            rating: 4.5,
            reviews: 21,
            image: "img/cat/5.webp",
            description: "Газовый гриль с 4 конфорками, площадь приготовления 525 кв.см",
            specs: {
                type: "Газовый",
                area: "525 кв.см",
                power: "4 конфорки"
            }
        },
        {
            id: 6,
            name: "Tefal GC306012",
            type: "electric",
            brand: "tefal",
            price: 16990,
            oldPrice: 19990,
            rating: 4,
            reviews: 15,
            image: "img/cat/7.jpg",
            description: "Электрический гриль с антипригарным покрытием, 2400 Вт",
            badge: "Акция",
            specs: {
                type: "Электрический",
                power: "2400 Вт"
            }
        },
        {
            id: 7,
            name: "Weber Q1200",
            type: "gas",
            brand: "weber",
            price: 24990,
            rating: 4.5,
            reviews: 28,
            image: "img/cat/3.jpg",
            description: "Компактный газовый гриль, идеален для дачи",
            specs: {
                type: "Газовый",
                area: "420 кв.см"
            }
        },
        {
            id: 8,
            name: "Char-Griller E3001",
            type: "charcoal",
            brand: "char-broil",
            price: 12990,
            rating: 4,
            reviews: 12,
            image: "img/cat/8.webp",
            description: "Угольный гриль с регулируемой высотой решетки",
            specs: {
                type: "Угольный",
                diameter: "50 см"
            }
        }
    ];

    // Элементы DOM
    const productsGrid = document.querySelector('.products-grid');
    const filterToggle = document.querySelector('.filter-toggle');
    const filtersPanel = document.querySelector('.filters-panel');
    const applyFiltersBtn = document.querySelector('.apply-filters');
    const resetFiltersBtn = document.querySelector('.reset-filters');
    const sortSelect = document.getElementById('sort-by');
    const cartCount = document.querySelector('.cart-count');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Переключение видимости фильтров на мобильных
    if (filterToggle) {
        filterToggle.addEventListener('click', function() {
            filtersPanel.classList.toggle('active');
        });
    }

    // Загрузка товаров из базы данных
    async function loadProducts() {
        try {
            const response = await fetch('get_products.php');
            const data = await response.json();
            
            if (data.success) {
                renderProducts(data.products);
            } else {
                showError('Ошибка при загрузке товаров');
            }
        } catch (error) {
            showError('Ошибка при загрузке товаров');
        }
    }

    // Отображение товаров
    function renderProducts(products) {
        productsGrid.innerHTML = '';
        
        if (products.length === 0) {
            productsGrid.innerHTML = '<p class="no-results">По вашему запросу ничего не найдено</p>';
            return;
        }

        products.forEach(product => {
            const ratingStars = renderRatingStars(product.rating);
            
            let badge = '';
            if (product.badge) {
                badge = `<div class="product-badge">${product.badge}</div>`;
            }

            let oldPrice = '';
            if (product.oldPrice) {
                oldPrice = `<span class="old-price">${product.oldPrice.toLocaleString()} ₽</span>`;
            }

            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                ${badge}
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="product-rating">
                        ${ratingStars}
                        <span>(${product.reviews})</span>
                    </div>
                    <div class="product-meta">
                        <span><i class="fas fa-${getTypeIcon(product.type)}"></i> ${product.specs.type}</span>
                        ${product.specs.area ? `<span><i class="fas fa-ruler-combined"></i> ${product.specs.area}</span>` : ''}
                    </div>
                    <div class="product-price">
                        ${oldPrice}
                        <span>${product.price.toLocaleString()} ₽</span>
                    </div>
                    <button class="btn btn-primary add-to-cart" data-id="${product.id}" 
                            data-name="${product.name}" 
                            data-price="${product.price}"
                            data-image="${product.image}">
                        В корзину
                    </button>
                </div>
            `;

            productsGrid.appendChild(productCard);
        });

        // Добавляем обработчики для кнопок
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', addToCart);
        });
    }

    // Рендер звезд рейтинга
    function renderRatingStars(rating) {
        let stars = '';
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        
        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                stars += '<i class="fas fa-star"></i>';
            } else if (i === fullStars + 1 && hasHalfStar) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        
        return stars;
    }

    // Получение иконки для типа гриля
    function getTypeIcon(type) {
        switch(type) {
            case 'gas': return 'fire';
            case 'charcoal': return 'coal';
            case 'electric': return 'bolt';
            default: return 'fire';
        }
    }

    // Фильтрация товаров
    function filterProducts() {
        const selectedTypes = Array.from(document.querySelectorAll('input[name="grill-type"]:checked')).map(el => el.value);
        const selectedBrands = Array.from(document.querySelectorAll('input[name="brand"]:checked')).map(el => el.value);
        const minPrice = parseInt(document.getElementById('min-price').value) || 0;
        const maxPrice = parseInt(document.getElementById('max-price').value) || Infinity;
        const sortBy = sortSelect.value;

        let filteredProducts = products.filter(product => {
            // Фильтр по типу
            if (!selectedTypes.includes('all') && !selectedTypes.includes(product.type)) {
                return false;
            }
            
            // Фильтр по бренду
            if (!selectedBrands.includes('all') && !selectedBrands.includes(product.brand)) {
                return false;
            }
            
            // Фильтр по цене
            if (product.price < minPrice || product.price > maxPrice) {
                return false;
            }
            
            return true;
        });

        // Сортировка
        switch(sortBy) {
            case 'price-asc':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                // Здесь можно добавить сортировку по дате, если есть такое поле
                break;
            case 'rating':
                filteredProducts.sort((a, b) => b.rating - a.rating);
                break;
            default: // По популярности
                filteredProducts.sort((a, b) => b.reviews - a.reviews);
        }

        renderProducts(filteredProducts);
    }

    // Сброс фильтров
    function resetFilters() {
        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = checkbox.value === 'all';
        });
        
        document.getElementById('min-price').value = '';
        document.getElementById('max-price').value = '';
        sortSelect.value = 'popular';
        
        filterProducts();
    }

    // Добавление в корзину
    function addToCart(event) {
        const button = event.target;
        const product = {
            id: parseInt(button.dataset.id),
            name: button.dataset.name,
            price: parseFloat(button.dataset.price),
            image: button.dataset.image,
            quantity: 1
        };

        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push(product);
        }

        // Обновляем localStorage и счетчик
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        // Анимация добавления
        showNotification('Товар добавлен в корзину');
    }

    // Обновление счетчика корзины
    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }

    // Уведомления
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    function showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        productsGrid.appendChild(errorDiv);
    }

    // Инициализация
    function init() {
        // Загрузка параметров из URL
        const urlParams = new URLSearchParams(window.location.search);
        const typeParam = urlParams.get('type');
        
        if (typeParam) {
            document.querySelector(`input[name="grill-type"][value="${typeParam}"]`).checked = true;
            document.querySelector('input[name="grill-type"][value="all"]').checked = false;
        }

        // Обработчики событий
        applyFiltersBtn.addEventListener('click', filterProducts);
        resetFiltersBtn.addEventListener('click', resetFilters);
        sortSelect.addEventListener('change', filterProducts);
        
        // Первоначальная загрузка товаров
        filterProducts();
        updateCartCount();
    }

    function init() {
        // Загрузка параметров из URL
        const urlParams = new URLSearchParams(window.location.search);
        const typeParam = urlParams.get('type');
        
        // Обработчики событий для фильтров и сортировки
        if (applyFiltersBtn) applyFiltersBtn.addEventListener('click', filterProducts);
        if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetFilters);
        if (sortSelect) sortSelect.addEventListener('change', filterProducts);

        // 1. Привязываем кнопки "В корзину" к товарам, которые УЖЕ есть в HTML
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', addToCart);
        });

        // 2. Запускаем фильтрацию при старте ТОЛЬКО если в ссылке передан тип гриля (например, ?type=gas)
        if (typeParam) {
            const typeCheckbox = document.querySelector(`input[name="grill-type"][value="${typeParam}"]`);
            const allCheckbox = document.querySelector('input[name="grill-type"][value="all"]');
            if (typeCheckbox) typeCheckbox.checked = true;
            if (allCheckbox) allCheckbox.checked = false;
            filterProducts();
        }
        
        // Обновляем счетчик корзины в шапке
        if (cartCount) updateCartCount();
    }
});
