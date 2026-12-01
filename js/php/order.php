<?php
session_start();
require_once 'config.php';
header('Content-Type: application/json');

// Проверяем авторизацию
if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Требуется авторизация']);
    exit;
}

// Получаем данные из POST-запроса
$input = json_decode(file_get_contents('php://input'), true);
$cart = $input['cart'] ?? [];

if (empty($cart)) {
    http_response_code(400);
    echo json_encode(['error' => 'Корзина пуста']);
    exit;
}

try {
    $pdo->beginTransaction();

    // Создаем заказ
    $stmt = $pdo->prepare('INSERT INTO orders (user_id, status, total) VALUES (?, ?, ?)');
    
    // Считаем общую сумму заказа
    $total = 0;
    foreach ($cart as $item) {
        $total += $item['price'] * $item['quantity'];
    }
    
    $stmt->execute([$_SESSION['user_id'], 'pending', $total]);
    $orderId = $pdo->lastInsertId();

    // Добавляем товары в заказ
    $stmt = $pdo->prepare('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)');
    foreach ($cart as $item) {
        $stmt->execute([
            $orderId,
            $item['id'],
            $item['quantity'],
            $item['price']
        ]);
    }

    $pdo->commit();
    echo json_encode(['success' => true, 'order_id' => $orderId]);

} catch (Exception $e) {
    $pdo->rollBack();
    http_response_code(500);
    echo json_encode(['error' => 'Ошибка при создании заказа']);
    error_log($e->getMessage());
} 