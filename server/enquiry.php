<?php
declare(strict_types=1);

// Deploy to api/enquiry.php on a PHP 8.1+ host. Configuration stays outside the web root.
function enquiry_reply(int $status, array $body): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex');
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function enquiry_date(string $value): bool
{
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', $value);
    return $date !== false && $date->format('Y-m-d') === $value;
}

function enquiry_length(string $value): int
{
    return preg_match_all('/./us', $value);
}

function enquiry_config(): array
{
    $config = [];
    $file = getenv('ENQUIRY_CONFIG_FILE') ?: dirname($_SERVER['DOCUMENT_ROOT']) . '/lolli-enquiry-config.php';
    if (is_file($file)) {
        $resolved = realpath($file);
        $webRoot = realpath($_SERVER['DOCUMENT_ROOT']);
        if (!$resolved || !$webRoot || str_starts_with($resolved, $webRoot . DIRECTORY_SEPARATOR)) {
            return [];
        }
        $loaded = require $resolved;
        if (is_array($loaded)) $config = $loaded;
    }
    foreach (['ENQUIRY_API_KEY', 'ENQUIRY_FROM', 'ENQUIRY_TO', 'ENQUIRY_API_URL', 'ENQUIRY_TEST_MODE'] as $name) {
        $value = getenv($name);
        if ($value !== false) $config[$name] = $value;
    }
    return $config;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    enquiry_reply(405, ['accepted' => false, 'error' => 'method']);
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $parts = parse_url($origin);
    $host = $parts['host'] ?? '';
    if (isset($parts['port'])) $host .= ':' . $parts['port'];
    if ($host !== ($_SERVER['HTTP_HOST'] ?? '')) enquiry_reply(403, ['accepted' => false, 'error' => 'origin']);
}
if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) {
    enquiry_reply(415, ['accepted' => false, 'error' => 'content_type']);
}
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 24576) enquiry_reply(413, ['accepted' => false, 'error' => 'size']);
$raw = file_get_contents('php://input', false, null, 0, 24577);
if ($raw === false || strlen($raw) > 24576) enquiry_reply(413, ['accepted' => false, 'error' => 'size']);
$data = json_decode($raw, true);
if (!is_array($data) || array_is_list($data)) enquiry_reply(400, ['accepted' => false, 'error' => 'json']);
$text = static fn(string $name): string => is_string($data[$name] ?? null) ? trim($data[$name]) : '';
$number = static fn(string $name): ?int => isset($data[$name]) &&
    (is_int($data[$name]) || (is_string($data[$name]) && preg_match('/^\d+$/D', $data[$name]))) ? (int) $data[$name] : null;
$value = [
    'name' => $text('name'), 'email' => $text('email'), 'phone' => $text('phone'),
    'arrival' => $text('arrival'), 'departure' => $text('departure'),
    'adults' => $number('adults'), 'children' => $number('children'),
    'message' => $text('message'), 'language' => $text('language'),
];
$fields = [];
$emailPattern = '/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/D';
if (enquiry_length($value['name']) < 2 || enquiry_length($value['name']) > 120 || preg_match('/[\r\n]/', $value['name'])) $fields[] = 'name';
if (strlen($value['email']) > 254 || !preg_match($emailPattern, $value['email'])) $fields[] = 'email';
if (enquiry_length($value['phone']) > 40 || preg_match('/[\r\n]/', $value['phone'])) $fields[] = 'phone';
$today = (new DateTimeImmutable('now', new DateTimeZone('Europe/Rome')))->format('Y-m-d');
if (!enquiry_date($value['arrival']) || $value['arrival'] < $today) $fields[] = 'arrival';
if (!enquiry_date($value['departure']) || $value['departure'] <= $value['arrival']) $fields[] = 'departure';
if ($value['adults'] === null || $value['adults'] < 1 || $value['adults'] > 10) $fields[] = 'adults';
if ($value['children'] === null || $value['children'] < 0 || $value['children'] > 10) $fields[] = 'children';
if (enquiry_length($value['message']) < 10 || enquiry_length($value['message']) > 5000) $fields[] = 'message';
if (($data['privacy'] ?? false) !== true) $fields[] = 'privacy';
if (!in_array($value['language'], ['it', 'en', 'fr', 'ru'], true)) $fields[] = 'language';
if ($text('website') !== '') $fields[] = 'website';
$requestId = $text('requestId');
if (!preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iD', $requestId)) $fields[] = 'requestId';
if ($fields) enquiry_reply(422, ['accepted' => false, 'error' => 'validation', 'fields' => $fields]);

try {
    $config = enquiry_config();
} catch (Throwable $error) {
    enquiry_reply(503, ['accepted' => false, 'error' => 'unconfigured']);
}
$key = $config['ENQUIRY_API_KEY'] ?? '';
$from = trim($config['ENQUIRY_FROM'] ?? '');
$to = trim($config['ENQUIRY_TO'] ?? '');
$fromAddress = preg_match('/<([^<>]+)>$/D', $from, $match) ? $match[1] : $from;
$endpoint = $config['ENQUIRY_API_URL'] ?? 'https://api.resend.com/emails';
$validEndpoint = $endpoint === 'https://api.resend.com/emails';
if (!$validEndpoint) {
    $url = parse_url($endpoint);
    $validEndpoint = ($config['ENQUIRY_TEST_MODE'] ?? '') === '1' &&
        ($url['scheme'] ?? '') === 'http' && in_array($url['host'] ?? '', ['localhost', '127.0.0.1', '[::1]'], true) && str_ends_with($to, '.test');
}
if (!$key || !preg_match($emailPattern, $fromAddress) || !preg_match($emailPattern, $to) ||
    preg_match('/[\r\n]/', $from) || !$validEndpoint || !function_exists('curl_init')) {
    enquiry_reply(503, ['accepted' => false, 'error' => 'unconfigured']);
}
$message = implode("\n", [
    'Richiesta preventivo dal sito Lolli Palace Hotel', '',
    'Lingua: ' . $value['language'], 'Nome: ' . $value['name'], 'Email: ' . $value['email'],
    'Telefono: ' . ($value['phone'] ?: '—'), 'Arrivo: ' . $value['arrival'], 'Partenza: ' . $value['departure'],
    'Adulti: ' . $value['adults'], 'Bambini: ' . $value['children'], '', $value['message'], '',
    'Informativa privacy presa visione: sì',
]);
$mail = [
    'from' => $from, 'to' => [$to], 'reply_to' => $value['email'],
    'subject' => 'Richiesta preventivo · ' . $value['arrival'] . ' · ' . strtoupper($value['language']), 'text' => $message,
];
$body = json_encode($mail, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
$curl = curl_init($endpoint);
curl_setopt_array($curl, [
    CURLOPT_POST => true, CURLOPT_POSTFIELDS => $body, CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => false, CURLOPT_CONNECTTIMEOUT => 5, CURLOPT_TIMEOUT => 12,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $key, 'Content-Type: application/json',
        'Idempotency-Key: lolli-' . $requestId . '-' . hash('sha256', $body),
    ],
]);
$response = curl_exec($curl);
$status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
$failed = $response === false;
curl_close($curl);
if ($failed) enquiry_reply(504, ['accepted' => false, 'error' => 'delivery']);
$result = json_decode($response, true);
if ($status < 200 || $status >= 300 || !is_string($result['id'] ?? null) || $result['id'] === '') {
    enquiry_reply(502, ['accepted' => false, 'error' => 'delivery']);
}
enquiry_reply(202, ['accepted' => true, 'id' => $result['id']]);
