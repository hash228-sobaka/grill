<?php
session_start();
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Метод не поддерживается']);
    exit;
}

$action = $_POST['action'] ?? '';

switch ($action) {
    case 'register':
        handleRegistration($pdo);
        break;
    case 'login':
        handleLogin($pdo);
        break;
    default:
        http_response_code(400);
        echo json_encode(['error' => 'Неизвестное действие']);
        exit;
}

function handleRegistration($pdo) {
    $required_fields = ['firstname', 'lastname', 'email', 'password'];
    foreach ($required_fields as $field) {
        if (empty($_POST[$field])) {
            http_response_code(400);
            echo json_encode(['error' => 'Все поля обязательны для заполнения']);
            exit;
        }
    }

    $email = filter_var($_POST['email'], FILTER_VALIDATE_EMAIL);
    if (!$email) {
        http_response_code(400);
        echo json_encode(['error' => 'Некорректный email']);
        exit;
    }

    // Проверка существования email
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        http_response_code(400);
        echo json_encode(['error' => 'Этот email уже зарегистрирован']);
        exit;
    }

    // Хеширование пароля
    $password_hash = password_hash($_POST['password'], PASSWORD_DEFAULT);

    try {
        $stmt = $pdo->prepare("
            INSERT INTO users (firstname, lastname, email, password, phone, created_at)
            VALUES (?, ?, ?, ?, ?, NOW())
        ");
        
        $stmt->execute([
            $_POST['firstname'],
            $_POST['lastname'],
            $email,
            $password_hash,
            $_POST['phone'] ?? null
        ]);

        // Автоматический вход после регистрации
        $user_id = $pdo->lastInsertId();
        $_SESSION['user_id'] = $user_id;
        $_SESSION['user_name'] = $_POST['firstname'] . ' ' . $_POST['lastname'];

        echo json_encode([
            'success' => true,
            'message' => 'Регистрация успешна',
            'user' => [
                'id' => $user_id,
                'firstname' => $_POST['firstname'],
                'lastname' => $_POST['lastname'],
                'email' => $email,
                'phone' => $_POST['phone'] ?? null
            ]
        ]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Ошибка при регистрации']);
    }
}

function handleLogin($pdo) {
    if (empty($_POST['email']) || empty($_POST['password'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Email и пароль обязательны']);
        exit;
    }

    $email = filter_var($_POST['email'], FILTER_VALIDATE_EMAIL);
    if (!$email) {
        http_response_code(400);
        echo json_encode(['error' => 'Некорректный email']);
        exit;
    }

    try {
        $stmt = $pdo->prepare("SELECT id, firstname, lastname, password FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$user || !password_verify($_POST['password'], $user['password'])) {
            http_response_code(401);
            echo json_encode(['error' => 'Неверный email или пароль']);
            exit;
        }

        $_SESSION['user_id'] = $user['id'];
        $_SESSION['user_name'] = $user['firstname'] . ' ' . $user['lastname'];

        echo json_encode([
            'success' => true,
            'message' => 'Вход выполнен успешно',
            'user' => [
                'id' => $user['id'],
                'name' => $user['firstname'] . ' ' . $user['lastname']
            ]
        ]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Ошибка при входе']);
    }
}
?>