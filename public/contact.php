<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

const MAX_BODY_BYTES = 32768;
const MAX_MESSAGE_CHARS = 2000;
const RATE_LIMIT_WINDOW = 600;
const RATE_LIMIT_MAX = 8;

$businessChoices = [
    'Group / General',
    'Nova Water',
    'Juice',
    'Carbonated Drinks',
    'Agro Processing',
    'Packaging',
    'Real Estate',
    'Transportation',
    'Distribution',
    'Recycling',
    'Other',
];
$interests = array_values(array_filter($businessChoices, static fn($value) => $value !== 'Group / General'));
$corporateInterests = ['Nova Water', 'Juice', 'Carbonated Drinks', 'Other'];
$vehicleOptions = ['Yes', 'No', 'Not currently', 'Prefer to discuss'];
$kinds = ['contact', 'quote', 'agent', 'corporate'];
const DEFAULT_FROM_EMAIL = 'noreply@melayanmanufacturing.com';
const DEFAULT_TO_EMAIL = 'contact@melayanmanufacturing.com';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    json_response(405, [
        'status' => 'error',
        'message' => 'This endpoint only accepts POST requests.',
    ]);
}

$originError = reject_disallowed_origin();
if ($originError !== null) {
    json_response(403, $originError);
}

if (rate_limited()) {
    json_response(429, [
        'status' => 'error',
        'message' => 'Too many requests. Please wait a few minutes and try again.',
    ]);
}

$payload = read_payload();
if ($payload === null) {
    json_response(400, [
        'status' => 'error',
        'message' => 'Please send a valid JSON or form submission.',
    ]);
}

$website = trim((string) ($payload['website'] ?? ''));
if ($website !== '') {
    json_response(400, [
        'status' => 'error',
        'message' => 'Submission could not be accepted.',
    ]);
}

$kind = (string) ($payload['kind'] ?? '');
if (!in_array($kind, $kinds, true)) {
    json_response(400, [
        'status' => 'error',
        'message' => 'Please correct the highlighted fields.',
        'fieldErrors' => ['kind' => ['Choose a valid enquiry type.']],
    ]);
}

[$data, $fieldErrors] = validate_payload($kind, $payload, $businessChoices, $interests, $corporateInterests, $vehicleOptions);
if ($fieldErrors) {
    json_response(422, [
        'status' => 'error',
        'message' => 'Please correct the highlighted fields.',
        'fieldErrors' => $fieldErrors,
    ]);
}

$config = load_resend_config();
if ($config === null) {
    json_response(500, [
        'status' => 'error',
        'message' => 'We could not send your request right now. Please try again shortly.',
    ]);
}

$reference = reference_for($data['submissionKey']);
$sent = send_resend_email($config, $kind, $data, $reference);
if (!$sent) {
    json_response(502, [
        'status' => 'error',
        'message' => 'We could not send your request right now. Please try again shortly.',
    ]);
}

json_response(200, [
    'status' => 'success',
    'message' => 'Thank you. Your request has been received.',
    'reference' => $reference,
]);

function json_response(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function read_payload(): ?array
{
    $length = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
    if ($length > MAX_BODY_BYTES) {
        json_response(413, [
            'status' => 'error',
            'message' => 'Submission is too large.',
        ]);
    }

    $contentType = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? ''));
    if (str_contains($contentType, 'application/json')) {
        $raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
        if ($raw === false || strlen($raw) > MAX_BODY_BYTES) {
            json_response(413, [
                'status' => 'error',
                'message' => 'Submission is too large.',
            ]);
        }
        $decoded = json_decode($raw, true);
        return is_array($decoded) ? $decoded : null;
    }

    if ($_POST) {
        return $_POST;
    }

    $raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
    if ($raw === false || $raw === '' || strlen($raw) > MAX_BODY_BYTES) {
        return null;
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : null;
}

