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
    // Получаем список избранных товаров
    $stmt = $pdo->prepare("
        SELECT p.*, f.created_at as added_at
        FROM favorites f
        JOIN products p ON f.product_id = p.id
        WHERE f.user_id = ?
        ORDER BY f.created_at DESC
    ");
    $stmt->execute([$_SESSION['user_id']]);
    $products = $stmt->fetchAll();

    // Форматируем данные товаров
    foreach ($products as &$product) {
        // Форматируем цену
        $product['price'] = number_format($product['price'], 0, '.', ' ');
        
        // Форматируем дату добавления
        $product['added_at'] = date('d.m.Y', strtotime($product['added_at']));
        
        // Проверяем наличие товара
        $product['in_stock'] = $product['quantity'] > 0;
    }

    header('Content-Type: application/json');
    echo json_encode([
        'success' => true,
        'products' => $products
    ]);

} catch (PDOException $e) {
    header('Content-Type: application/json');
    echo json_encode([
        'success' => false,
        'message' => 'Ошибка при получении списка избранных товаров'
    ]);
    error_log($e->getMessage());
} 