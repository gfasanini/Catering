<?php
declare(strict_types=1);

function findMockUserByEmail(string $email): ?array
{
    // Simulates: SELECT id, name, email, password_hash FROM users WHERE email = :email LIMIT 1
    $users = [
        [
            'id' => 1,
            'name' => 'Utente demo Velvet',
            'email' => 'demo@velvet.it',
            'password_hash' => password_hash('VelvetDemo2026!', PASSWORD_DEFAULT),
        ],
    ];

    foreach ($users as $user) {
        if (hash_equals($user['email'], strtolower(trim($email)))) {
            return $user;
        }
    }

    return null;
}