function load_resend_config(): ?array
{
    $candidates = [];
    $home = getenv('HOME');
    if (is_string($home) && $home !== '') {
        $candidates[] = $home . '/private/melayan-resend.php';
    }
    $documentRoot = (string) ($_SERVER['DOCUMENT_ROOT'] ?? '');
    if ($documentRoot !== '') {
        $candidates[] = dirname($documentRoot) . '/private/melayan-resend.php';
        $candidates[] = dirname($documentRoot) . '/melayan-resend.php';
    }

    foreach ($candidates as $path) {
        if (!is_readable($path)) {
            continue;
        }
        $config = require $path;
        if (!is_array($config)) {
            continue;
        }
        $apiKey = trim((string) ($config['resend_api_key'] ?? ''));
        $from = trim((string) ($config['from_email'] ?? ''));
        $to = trim((string) ($config['to_email'] ?? ''));
        if ($from === '' || str_contains($from, 'REPLACE')) {
            $from = DEFAULT_FROM_EMAIL;
        }
        if ($to === '' || str_contains($to, 'REPLACE')) {
            $to = DEFAULT_TO_EMAIL;
        }
        if ($apiKey === '' || str_contains($apiKey, 'REPLACE')) {
            return null;
        }
        return [
            'resend_api_key' => $apiKey,
            'from_email' => $from,
            'to_email' => $to,
        ];
    }

    return null;
}

function reject_disallowed_origin(): ?array
{
    $allowed = allowed_origins();
    $origin = trim((string) ($_SERVER['HTTP_ORIGIN'] ?? ''));
    if ($origin !== '') {
        if (in_array(rtrim($origin, '/'), $allowed, true)) {
            header('Access-Control-Allow-Origin: ' . rtrim($origin, '/'));
            header('Vary: Origin');
            return null;
        }
        return [
            'status' => 'error',
            'message' => 'Submission could not be accepted.',
        ];
    }

    $referer = trim((string) ($_SERVER['HTTP_REFERER'] ?? ''));
    if ($referer !== '') {
        $refererOrigin = origin_from_url($referer);
        if ($refererOrigin !== null && in_array($refererOrigin, $allowed, true)) {
            return null;
        }
        return [
            'status' => 'error',
            'message' => 'Submission could not be accepted.',
        ];
    }

    $host = strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''));
    foreach ($allowed as $allowedOrigin) {
        $allowedHost = parse_url($allowedOrigin, PHP_URL_HOST);
        if (is_string($allowedHost) && strtolower($allowedHost) === $host) {
            return null;
        }
    }

    return [
        'status' => 'error',
        'message' => 'Submission could not be accepted.',
    ];
}

function allowed_origins(): array
{
    return [
        'https://melayanmanufacturing.com',
        'https://www.melayanmanufacturing.com',
    ];
}

function origin_from_url(string $url): ?string
{
    $parts = parse_url($url);
    if (!is_array($parts) || empty($parts['scheme']) || empty($parts['host'])) {
        return null;
    }
    $origin = $parts['scheme'] . '://' . $parts['host'];
    if (!empty($parts['port'])) {
        $origin .= ':' . $parts['port'];
    }
    return $origin;
}

function rate_limited(): bool
{
    $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
    $file = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . '/melayan-contact-rate.json';
    $now = time();
    $data = [];
    if (is_readable($file)) {
        $decoded = json_decode((string) file_get_contents($file), true);
        if (is_array($decoded)) {
            $data = $decoded;
        }
    }
    $recent = array_values(array_filter(
        $data[$ip] ?? [],
        static fn($timestamp) => is_int($timestamp) && $timestamp > $now - RATE_LIMIT_WINDOW
    ));
    if (count($recent) >= RATE_LIMIT_MAX) {
        return true;
    }
    $recent[] = $now;
    $data[$ip] = $recent;
    if (count($data) > 500) {
        $data = array_slice($data, -250, null, true);
    }
    @file_put_contents($file, json_encode($data), LOCK_EX);
    return false;
}

