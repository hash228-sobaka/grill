<?php
session_start();
header('Content-Type: application/json');

// Проверяем, авторизован ли пользователь
if (isset($_SESSION['user_id'])) {
    echo json_encode([
        'success' => true,
        'user_id' => $_SESSION['user_id']
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Пользователь не авторизован'
    ]);
    http_response_code(401);
} 