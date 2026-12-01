<?php
session_start();
require_once '../config/database.php';

// Проверяем авторизацию
if (!isset($_SESSION['user_id'])) {
    header('Content-Type: application/json');
    echo json_encode([
        'success' => false,
        'message' => 'Требуется авторизация'
    ]);
    exit;
}

// Получаем данные из формы
$current_password = $_POST['current_password'] ?? '';
$new_password = $_POST['new_password'] ?? '';
$confirm_password = $_POST['confirm_password'] ?? '';

// Валидация данных
$errors = [];

if (empty($current_password)) {
    $errors[] = 'Текущий пароль обязателен для заполнения';
}

if (empty($new_password)) {
    $errors[] = 'Новый пароль обязателен для заполнения';
} elseif (strlen($new_password) < 8) {
    $errors[] = 'Новый пароль должен содержать минимум 8 символов';
} elseif (!preg_match('/[A-Z]/', $new_password) || !preg_match('/[a-z]/', $new_password) || 
          !preg_match('/[0-9]/', $new_password) || !preg_match('/[^A-Za-z0-9]/', $new_password)) {
    $errors[] = 'Новый пароль должен содержать заглавные и строчные буквы, цифры и специальные символы';
}

if ($new_password !== $confirm_password) {
    $errors[] = 'Пароли не совпадают';
}

// Если есть ошибки, возвращаем их
if (!empty($errors)) {
    header('Content-Type: application/json');
    echo json_encode([
        'success' => false,
        'message' => implode(', ', $errors)
    ]);
    exit;
}

try {
    // Проверяем текущий пароль
    $stmt = $pdo->prepare("SELECT password FROM users WHERE id = ?");
    $stmt->execute([$_SESSION['user_id']]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($current_password, $user['password'])) {
        header('Content-Type: application/json');
        echo json_encode([
            'success' => false,
            'message' => 'Неверный текущий пароль'
        ]);
        exit;
    }

    // Хешируем новый пароль
    $hashed_password = password_hash($new_password, PASSWORD_DEFAULT);

    // Обновляем пароль
    $stmt = $pdo->prepare("UPDATE users SET password = ? WHERE id = ?");
    $stmt->execute([$hashed_password, $_SESSION['user_id']]);

    header('Content-Type: application/json');
    echo json_encode([
        'success' => true,
        'message' => 'Пароль успешно изменен'
    ]);

} catch (PDOException $e) {
    header('Content-Type: application/json');
    echo json_encode([
        'success' => false,
        'message' => 'Ошибка при смене пароля'
    ]);
    error_log($e->getMessage());
} 