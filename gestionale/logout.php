<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/auth.php';

startAppSession();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit('Metodo non consentito.');
}

$tokenInput = $_POST['csrf_token'] ?? '';
$submittedToken = is_string($tokenInput) ? $tokenInput : '';
if (!hash_equals(appCsrfToken(), $submittedToken)) {
    http_response_code(403);
    exit('Richiesta non valida.');
}

$_SESSION = [];
session_destroy();

header('Location: ../index.html');
exit;
