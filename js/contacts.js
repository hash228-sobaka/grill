document.addEventListener('DOMContentLoaded', function() {
    // Инициализация карты
    const map = L.map('map').setView([55.7558, 37.6176], 15);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Добавляем маркер
    const marker = L.marker([55.7558, 37.6176]).addTo(map)
        .bindPopup('GrillMaster<br>Магазин грилей и аксессуаров')
        .openPopup();
    
    // Обработка формы обратной связи
    const feedbackForm = document.getElementById('feedback-form');
    
    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Собираем данные формы
        const formData = {
            name: document.getElementById('contact-name').value,
            phone: document.getElementById('contact-phone').value,
            email: document.getElementById('contact-email').value,
            message: document.getElementById('contact-message').value
        };
        
        // Здесь должна быть отправка данных на сервер
        console.log('Форма отправлена:', formData);
        
        // Показываем уведомление
        showNotification('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.');
        
        // Очищаем форму
        feedbackForm.reset();
    });
    
    // Функция показа уведомления
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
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
    
    // Маска для телефона
    const phoneInput = document.getElementById('contact-phone');
    phoneInput.addEventListener('input', function() {
        this.value = this.value.replace(/[^\d+]/g, '');
    });
});