function validate_payload(
    string $kind,
    array $payload,
    array $businessChoices,
    array $interests,
    array $corporateInterests,
    array $vehicleOptions
): array {
    $errors = [];
    $submissionKey = trim((string) ($payload['submissionKey'] ?? ''));
    if (!preg_match('/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/', $submissionKey)) {
        $errors['submissionKey'] = ['A valid submission key is required.'];
    }

    $fullName = clean_text($payload['fullName'] ?? '');
    if ($fullName === '') {
        $errors['fullName'] = ['This field is required.'];
    } elseif (text_length($fullName) > 120) {
        $errors['fullName'] = ['Use 120 characters or fewer.'];
    }

    $email = trim((string) ($payload['email'] ?? ''));
    if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors['email'] = ['Enter a valid email address.'];
    }
    if (strlen($email) > 254) {
        $errors['email'] = ['Enter a valid email address.'];
    }

    $phone = trim((string) ($payload['phone'] ?? ''));
    if ($phone !== '' && (strlen($phone) < 7 || strlen($phone) > 40)) {
        $errors['phone'] = ['Enter a valid phone number.'];
    }

    if ($email === '' && $phone === '') {
        $errors['email'] = ['Provide an email address or phone number.'];
    }

    $consent = (string) ($payload['consent'] ?? '');
    if ($consent !== 'on') {
        $errors['consent'] = ['Please confirm that we may use these details to respond.'];
    }

    $message = clean_text($payload['message'] ?? '');
    if ($message === '') {
        $errors['message'] = ['This field is required.'];
    } elseif (text_length($message) > MAX_MESSAGE_CHARS) {
        $errors['message'] = ['Use ' . MAX_MESSAGE_CHARS . ' characters or fewer.'];
    }

    $data = [
        'kind' => $kind,
        'submissionKey' => $submissionKey,
        'fullName' => $fullName,
        'organization' => limit_text($payload['organization'] ?? '', 160, $errors, 'organization'),
        'email' => $email,
        'phone' => $phone,
        'city' => limit_text($payload['city'] ?? '', 120, $errors, 'city'),
        'message' => $message,
        'subject' => limit_text($payload['subject'] ?? '', 180, $errors, 'subject'),
        'business' => trim((string) ($payload['business'] ?? '')),
        'interest' => trim((string) ($payload['interest'] ?? '')),
        'quantity' => limit_text($payload['quantity'] ?? '', 120, $errors, 'quantity'),
        'deliveryLocation' => limit_text($payload['deliveryLocation'] ?? '', 240, $errors, 'deliveryLocation'),
        'timing' => limit_text($payload['timing'] ?? '', 160, $errors, 'timing'),
        'businessName' => limit_text($payload['businessName'] ?? '', 160, $errors, 'businessName'),
        'region' => limit_text($payload['region'] ?? '', 120, $errors, 'region'),
        'interestedProduct' => limit_text($payload['interestedProduct'] ?? '', 160, $errors, 'interestedProduct'),
        'businessExperience' => limit_text($payload['businessExperience'] ?? '', MAX_MESSAGE_CHARS, $errors, 'businessExperience'),
        'vehicleAvailability' => trim((string) ($payload['vehicleAvailability'] ?? '')),
    ];

    if ($kind === 'contact') {
        if (!in_array($data['business'], $businessChoices, true)) {
            $errors['business'] = ['This field is required.'];
        }
    }

    if ($kind === 'quote') {
        if (!in_array($data['interest'], $interests, true)) {
            $errors['interest'] = ['This field is required.'];
        }
    }

    if ($kind === 'corporate') {
        if (!in_array($data['interest'], $corporateInterests, true)) {
            $errors['interest'] = ['This field is required.'];
        }
        if ($data['deliveryLocation'] === '') {
            $errors['deliveryLocation'] = ['This field is required.'];
        }
    }

    if ($kind === 'agent') {
        if ($data['businessName'] === '') {
            $errors['businessName'] = ['This field is required.'];
        }
        if ($data['region'] === '') {
            $errors['region'] = ['This field is required.'];
        }
        if ($data['interestedProduct'] === '') {
            $errors['interestedProduct'] = ['This field is required.'];
        }
        if ($data['businessExperience'] === '') {
            $errors['businessExperience'] = ['This field is required.'];
        }
        if (!in_array($data['vehicleAvailability'], $vehicleOptions, true)) {
            $errors['vehicleAvailability'] = ['This field is required.'];
        }
    }

    return [$data, $errors];
}

function clean_text(mixed $value): string
{
    $text = trim(strip_tags((string) $value));
    return preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', $text) ?? '';
}

function text_length(string $text): int
{
    return function_exists('mb_strlen') ? mb_strlen($text) : strlen($text);
}

