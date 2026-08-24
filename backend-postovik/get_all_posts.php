<?php
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Content-Type: application/json');

$host = 'localhost';
$dbname = 'postovik';
$user_db = 'root';
$pass_db = '2349QWERTY';
$dsn = "mysql:host=$host;dbname=$dbname;charset=utf8mb4";

try {
    $pdo = new PDO($dsn, $user_db, $pass_db, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
} catch (PDOException $e) {
    die(json_encode(["error" => "Техническая ошибка, повторите позже!"]));
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Получаем все посты с именем автора (JOIN с таблицей users)
    $stmt = $pdo->prepare("
        SELECT userposts.id, userposts.title, userposts.content, userposts.user_id, users.name as author_name
        FROM userposts
        JOIN users ON userposts.user_id = users.id
        ORDER BY userposts.id DESC
    ");
    $stmt->execute();
    $posts = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Отправляем весь массив постов как JSON
    echo json_encode($posts);
}
