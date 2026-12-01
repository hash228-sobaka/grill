<?php
session_start();

// Проверяем авторизацию
if (!isset($_SESSION['user_id'])) {
    // Если пользователь не авторизован, перенаправляем на страницу входа
    header('Location: /login.html');
    exit;
}

// Если пользователь авторизован, загружаем страницу профиля
include $_SERVER['DOCUMENT_ROOT'] . '/profile/profile-content.html'; 