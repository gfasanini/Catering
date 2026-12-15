<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/auth.php';
require_once __DIR__ . '/includes/mock_database.php';

startAppSession();
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respondWithJson(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (isAppUserAuthenticated()) {
        respondWithJson(200, ['authenticated' => true, 'redirect' => 'gestionale.php']);
    }

    respondWithJson(200, ['csrfToken' => appCsrfToken()]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: GET, POST');
    respondWithJson(405, ['message' => 'Metodo non consentito.']);
}

$emailInput = $_POST['email'] ?? '';
$usernameInput = $_POST['username'] ?? '';
$passwordInput = $_POST['password'] ?? '';
$tokenInput = $_POST['csrf_token'] ?? '';
$email = is_string($emailInput) ? trim($emailInput) : '';
$username = is_string($usernameInput) ? trim($usernameInput) : '';
$password = is_string($passwordInput) ? $passwordInput : '';
$submittedToken = is_string($tokenInput) ? $tokenInput : '';

if (!hash_equals(appCsrfToken(), $submittedToken)) {
    respondWithJson(400, ['message' => 'Sessione scaduta o richiesta non valida. Ricarica la pagina e riprova.']);
}

if (($username === '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) || $password === '') {
    respondWithJson(400, ['message' => 'Inserisci un nome utente o un indirizzo email valido e la password.']);
}

$adminUsername = getenv('VELVET_ADMIN_USERNAME') ?: 'gabriele.fasanini';
$adminPassword = getenv('VELVET_ADMIN_PASSWORD');

if ($username !== '' && hash_equals($adminUsername, $username)
    && is_string($adminPassword) && $adminPassword !== ''
    && hash_equals($adminPassword, $password)) {
    session_regenerate_id(true);
    $_SESSION['user_id'] = 'admin';
    $_SESSION['user_name'] = 'Gabriele Fasanini';

    respondWithJson(200, ['authenticated' => true, 'redirect' => 'gestionale.php']);
}

$email = $email !== '' ? $email : $username;
$user = filter_var($email, FILTER_VALIDATE_EMAIL) ? findMockUserByEmail($email) : null;
if ($user === null || !password_verify($password, $user['password_hash'])) {
    respondWithJson(401, ['message' => 'Email o password non corretti.']);
}

session_regenerate_id(true);
$_SESSION['user_id'] = $user['id'];
$_SESSION['user_name'] = $user['name'];

respondWithJson(200, ['authenticated' => true, 'redirect' => 'gestionale.php']);
