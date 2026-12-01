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
$currentPassword = $_POST['current-password'] ?? '';
$newPassword = $_POST['new-password'] ?? '';
$confirmPassword = $_POST['confirm-password'] ?? '';

// Валидация данных
if (empty($currentPassword) || empty($newPassword) || empty($confirmPassword)) {
    echo json_encode([
        'success' => false,
        'message' => 'Все поля обязательны для заполнения'
    ]);
    exit;
}

if ($newPassword !== $confirmPassword) {
    echo json_encode([
        'success' => false,
        'message' => 'Пароли не совпадают'
    ]);
    exit;
}

if (strlen($newPassword) < 6) {
    echo json_encode([
        'success' => false,
        'message' => 'Пароль должен содержать минимум 6 символов'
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

    // Получаем текущий пароль пользователя
    $stmt = $pdo->prepare("SELECT password FROM users WHERE id = ?");
    $stmt->execute([$_SESSION['user_id']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    // Проверяем текущий пароль
    if (!password_verify($currentPassword, $user['password'])) {
        echo json_encode([
            'success' => false,
            'message' => 'Неверный текущий пароль'
        ]);
        exit;
    }

    // Хешируем новый пароль
    $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);

    // Обновляем пароль
    $stmt = $pdo->prepare("UPDATE users SET password = ? WHERE id = ?");
    $stmt->execute([$hashedPassword, $_SESSION['user_id']]);

    echo json_encode([
        'success' => true,
        'message' => 'Пароль успешно изменен'
    ]);
} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Ошибка базы данных'
    ]);
} 