function limit_text(mixed $value, int $max, array &$errors, string $field): string
{
    $text = clean_text($value);
    if (text_length($text) > $max) {
        $errors[$field] = ['Use ' . $max . ' characters or fewer.'];
    }
    return $text;
}

function reference_for(string $submissionKey): string
{
    return 'MLY-' . strtoupper(substr(str_replace('-', '', $submissionKey), 0, 8));
}

function log_contact_error(string $message): void
{
    error_log('[melayan-contact] ' . $message);
}

function send_resend_email(array $config, string $kind, array $data, string $reference): bool
{
    $labels = [
        'contact' => 'contact',
        'quote' => 'quote',
        'agent' => 'agent application',
        'corporate' => 'corporate supply',
    ];
    $lines = [
        'Reference: ' . $reference,
        'Type: ' . strtoupper(str_replace('-', '_', $kind === 'agent' ? 'agent_application' : ($kind === 'corporate' ? 'corporate_supply' : $kind))),
        'Name: ' . $data['fullName'],
    ];
    if ($data['email'] !== '') {
        $lines[] = 'Email: ' . $data['email'];
    }
    if ($data['phone'] !== '') {
        $lines[] = 'Phone: ' . $data['phone'];
    }
    if ($data['organization'] !== '') {
        $lines[] = 'Organization: ' . $data['organization'];
    }
    if ($data['city'] !== '') {
        $lines[] = 'City: ' . $data['city'];
    }
    foreach ([
        'business' => 'Business',
        'subject' => 'Subject',
        'interest' => 'Interest',
        'quantity' => 'Quantity',
        'deliveryLocation' => 'Delivery location',
        'timing' => 'Timing',
        'businessName' => 'Business name',
        'region' => 'Region',
        'interestedProduct' => 'Interested product',
        'vehicleAvailability' => 'Vehicle availability',
        'businessExperience' => 'Business experience',
    ] as $key => $label) {
        if (($data[$key] ?? '') !== '') {
            $lines[] = $label . ': ' . $data[$key];
        }
    }
    $lines[] = '';
    $lines[] = $data['message'];

    $body = json_encode([
        'from' => $config['from_email'],
        'to' => [$config['to_email']],
        'subject' => 'New ' . ($labels[$kind] ?? 'enquiry') . ' — ' . $reference,
        'text' => implode("\n", $lines),
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

    $headers = [
        'Authorization: Bearer ' . $config['resend_api_key'],
        'Content-Type: application/json',
        'Idempotency-Key: melayan-lead-' . $data['submissionKey'],
        'User-Agent: melayan-web/1.0',
    ];

    if (function_exists('curl_init')) {
        $ch = curl_init('https://api.resend.com/emails');
        if ($ch === false) {
            log_contact_error('curl_init failed');
            return false;
        }
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_POSTFIELDS => $body,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 20,
        ]);
        $responseBody = curl_exec($ch);
        if ($responseBody === false) {
            log_contact_error('curl_exec failed: ' . curl_error($ch));
            curl_close($ch);
            return false;
        }
        $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        if ($status < 200 || $status >= 300) {
            log_contact_error('Resend HTTP ' . $status . ' body=' . substr((string) $responseBody, 0, 400));
            return false;
        }
        return true;
    }

    if (!ini_get('allow_url_fopen')) {
        log_contact_error('curl missing and allow_url_fopen disabled');
        return false;
    }

    $context = stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => implode("\r\n", $headers),
            'content' => $body,
            'timeout' => 20,
            'ignore_errors' => true,
        ],
    ]);
    $responseBody = @file_get_contents('https://api.resend.com/emails', false, $context);
    $status = 0;
    if (isset($http_response_header) && is_array($http_response_header)) {
        foreach ($http_response_header as $line) {
            if (preg_match('/^HTTP\/\S+\s+(\d+)/', $line, $matches)) {
                $status = (int) $matches[1];
                break;
            }
        }
    }
    if ($status < 200 || $status >= 300) {
        log_contact_error('Resend stream HTTP ' . $status . ' body=' . substr((string) $responseBody, 0, 400));
        return false;
    }
    return true;
}
