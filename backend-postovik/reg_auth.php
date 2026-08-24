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
    echo json_encode(['User_Reg' => false, 'error' => 'DB error']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $user_name = $_POST['user_name'] ?? '';
    $password = $_POST['password'] ?? '';
    $email = $_POST['email'] ?? '';

    if (isset($_POST['login'])) {
        $stmt = $pdo->prepare("SELECT name, password_hash FROM users WHERE name = ?");
        $stmt->execute([$user_name]);
        $db_user = $stmt->fetch();

        if ($db_user && password_verify($password, $db_user['password_hash'])) {
            echo json_encode(['User_Reg' => true, 'username' => $db_user['name'], 'token' => $db_user['password_hash']]);
            exit;
        }
        echo json_encode(['User_Reg' => false, 'error' => 'Неверные данные']);
        exit;
    }

    if (isset($_POST['reg'])) {
        $pass_hash = password_hash($password, PASSWORD_DEFAULT);
        try {
            $stmt = $pdo->prepare("INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)");
            $stmt->execute([$user_name, $email, $pass_hash]);
            echo json_encode(['User_Reg' => true, 'username' => $user_name, 'token' => $pass_hash]);
            exit;
        } catch (PDOException $e) {
            echo json_encode(['User_Reg' => false, 'error' => 'Пользователь существует']);
            exit;
        }
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $token = $_GET['token'] ?? '';
    if ($token) {
        $stmt = $pdo->prepare("SELECT name FROM users WHERE password_hash = ?");
        $stmt->execute([$token]);
        $db_user = $stmt->fetch();
        if ($db_user) {
            echo json_encode(['User_Reg' => true, 'username' => $db_user['name']]);
            exit;
        }
    }
    echo json_encode(['User_Reg' => false]);
    exit;
}
