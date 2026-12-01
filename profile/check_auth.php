<?php
session_start();

// Проверяем, авторизован ли пользователь
if (!isset($_SESSION['user_id'])) {
    header('Content-Type: application/json');
    echo json_encode([
        'success' => false,
        'message' => 'Требуется авторизация'
    ]);
    exit;
}

// Если пользователь авторизован, возвращаем его данные
header('Content-Type: application/json');
echo json_encode([
    'success' => true,
    'user' => [
        'id' => $_SESSION['user_id'],
        'firstname' => $_SESSION['user_firstname'],
        'lastname' => $_SESSION['user_lastname'],
        'email' => $_SESSION['user_email']
    ]
]); 