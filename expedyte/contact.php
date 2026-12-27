<?php
// Emails website enquiries to Expedyte Nova. Needs PHP hosting with mail() enabled.
const TO = 'hello@expedytenova.com';

function finish(int $code, bool $ok, string $text): void {
    http_response_code($code);
    if (str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json')) {
        header('Content-Type: application/json');
        echo json_encode(['ok' => $ok, 'message' => $text]);
    } else {
        header('Content-Type: text/plain; charset=utf-8');
        echo $text;
    }
    exit;
}

function field(string $key, int $max, bool $multiline = false): string {
    $v = $_POST[$key] ?? '';
    if (!is_string($v)) return '';
    // Line breaks in single-line fields could inject email headers.
    if (!$multiline) $v = preg_replace('/[\r\n\t\0]+/', ' ', $v);
    return trim(substr($v, 0, $max));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') finish(405, false, 'Please use the form on our website.');
if (field('company_fax', 100) !== '') finish(200, true, 'Thanks.'); // spam bot

$name = field('name', 100);
$academy = field('academy', 150);
$email = filter_var(field('email', 200), FILTER_VALIDATE_EMAIL);
if ($name === '' || $academy === '' || !$email) finish(422, false, 'Please fill in your name, academy and a valid email.');

$body = "Name: $name\nAcademy: $academy\nEmail: $email\n"
    . 'Phone: ' . field('phone', 40) . "\n"
    . 'Website: ' . field('website', 300) . "\n\n"
    . field('message', 3000, true) . "\n";
$headers = [
    'From' => 'Expedyte Nova website <' . TO . '>',
    'Reply-To' => $email,
    'Content-Type' => 'text/plain; charset=utf-8',
];
$subject = '=?UTF-8?B?' . base64_encode("Free review request: $academy") . '?=';

if (mail(TO, $subject, $body, $headers)) finish(200, true, 'Thanks, your request has been sent.');
error_log('contact.php: mail() failed');
finish(500, false, 'Your request was not sent. Please email ' . TO);
