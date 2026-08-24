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
    die(json_encode(["success" => false, "error" => "Техническая ошибка"]));
}

$token = $_GET['token'] ?? $_POST['token'] ?? '';
if (!$token) {
    die(json_encode(["success" => false, "error" => "Нет токена"]));
}

$stmt = $pdo->prepare("SELECT id FROM users WHERE password_hash = ?");
$stmt->execute([$token]);
$user = $stmt->fetch();
if (!$user) {
    die(json_encode(["success" => false, "error" => "Пользователь не найден"]));
}
$user_id = $user['id'];

// POST - добавить/изменить/удалить пост
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? 'create';

    // Создать пост
    if ($action === 'create') {
        $title = $_POST['title'] ?? '';
        $content = $_POST['content'] ?? '';
        if (!$title || !$content) {
            die(json_encode(["success" => false, "error" => "Заполни все поля"]));
        }
        $stmt = $pdo->prepare("INSERT INTO userposts (user_id, title, content) VALUES (?, ?, ?)");
        $stmt->execute([$user_id, $title, $content]);
        echo json_encode(["success" => true, "message" => "Пост создан!"]);
        exit;
    }

    // Изменить пост
    if ($action === 'update') {
        $post_id = $_POST['post_id'] ?? '';
        $title = $_POST['title'] ?? '';
        $content = $_POST['content'] ?? '';
        if (!$post_id || !$title || !$content) {
            die(json_encode(["success" => false, "error" => "Заполни все поля"]));
        }
        $stmt = $pdo->prepare("UPDATE userposts SET title = ?, content = ? WHERE id = ? AND user_id = ?");
        $stmt->execute([$title, $content, $post_id, $user_id]);
        echo json_encode(["success" => true, "message" => "Пост обновлён!"]);
        exit;
    }

    // Удалить пост
    if ($action === 'delete') {
        $post_id = $_POST['post_id'] ?? '';
        if (!$post_id) {
            die(json_encode(["success" => false, "error" => "Нет ID поста"]));
        }
        $stmt = $pdo->prepare("DELETE FROM userposts WHERE id = ? AND user_id = ?");
        $stmt->execute([$post_id, $user_id]);
        echo json_encode(["success" => true, "message" => "Пост удалён!"]);
        exit;
    }
}

// GET - получить посты
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $pdo->prepare("SELECT id, title, content FROM userposts WHERE user_id = ? ORDER BY id DESC");
    $stmt->execute([$user_id]);
    $posts = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($posts);
    exit;
}
