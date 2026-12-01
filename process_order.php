<?php
require_once 'config/database.php';
header('Content-Type: application/json');

// Получаем данные из POST-запроса
$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    echo json_encode(['success' => false, 'message' => 'Неверный формат данных']);
    exit;
}

try {
    // Начинаем транзакцию
    $pdo->beginTransaction();

    // Проверяем наличие товаров
    $stockCheck = $pdo->prepare("SELECT id, stock FROM products WHERE id = ?");
    foreach ($data['items'] as $item) {
        $stockCheck->execute([$item['id']]);
        $product = $stockCheck->fetch();
        
        if (!$product) {
            throw new Exception("Товар с ID {$item['id']} не найден");
        }
        
        if ($product['stock'] < $item['quantity']) {
            throw new Exception("Недостаточно товара на складе (ID: {$item['id']})");
        }
    }

    // Создаем заказ
    $stmt = $pdo->prepare("INSERT INTO orders (customer_name, phone, email, address, total_amount, status) VALUES (?, ?, ?, ?, ?, 'new')");
    $stmt->execute([
        $data['name'],
        $data['phone'],
        $data['email'],
        $data['address'],
        $data['total']
    ]);
    
    $order_id = $pdo->lastInsertId();

    // Добавляем товары заказа и обновляем склад
    $addItem = $pdo->prepare("INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)");
    $updateStock = $pdo->prepare("UPDATE products SET stock = stock - ? WHERE id = ?");
    
    foreach ($data['items'] as $item) {
        $addItem->execute([
            $order_id,
            $item['id'],
            $item['quantity'],
            $item['price']
        ]);
        
        $updateStock->execute([
            $item['quantity'],
            $item['id']
        ]);
    }

    // Завершаем транзакцию
    $pdo->commit();

    echo json_encode([
        'success' => true,
        'message' => 'Заказ успешно создан',
        'order_id' => $order_id
    ]);

} catch (Exception $e) {
    // Откатываем транзакцию в случае ошибки
    $pdo->rollBack();
    echo json_encode([
        'success' => false,
        'message' => 'Ошибка при создании заказа: ' . $e->getMessage()
    ]);
}
?> 