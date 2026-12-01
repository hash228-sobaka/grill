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

try {
    // Получаем данные пользователя
    $stmt = $pdo->prepare("SELECT id, firstname, lastname, email, phone FROM users WHERE id = ?");
    $stmt->execute([$_SESSION['user_id']]);
    $user = $stmt->fetch();

    if ($user) {
        echo json_encode([
            'success' => true,
            'user' => [
                'name' => $user['firstname'] . ' ' . $user['lastname'],
                'email' => $user['email'],
                'phone' => $user['phone']
            ]
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Пользователь не найден'
        ]);
    }
} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Ошибка базы данных: ' . $e->getMessage()
    ]);
} 