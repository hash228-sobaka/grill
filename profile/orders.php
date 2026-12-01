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

try {
    // Получаем список заказов пользователя
    $stmt = $pdo->prepare("
        SELECT o.*, 
               COUNT(oi.id) as items_count,
               SUM(oi.price * oi.quantity) as total_amount
        FROM orders o
        LEFT JOIN order_items oi ON o.id = oi.order_id
        WHERE o.user_id = ?
        GROUP BY o.id
        ORDER BY o.created_at DESC
    ");
    $stmt->execute([$_SESSION['user_id']]);
    $orders = $stmt->fetchAll();

    // Получаем товары для каждого заказа
    foreach ($orders as &$order) {
        $stmt = $pdo->prepare("
            SELECT oi.*, p.name, p.image
            FROM order_items oi
            JOIN products p ON oi.product_id = p.id
            WHERE oi.order_id = ?
        ");
        $stmt->execute([$order['id']]);
        $order['products'] = $stmt->fetchAll();

        // Форматируем дату
        $order['date'] = date('d.m.Y H:i', strtotime($order['created_at']));
        
        // Форматируем статус
        $statuses = [
            'pending' => 'Ожидает оплаты',
            'paid' => 'Оплачен',
            'processing' => 'В обработке',
            'shipped' => 'Отправлен',
            'delivered' => 'Доставлен',
            'cancelled' => 'Отменен'
        ];
        $order['status_text'] = $statuses[$order['status']] ?? $order['status'];
        
        // Форматируем сумму
        $order['total'] = number_format($order['total_amount'], 0, '.', ' ');
    }

    header('Content-Type: application/json');
    echo json_encode([
        'success' => true,
        'orders' => $orders
    ]);

} catch (PDOException $e) {
    header('Content-Type: application/json');
    echo json_encode([
        'success' => false,
        'message' => 'Ошибка при получении списка заказов'
    ]);
    error_log($e->getMessage());
} 