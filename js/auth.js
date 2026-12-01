document.addEventListener('DOMContentLoaded', function() {
    // Общие функции для обеих страниц
    
    // Переключение видимости пароля
    document.querySelectorAll('.toggle-password').forEach(button => {
        button.addEventListener('click', function() {
            const input = this.closest('.input-with-icon').querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
                this.setAttribute('aria-label', 'Скрыть пароль');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
                this.setAttribute('aria-label', 'Показать пароль');
            }
        });
    });
    
    // Маска для телефона (только на странице регистрации)
    const phoneInput = document.getElementById('reg-phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            this.value = this.value.replace(/[^\d+]/g, '');
        });
    }
    
    // Валидация пароля (только на странице регистрации)
    const passwordInput = document.getElementById('reg-password');
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            const strengthBar = document.querySelector('.strength-bar');
            const strengthText = document.querySelector('.strength-text');
            const hints = document.querySelectorAll('.password-hints li');
            
            // Проверка правил
            const hasLength = password.length >= 8;
            const hasUppercase = /[A-Z]/.test(password);
            const hasNumbers = /\d/.test(password);
            const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
            
            // Обновление подсказок
            hints[0].classList.toggle('valid', hasLength);
            hints[1].classList.toggle('valid', hasUppercase);
            hints[2].classList.toggle('valid', hasNumbers);
            hints[3].classList.toggle('valid', hasSpecial);
            
            // Определение силы пароля
            let strength = 0;
            if (hasLength) strength++;
            if (hasUppercase) strength++;
            if (hasNumbers) strength++;
            if (hasSpecial) strength++;
            
            // Обновление индикатора
            const strengthClasses = ['weak', 'medium', 'strong', 'very-strong'];
            document.querySelector('.password-strength').className = 'password-strength ' + 
                (strength > 0 ? strengthClasses[strength - 1] : '');
            
            // Обновление текста
            const strengthTexts = ['Слабый', 'Средний', 'Сильный', 'Очень сильный'];
            strengthText.textContent = strength > 0 ? strengthTexts[strength - 1] : '';
        });
    }
    
    // Валидация формы регистрации
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
        setupPasswordValidation();
    }
    
    // Валидация формы входа
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
});

async function handleLogin(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    try {
        const response = await fetch('js/php/auth.php', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            showNotification('success', data.message);
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showNotification('error', data.error);
        }
    } catch (error) {
        showNotification('error', 'Произошла ошибка при входе');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Проверка совпадения паролей
    const password = formData.get('password');
    const passwordConfirm = document.getElementById('reg-password-confirm').value;
    
    if (password !== passwordConfirm) {
        showNotification('error', 'Пароли не совпадают');
        return;
    }
    
    try {
        const response = await fetch('js/php/auth.php', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            showNotification('success', data.message);
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        } else {
            showNotification('error', data.error);
        }
    } catch (error) {
        showNotification('error', 'Произошла ошибка при регистрации');
    }
}

function setupPasswordValidation() {
    const passwordInput = document.getElementById('reg-password');
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    const passwordHints = document.querySelectorAll('.password-hints li');
    
    if (!passwordInput) return;
    
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        let strength = 0;
        
        // Проверка длины
        if (password.length >= 8) {
            strength += 25;
            updateHint('length', true);
        } else {
            updateHint('length', false);
        }
        
        // Проверка заглавных букв
        if (/[A-Z]/.test(password)) {
            strength += 25;
            updateHint('uppercase', true);
        } else {
            updateHint('uppercase', false);
        }
        
        // Проверка цифр
        if (/\d/.test(password)) {
            strength += 25;
            updateHint('numbers', true);
        } else {
            updateHint('numbers', false);
        }
        
        // Проверка спецсимволов
        if (/[!@#$%^&*]/.test(password)) {
            strength += 25;
            updateHint('special', true);
        } else {
            updateHint('special', false);
        }
        
        // Обновление индикатора силы пароля
        strengthBar.style.width = strength + '%';
        
        // Обновление текста силы пароля
        if (strength <= 25) {
            strengthText.textContent = 'Слабый';
            strengthBar.style.backgroundColor = '#ff4444';
        } else if (strength <= 50) {
            strengthText.textContent = 'Средний';
            strengthBar.style.backgroundColor = '#ffbb33';
        } else if (strength <= 75) {
            strengthText.textContent = 'Хороший';
            strengthBar.style.backgroundColor = '#00C851';
        } else {
            strengthText.textContent = 'Отличный';
            strengthBar.style.backgroundColor = '#007E33';
        }
    });
}

function updateHint(rule, valid) {
    const hint = document.querySelector(`.password-hints li[data-rule="${rule}"]`);
    if (hint) {
        hint.style.color = valid ? '#00C851' : '#ff4444';
    }
}

function togglePasswordVisibility(e) {
    const button = e.currentTarget;
    const input = button.parentElement.querySelector('input');
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

function showNotification(type, message) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}