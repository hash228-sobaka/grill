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
    // Получаем список адресов доставки
    $stmt = $pdo->prepare("
        SELECT *
        FROM delivery_addresses
        WHERE user_id = ?
        ORDER BY is_default DESC, created_at DESC
    ");
    $stmt->execute([$_SESSION['user_id']]);
    $addresses = $stmt->fetchAll();

    // Форматируем адреса
    foreach ($addresses as &$address) {
        // Формируем полный адрес
        $address['address'] = implode(', ', array_filter([
            $address['city'],
            $address['street'],
            $address['house'],
            $address['apartment']
        ]));
    }

    header('Content-Type: application/json');
    echo json_encode([
        'success' => true,
        'addresses' => $addresses
    ]);

} catch (PDOException $e) {
    header('Content-Type: application/json');
    echo json_encode([
        'success' => false,
        'message' => 'Ошибка при получении списка адресов'
    ]);
    error_log($e->getMessage());
} 