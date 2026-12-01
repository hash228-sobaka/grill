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
$firstname = trim($_POST['firstname'] ?? '');
$lastname = trim($_POST['lastname'] ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$birthday = trim($_POST['birthday'] ?? '');

// Валидация данных
$errors = [];

if (empty($firstname)) {
    $errors[] = 'Имя обязательно для заполнения';
}

if (empty($lastname)) {
    $errors[] = 'Фамилия обязательна для заполнения';
}

if (empty($email)) {
    $errors[] = 'Email обязателен для заполнения';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Некорректный формат email';
}

if (!empty($phone) && !preg_match('/^\+?[0-9]{10,15}$/', $phone)) {
    $errors[] = 'Некорректный формат телефона';
}

if (!empty($birthday) && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $birthday)) {
    $errors[] = 'Некорректный формат даты рождения';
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
    // Проверяем, не занят ли email другим пользователем
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ? AND id != ?");
    $stmt->execute([$email, $_SESSION['user_id']]);
    
    if ($stmt->rowCount() > 0) {
        header('Content-Type: application/json');
        echo json_encode([
            'success' => false,
            'message' => 'Этот email уже используется другим пользователем'
        ]);
        exit;
    }

    // Обновляем данные пользователя
    $stmt = $pdo->prepare("
        UPDATE users 
        SET firstname = ?, lastname = ?, email = ?, phone = ?, birthday = ?
        WHERE id = ?
    ");
    
    $stmt->execute([
        $firstname,
        $lastname,
        $email,
        $phone,
        $birthday ?: null,
        $_SESSION['user_id']
    ]);

    // Обновляем данные в сессии
    $_SESSION['user_firstname'] = $firstname;
    $_SESSION['user_lastname'] = $lastname;
    $_SESSION['user_email'] = $email;

    header('Content-Type: application/json');
    echo json_encode([
        'success' => true,
        'message' => 'Профиль успешно обновлен'
    ]);

} catch (PDOException $e) {
    header('Content-Type: application/json');
    echo json_encode([
        'success' => false,
        'message' => 'Ошибка при обновлении профиля'
    ]);
    error_log($e->getMessage());
} 