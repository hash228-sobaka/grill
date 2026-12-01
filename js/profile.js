document.addEventListener('DOMContentLoaded', async function() {
    // Проверяем авторизацию
    try {
        const authResponse = await fetch('/check_auth.php');
        if (!authResponse.ok) {
            window.location.href = '/login.html';
            return;
        }
    } catch (error) {
        console.error('Ошибка проверки авторизации:', error);
        window.location.href = '/login.html';
        return;
    }

    const userNameElement = document.getElementById('user-name');
    const userEmailElement = document.getElementById('user-email');
    const displayName = document.getElementById('display-name');
    const displayEmail = document.getElementById('display-email');
    const displayPhone = document.getElementById('display-phone');
    const ordersList = document.getElementById('orders-list');
    const tabs = document.querySelectorAll('.profile-nav a[data-tab]');
    const tabContents = document.querySelectorAll('.profile-tab');

    // Загрузка данных профиля
    async function loadProfile() {
        try {
            const response = await fetch('/get_profile.php');
            const data = await response.json();

            if (data.success) {
                // Обновляем информацию в сайдбаре
                userNameElement.textContent = data.user.name;
                userEmailElement.textContent = data.user.email;

                // Обновляем информацию в основном блоке
                displayName.textContent = data.user.name;
                displayEmail.textContent = data.user.email;
                displayPhone.textContent = data.user.phone || 'Не указан';
            } else {
                showError('Ошибка загрузки профиля: ' + data.message);
            }
        } catch (error) {
            console.error('Ошибка загрузки профиля:', error);
            showError('Ошибка загрузки профиля');
        }
    }

    // Загрузка заказов
    async function loadOrders() {
        try {
            const response = await fetch('/get_orders.php');
            const data = await response.json();

            if (data.success && data.orders) {
                if (data.orders.length === 0) {
                    ordersList.innerHTML = '<p class="no-orders">У вас пока нет заказов</p>';
                    return;
                }

                ordersList.innerHTML = data.orders.map(order => `
                    <div class="order-item">
                        <div class="order-header">
                            <div class="order-info">
                                <span class="order-number">Заказ #${order.id}</span>
                                <span class="order-date">${new Date(order.created_at).toLocaleDateString()}</span>
                            </div>
                            <div class="order-status ${order.status}">${getStatusText(order.status)}</div>
                        </div>
                        <div class="order-total">
                            <span>Сумма заказа:</span>
                            <strong>${parseFloat(order.total_amount).toLocaleString()} ₽</strong>
                        </div>
                    </div>
                `).join('');
            } else {
                showError('Ошибка загрузки заказов: ' + (data.message || 'Неизвестная ошибка'));
            }
        } catch (error) {
            console.error('Ошибка загрузки заказов:', error);
            showError('Ошибка загрузки заказов');
        }
    }

    // Получение текста статуса заказа
    function getStatusText(status) {
        const statuses = {
            'new': 'Новый',
            'processing': 'В обработке',
            'completed': 'Выполнен',
            'cancelled': 'Отменен'
        };
        return statuses[status] || status;
    }

    // Показ ошибок
    function showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        document.querySelector('.profile-content').prepend(errorDiv);
        
        setTimeout(() => {
            errorDiv.remove();
        }, 3000);
    }

    // Переключение вкладок
    tabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Убираем активный класс у всех вкладок
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Добавляем активный класс текущей вкладке
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            document.getElementById(`${tabId}-tab`).classList.add('active');

            // Загружаем данные для вкладки
            if (tabId === 'orders') {
                loadOrders();
            }
        });
    });

    // Инициализация
    loadProfile();
}); 