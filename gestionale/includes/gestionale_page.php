<?php
declare(strict_types=1);

require_once __DIR__ . '/auth.php';
startAppSession();

if (!isAppUserAuthenticated()) {
    header('Location: login.html');
    exit;
}

$pageTitles = [
    'dashboard' => 'Panoramica',
    'clients' => 'Clienti',
    'suppliers' => 'Fornitori',
    'employees' => 'Dipendenti e staff',
    'events' => 'Eventi e richieste',
    'quotes' => 'Preventivi',
    'contracts' => 'Contratti',
    'products' => 'Prodotti',
    'inventory' => 'Magazzino',
    'purchases' => 'Ordini fornitori',
    'equipment' => 'Attrezzature',
    'invoices' => 'Fatturazione',
    'payments' => 'Incassi e pagamenti',
    'expenses' => 'Spese',
    'accounting' => 'Contabilità e IVA',
    'agenda' => 'Agenda',
    'tasks' => 'Attività',
    'reports' => 'Report',
    'settings' => 'Impostazioni e dati',
];

if (!isset($pageTitles[$view])) {
    http_response_code(404);
    exit('Sezione gestionale non trovata.');
}

$templatePath = dirname(__DIR__) . '/templates/gestionale.html';
$template = file_get_contents($templatePath);
if ($template === false) {
    throw new RuntimeException('Impossibile caricare il template del gestionale.');
}

$userName = (string) $_SESSION['user_name'];
$replacements = [
    '{{PAGE_TITLE}}' => escapeHtml($pageTitles[$view]),
    '{{VIEW}}' => escapeHtml($view),
    '{{CSRF_TOKEN}}' => escapeHtml(appCsrfToken()),
    '{{USER_INITIAL}}' => escapeHtml(strtoupper(substr($userName, 0, 1))),
    '{{USER_NAME}}' => escapeHtml($userName),
    '{{GESTIONALE_SCRIPT}}' => '<script src="js/gestionale.js" defer></script>',
];

header('Content-Type: text/html; charset=utf-8');
echo strtr($template, $replacements);
