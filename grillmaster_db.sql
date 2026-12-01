-- Создание базы данных
CREATE DATABASE IF NOT EXISTS grillmaster_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE grillmaster_db;

-- Создание таблицы пользователей
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    firstname VARCHAR(100) NOT NULL,
    lastname VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(30),
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Таблица товаров
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image VARCHAR(255),
    stock INT DEFAULT 0
);

-- Создание таблицы заказов
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status ENUM('new', 'processing', 'completed', 'cancelled') DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Создание таблицы товаров заказа
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Создание администратора (пароль: admin123)
INSERT INTO users (firstname, lastname, email, password, role) VALUES
('Admin', 'Admin', 'admin@grillmaster.ru', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Пример наполнения товаров
INSERT INTO products (name, description, price, image, stock) VALUES
('Weber Spirit II E-310', 'Газовый гриль с 3 конфорками, площадь приготовления 529 кв.см', 34990, 'img/cat/4.webp', 10),
('Char-Broil Performance 650', 'Газовый гриль с 4 конфорками, площадь приготовления 650 кв.см', 42500, 'img/cat/6.webp', 7),
('Broil King Baron S490', 'Мощный газовый гриль с 4 конфорками и боковой горелкой', 56990, 'img/cat/2.jpg', 5),
('Weber Original Kettle', 'Классический угольный гриль, диаметр 57 см', 14990, 'img/cat/1.webp', 15),
('Napoleon Rogue 525', 'Газовый гриль с 4 конфорками, площадь приготовления 525 кв.см', 48500, 'img/cat/5.webp', 8),
('Tefal GC306012', 'Электрический гриль с антипригарным покрытием, 2400 Вт', 16990, 'img/cat/7.jpg', 12),
('Weber Q1200', 'Компактный газовый гриль, идеален для дачи', 24990, 'img/cat/3.jpg', 10),
('Char-Griller E3001', 'Угольный гриль с регулируемой высотой решетки', 12990, 'img/cat/8.webp', 10),
('Щетка для гриля Weber', 'Щетка для чистки гриля, оригинальный аксессуар Weber', 1490, 'img/cat/het.webp', 30),
('Чехол для гриля', 'Универсальный чехол для защиты гриля от непогоды', 2990, 'img/cat/cheh.webp', 20),
('Набор инструментов для BBQ', 'Набор инструментов для барбекю: лопатка, щипцы, вилка', 3490, 'img/cat/nab.jpg', 15),
('Древесные чипсы для копчения', 'Чипсы для копчения, придают блюдам аромат дыма', 890, 'img/cat/cip.jpeg', 40);