<?php
session_start();
header('Content-Type: application/json');

require_once 'config/database.php';

// Проверяем авторизацию
if (!isset($_SESSION['user_id'])) {
    echo json_encode([
        'success' => false,
        'message' => 'Пользователь не авторизован'
    ]);
    exit;
}

// Проверяем метод запроса
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'success' => false,
        'message' => 'Неверный метод запроса'
    ]);
    exit;
}

// Получаем данные из формы
$firstname = trim($_POST['firstname'] ?? '');
$lastname = trim($_POST['lastname'] ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone'] ?? '');

// Валидация данных
if (empty($firstname) || empty($lastname) || empty($email)) {
    echo json_encode([
        'success' => false,
        'message' => 'Все поля обязательны для заполнения'
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'success' => false,
        'message' => 'Неверный формат email'
    ]);
    exit;
}

try {
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // Проверяем, не занят ли email другим пользователем
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ? AND id != ?");
    $stmt->execute([$email, $_SESSION['user_id']]);
    if ($stmt->fetch()) {
        echo json_encode([
            'success' => false,
            'message' => 'Этот email уже используется'
        ]);
        exit;
    }

    // Обновляем данные пользователя
    $stmt = $pdo->prepare("
        UPDATE users 
        SET firstname = ?, lastname = ?, email = ?, phone = ?
        WHERE id = ?
    ");
    $stmt->execute([$firstname, $lastname, $email, $phone, $_SESSION['user_id']]);

    echo json_encode([
        'success' => true,
        'message' => 'Профиль успешно обновлен'
    ]);
} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Ошибка базы данных'
    ]);
} 