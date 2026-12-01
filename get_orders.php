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
    // Получаем заказы пользователя
    $stmt = $pdo->prepare("
        SELECT o.*, u.email 
        FROM orders o 
        JOIN users u ON u.email = o.email 
        WHERE u.id = ? 
        ORDER BY o.created_at DESC
    ");
    $stmt->execute([$_SESSION['user_id']]);
    $orders = $stmt->fetchAll();

    echo json_encode([
        'success' => true,
        'orders' => $orders
    ]);
} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Ошибка при получении заказов: ' . $e->getMessage()
    ]);
} 