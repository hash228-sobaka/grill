document.addEventListener('DOMContentLoaded', function() {
    // Товары для каталога (оптимизированы под задание №7: ЧПУ, миниатюры, alt, title)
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
            image: "img/cat/gazovyj-gril-weber-spirit-2-e310.webp",
            miniImage: "img/cat/mini-gazovyj-gril-weber-spirit-2-e310.webp",
            alt: "Газовый гриль Weber Spirit II E-310 на тележке",
            title: "Газовый гриль Weber Spirit II E-310 с тремя горелками и складными столиками",
            caption: "Газовый гриль Weber Spirit II E-310, 3 конфорки",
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
            image: "img/cat/gazovyj-gril-char-broil-performance-650.webp",
            miniImage: "img/cat/mini-gazovyj-gril-char-broil-performance-650.webp",
            alt: "Газовый гриль Char-Broil Performance 650",
            title: "Газовый гриль Char-Broil Performance 650 с инфракрасной системой приготовления",
            caption: "Газовый гриль Char-Broil Performance 650",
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
            image: "img/cat/gazovyj-gril-broil-king-baron-s490.jpg",
            miniImage: "img/cat/mini-gazovyj-gril-broil-king-baron-s490.jpg",
            alt: "Стальной газовый гриль Broil King Baron S490",
            title: "Мощный газовый гриль Broil King Baron S490 с 4 конфорками и боковой горелкой",
            caption: "Газовый гриль Broil King Baron S490, 4 конфорки",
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
            image: "img/cat/ugolnyj-gril-weber-original-kettle.webp",
            miniImage: "img/cat/mini-ugolnyj-gril-weber-original-kettle.webp",
            alt: "Угольный гриль Weber Original Kettle черного цвета",
            title: "Классический сферический угольный гриль Weber Original Kettle диаметром 57 см",
            caption: "Угольный гриль Weber Original Kettle, 57 см",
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
            image: "img/cat/gazovyj-gril-napoleon-rogue-525.webp",
            miniImage: "img/cat/mini-gazovyj-gril-napoleon-rogue-525.webp",
            alt: "Черный газовый гриль Napoleon Rogue 525",
            title: "Четырехгорелочный газовый гриль Napoleon Rogue 525 с чугунными решетками",
            caption: "Газовый гриль Napoleon Rogue 525, 4 конфорки",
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
            image: "img/cat/elektrogril-tefal-gc306012.jpg",
            miniImage: "img/cat/mini-elektrogril-tefal-gc306012.jpg",
            alt: "Электрический гриль Tefal GC306012",
            title: "Настольный электрический прижимной гриль Tefal GC306012 мощностью 2400 Вт",
            caption: "Электрический гриль Tefal GC306012, 2400 Вт",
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
            image: "img/cat/gazovyj-gril-weber-q1200.jpg",
            miniImage: "img/cat/mini-gazovyj-gril-weber-q1200.jpg",
            alt: "Компактный газовый гриль Weber Q1200",
            title: "Компактный портативный газовый гриль Weber Q1200 для дачи и пикников",
            caption: "Компактный газовый гриль Weber Q1200",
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
            image: "img/cat/ugolnyj-gril-char-griller-e3001.webp",
            miniImage: "img/cat/mini-ugolnyj-gril-char-griller-e3001.webp",
            alt: "Угольный гриль Char-Griller E3001 на колесах",
            title: "Угольный гриль-барбекю Char-Griller E3001 с регулировкой высоты решетки",
            caption: "Угольный гриль Char-Griller E3001, 50 см",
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
    if (filterToggle && filtersPanel) {
        filterToggle.addEventListener('click', function() {
            filtersPanel.classList.toggle('active');
        });
    }

    // Отображение товаров при использовании фильтров/сортировки
    function renderProducts(productsList) {
        if (!productsGrid) return;
        productsGrid.innerHTML = '';
        
        if (productsList.length === 0) {
            productsGrid.innerHTML = '<p class="no-results">По вашему запросу ничего не найдено</p>';
            return;
        }

        productsList.forEach(product => {
            const ratingStars = renderRatingStars(product.rating);
            const badge = product.badge ? `<div class="product-badge">${product.badge}</div>` : '';
            const oldPrice = product.oldPrice ? `<span class="old-price">${product.oldPrice.toLocaleString()} ₽</span>` : '';

            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.setAttribute('itemscope', '');
            productCard.setAttribute('itemtype', 'https://schema.org');
            
            productCard.innerHTML = `
                ${badge}
                <figure class="product-figure">
                    <a href="${product.image}" 
                       class="example-image-link" 
                       data-lightbox="grill-catalog" 
                       title="${product.title}"
                       itemprop="contentUrl">
                        <img src="${product.miniImage}" 
                             alt="${product.alt}" 
                             class="product-image"
                             itemprop="thumbnailUrl">
                    </a>
                    <figcaption itemprop="caption">${product.caption}</figcaption>
                </figure>
                <meta itemprop="name" content="${product.name}">
                <meta itemprop="description" content="${product.description}">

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
В корзину


`;
productsGrid.appendChild(productCard);
});
// Добавляем обработчики для новых кнопок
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
stars += '';
} else if (i === fullStars + 1 && hasHalfStar) {
stars += '';
} else {
stars += '';
}
}
return stars;
}
// Получение иконки для типа гриля
function getTypeIcon(type) {
switch(type) {
case 'gas': return 'fire';
case 'charcoal': return 'fire';
case 'electric': return 'bolt';
default: return 'fire';
}
}
// Фильтрация товаров
function filterProducts() {
const selectedTypes = Array.from(document.querySelectorAll('input[name="grill-type"]:checked')).map(el => el.value);
const selectedBrands = Array.from(document.querySelectorAll('input[name="brand"]:checked')).map(el => el.value);
const minPriceInput = document.getElementById('min-price');
const maxPriceInput = document.getElementById('max-price');
const minPrice = minPriceInput ? (parseInt(minPriceInput.value) || 0) : 0;
const maxPrice = maxPriceInput ? (parseInt(maxPriceInput.value) || Infinity) : Infinity;
const sortBy = sortSelect ? sortSelect.value : 'popular';
let filteredProducts = products.filter(product => {
if (selectedTypes.length && !selectedTypes.includes('all') && !selectedTypes.includes(product.type)) {
return false;
}
if (selectedBrands.length && !selectedBrands.includes('all') && !selectedBrands.includes(product.brand)) {
return false;
}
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
filteredProducts.sort((a, b) => b.id - a.id);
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
const minPriceInput = document.getElementById('min-price');
const maxPriceInput = document.getElementById('max-price');
if (minPriceInput) minPriceInput.value = '';
if (maxPriceInput) maxPriceInput.value = '';
if (sortSelect) sortSelect.value = 'popular';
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
localStorage.setItem('cart', JSON.stringify(cart));
updateCartCount();
showNotification('Товар добавлен в корзину');
}
// Обновление счетчика корзины
function updateCartCount() {
if (!cartCount) return;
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
// Инициализация (одна чистая функция, не стирает статичный HTML при загрузке)
function init() {
const urlParams = new URLSearchParams(window.location.search);
const typeParam = urlParams.get('type');
if (applyFiltersBtn) applyFiltersBtn.addEventListener('click', filterProducts);
if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetFilters);
if (sortSelect) sortSelect.addEventListener('change', filterProducts);
// Привязываем кнопки "В корзину" к товарам, которые уже прописаны в HTML
document.querySelectorAll('.add-to-cart').forEach(button => {
button.addEventListener('click', addToCart);
});
// Фильтруем при открытии страницы ТОЛЬКО если в ссылке указан параметр ?type=...
if (typeParam) {
const typeCheckbox = document.querySelector(input[name="grill-type"][value="${typeParam}"]);
const allCheckbox = document.querySelector('input[name="grill-type"][value="all"]');
if (typeCheckbox) typeCheckbox.checked = true;
if (allCheckbox) allCheckbox.checked = false;
filterProducts();
}
updateCartCount();
}
init();
});
