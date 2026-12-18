<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $action = $_GET['action'] ?? 'projects';

    if ($action === 'messages') {
        $sql = "SELECT id, message_code, sender_name, sender_email, subject, message_text, created_at
                FROM messages
                ORDER BY id DESC";
        $result = $conn->query($sql);
        $messages = [];
        while ($row = $result->fetch_assoc()) {
            $messages[] = $row;
        }
        echo json_encode(['status' => 'success', 'data' => $messages]);
    } else {
        $sql = "SELECT * FROM projects ORDER BY id ASC";
        $result = $conn->query($sql);
        $projects = [];
        while ($row = $result->fetch_assoc()) {
            $projects[] = $row;
        }
        echo json_encode(['status' => 'success', 'data' => $projects]);
    }
    exit;
}

if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);

    $sender_name  = trim($input['senderName'] ?? '');
    $sender_email = trim($input['senderEmail'] ?? '');
    $subject      = trim($input['subject'] ?? '');
    $message_text = trim($input['messageText'] ?? '');

    if (!$sender_name || !$sender_email || !$subject || !$message_text) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => "Barcha majburiy maydonlarni to'ldiring!"]);
        exit;
    }

    $message_code = 'MSG-' . rand(1000, 9999);

    $stmt = $conn->prepare("INSERT INTO messages (message_code, sender_name, sender_email, subject, message_text) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("sssss", $message_code, $sender_name, $sender_email, $subject, $message_text);

    if ($stmt->execute()) {
        echo json_encode([
            'status' => 'success',
            'message' => 'Xabaringiz muvaffaqiyatli yuborildi va bazaga saqlandi!',
            'data' => [
                'message_code' => $message_code,
                'sender_name' => $sender_name,
                'sender_email' => $sender_email,
                'subject' => $subject,
                'message_text' => $message_text
            ]
        ]);
    } else {
        http_response_code(500);
        echo json_encode(['status' => 'error', 'message' => 'Bazaga yozishda xatolik: ' . $stmt->error]);
    }
    $stmt->close();
    exit;
}

$conn->close();
?>
