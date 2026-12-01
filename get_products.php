<?php
require_once 'config/database.php';
header('Content-Type: application/json');

try {
    $stmt = $pdo->prepare("SELECT * FROM products WHERE stock > 0");
    $stmt->execute();
    $products = $stmt->fetchAll();
    
    echo json_encode([
        'success' => true,
        'products' => $products
    ]);
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Ошибка при получении товаров: ' . $e->getMessage()
    ]);
}
?> 