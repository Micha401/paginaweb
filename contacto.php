<?php
// contacto.php
header('Content-Type: application/json; charset=utf-8');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'POST' && strpos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== false) {
    // Petición JSON (por ejemplo desde chatbot)
    $data = json_decode(file_get_contents('php://input'), true) ?: [];
    $name = trim($data['name'] ?? $data['user'] ?? '');
    $email = trim($data['email'] ?? '');
    $subject = trim($data['subject'] ?? 'Mensaje desde el sitio');
    $message = trim($data['message'] ?? $data['bot'] ?? $data['text'] ?? '');
} else {
    // Formulario tradicional POST
    $name = trim(filter_input(INPUT_POST, 'name', FILTER_SANITIZE_STRING));
    $email = trim(filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL));
    $subject = trim(filter_input(INPUT_POST, 'subject', FILTER_SANITIZE_STRING));
    $message = trim(filter_input(INPUT_POST, 'message', FILTER_SANITIZE_FULL_SPECIAL_CHARS));
}

// Validación básica
$errors = [];
if (!$name) $errors[] = 'Nombre inválido.';
if (!$email) $errors[] = 'Correo inválido.';
if (!$message) $errors[] = 'Mensaje requerido.';

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['status'=>'error','errors'=>$errors]);
    exit;
}

// Preparar entrada
$entry = [
    'name' => $name,
    'email' => $email,
    'subject' => $subject ?: 'Sin asunto',
    'message' => $message,
    'ip' => $_SERVER['REMOTE_ADDR'] ?? '',
    'ts' => date('c')
];

// Intentar enviar con PHPMailer si está disponible
$sent = false;
if (file_exists(__DIR__ . '/vendor/autoload.php')) {
    require __DIR__ . '/vendor/autoload.php';
    $mail = new PHPMailer\PHPMailer\PHPMailer(true);
    try {
        // Configuración SMTP (editar según proveedor)
        $mail->isSMTP();
        $mail->Host = 'smtp.tuservidor.com'; // cambiar
        $mail->SMTPAuth = true;
        $mail->Username = 'usuario@tudominio.com'; // cambiar
        $mail->Password = 'tu_password'; // cambiar
        $mail->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = 587;

        $mail->setFrom('no-reply@tudominio.com', 'Nuestras Historias');
        $mail->addAddress('contacto@tudominio.com'); // destino
        $mail->addReplyTo($entry['email'], $entry['name']);

        $mail->Subject = '['.htmlspecialchars($entry['subject']).'] Mensaje del sitio';
        $body = "Nombre: {$entry['name']}\nEmail: {$entry['email']}\n\nMensaje:\n{$entry['message']}\n\nIP: {$entry['ip']}\nTS: {$entry['ts']}";
        $mail->Body = $body;

        $mail->send();
        $sent = true;
    } catch (Exception $e) {
        // No detener; caeremos al guardado en archivo
        error_log('PHPMailer error: ' . $mail->ErrorInfo);
        $sent = false;
    }
}

// Si no se envió por correo, guardar en carpeta messages/
if (!$sent) {
    $logDir = __DIR__ . '/messages';
    if (!is_dir($logDir)) mkdir($logDir, 0700, true);
    $filename = $logDir . '/contact-' . time() . '-' . substr(md5($entry['email']),0,6) . '.json';
    file_put_contents($filename, json_encode($entry, JSON_UNESCAPED_UNICODE|JSON_PRETTY_PRINT));
}

// Respuesta
echo json_encode(['status'=>'ok','message'=> $sent ? 'Mensaje enviado por correo.' : 'Mensaje registrado en servidor.']);
exit;