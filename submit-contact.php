<?php
// Only the IKOC site itself may call this endpoint from a browser.
// (Same-origin form posts need no CORS header at all.)
$allowedOrigins = ['https://ikoc.in', 'https://www.ikoc.in'];
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
if (in_array($origin, $allowedOrigins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Content-Type: application/json');
header('X-Content-Type-Options: nosniff');

/**
 * Clean a single-line field: strip tags, remove control characters and line
 * breaks (prevents email header injection), and cap the length.
 */
function clean_line($value, $max = 200) {
    $value = strip_tags(trim((string)$value));
    $value = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value);
    return mb_substr($value, 0, $max);
}

/** Escape a value for safe use inside the HTML email body. */
function esc($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Read input data
$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (!$data) {
    // Fallback to standard POST form data if JSON wasn't sent
    $data = $_POST;
}

$name = isset($data['name']) ? clean_line($data['name'], 100) : '';
$phone = isset($data['phone']) ? clean_line($data['phone'], 30) : '';
$email = isset($data['email']) ? filter_var(clean_line($data['email'], 120), FILTER_SANITIZE_EMAIL) : '';
$concern = isset($data['concern']) ? clean_line($data['concern'], 120) : 'General Enquiry';
$message = isset($data['message']) ? mb_substr(strip_tags(trim((string)$data['message'])), 0, 1000) : '';
$language = isset($data['language']) ? clean_line($data['language'], 5) : 'en';
$source = isset($data['source']) ? clean_line($data['source'], 60) : 'Website';
$honeypot = isset($data['website']) ? trim($data['website']) : '';

// Preferred appointment date (YYYY-MM-DD) from either landing page form; blank if missing or malformed.
$preferredDate = isset($data['preferred_date']) ? trim((string)$data['preferred_date']) : '';
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $preferredDate)) {
    $preferredDate = '';
}

// Preferred time slot, e.g. "5:30 PM - 6:00 PM". Only accepted in that exact format.
$preferredTime = isset($data['preferred_time']) ? clean_line($data['preferred_time'], 30) : '';
if (!preg_match('/^\d{1,2}:\d{2} [AP]M - \d{1,2}:\d{2} [AP]M$/', $preferredTime)) {
    $preferredTime = '';
}

// Ad attribution (click IDs and UTM tags) so leads can be tied to campaigns and keywords.
$attrKeys = ['lead_id', 'gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign',
             'utm_term', 'utm_content', 'utm_id', 'svc', 'landing_page', 'referrer'];
$attribution = [];
foreach ($attrKeys as $key) {
    $attribution[$key] = isset($data[$key]) ? clean_line($data[$key], 300) : '';
}

// Server-side honeypot check: silently ignore bot submissions
if (!empty($honeypot)) {
    echo json_encode(['success' => true, 'message' => 'Enquiry submitted successfully.']);
    exit;
}

if (empty($name) || empty($phone)) {
    echo json_encode(['success' => false, 'message' => 'Name and Phone Number are required fields.']);
    exit;
}

// Server-side phone check: 10-digit Indian mobile (optional +91 / 0), or an international number with a leading +.
$digits = preg_replace('/\D/', '', $phone);
$national = $digits;
if (strlen($national) === 12 && substr($national, 0, 2) === '91') {
    $national = substr($national, 2);
} elseif (strlen($national) === 11 && $national[0] === '0') {
    $national = substr($national, 1);
}
$isInternational = (substr($phone, 0, 1) === '+' && substr($phone, 0, 3) !== '+91');
$phoneOk = $isInternational
    ? (strlen($digits) >= 8 && strlen($digits) <= 15)
    : (preg_match('/^[6-9][0-9]{9}$/', $national) && !preg_match('/^(\d)\1{9}$/', $national));
if (!$phoneOk) {
    echo json_encode(['success' => false, 'message' => 'Please enter a valid phone number.']);
    exit;
}

// Clinic hours: closed on Sundays (the landing page enforces this too; this keeps it server-side).
if ($preferredDate !== '') {
    $apptDay = DateTime::createFromFormat('Y-m-d', $preferredDate, new DateTimeZone('Asia/Kolkata'));
    if ($apptDay && $apptDay->format('w') === '0') {
        echo json_encode(['success' => false, 'message' => 'We are closed on Sundays. Please choose a date from Monday to Saturday.']);
        exit;
    }
}

// Duplicate / flood guard: at most 3 submissions per phone number per hour.
// Keyed by phone (not IP) so shared networks and CDN proxies never block real patients.
$throttleDir = sys_get_temp_dir() . '/ikoc_leads';
if (!is_dir($throttleDir)) {
    @mkdir($throttleDir, 0700, true);
}
$throttleFile = $throttleDir . '/' . hash('sha256', $digits) . '.json';
$now = time();
$hits = [];
if (is_file($throttleFile)) {
    $stored = json_decode((string)@file_get_contents($throttleFile), true);
    if (is_array($stored)) {
        $hits = array_values(array_filter($stored, function ($t) use ($now) { return ($now - (int)$t) < 3600; }));
    }
}
if (count($hits) >= 3) {
    // Treat as success: the team already has this number, and bots learn nothing.
    echo json_encode(['success' => true, 'message' => 'Enquiry submitted successfully.']);
    exit;
}
$hits[] = $now;
@file_put_contents($throttleFile, json_encode($hits), LOCK_EX);

// Google Sheets Apps Script Web App URL (paste your deployed Web App URL below)
$googleSheetWebhookUrl = 'https://script.google.com/macros/s/AKfycbynZSmMjyb2mWRrJp9Gh6Zm5y6unM2Dc4DwJ2fS8KfAOzVs2rqsoKKtbERvqLuYgvQiAg/exec';

$sheetSaved = false;
if (!empty($googleSheetWebhookUrl) && function_exists('curl_init')) {
    $sheetPayload = json_encode([
        'timestamp' => date('Y-m-d H:i:s'),
        'name'      => $name,
        'phone'     => $phone,
        'email'     => $email,
        'concern'   => $concern,
        'message'   => $message,
        'language'  => $language,
        'source'    => $source,
        'preferred_date' => $preferredDate,
        'preferred_time' => $preferredTime,
        // Attribution fields (the Apps Script must add matching columns to store them).
        'lead_id'      => $attribution['lead_id'],
        'gclid'        => $attribution['gclid'],
        'gbraid'       => $attribution['gbraid'],
        'wbraid'       => $attribution['wbraid'],
        'utm_source'   => $attribution['utm_source'],
        'utm_medium'   => $attribution['utm_medium'],
        'utm_campaign' => $attribution['utm_campaign'],
        'utm_term'     => $attribution['utm_term'],
        'utm_content'  => $attribution['utm_content'],
        'svc'          => $attribution['svc'],
        'landing_page' => $attribution['landing_page'],
        'referrer'     => $attribution['referrer'],
    ]);

    $ch = curl_init($googleSheetWebhookUrl);
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => $sheetPayload,
        CURLOPT_HTTPHEADER     => ['Content-Type: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_TIMEOUT        => 6,
    ]);
    $sheetResponse = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($httpCode >= 200 && $httpCode < 400 && $sheetResponse !== false) {
        $sheetSaved = true;
    }
}

// Target email
$to = 'ikocsocial@gmail.com';

// Subject
$subject = 'New IKOC Website Lead: ' . $name;

// HTML-escaped copies for the email body
$nameHtml = esc($name);
$phoneHtml = esc($phone);
$emailHtml = esc($email);
$concernHtml = esc($concern);
$preferredDateHtml = esc($preferredDate);
$preferredTimeHtml = esc($preferredTime);
$messageHtml = nl2br(esc($message));
$campaignHtml = esc(trim(($attribution['utm_source'] ? $attribution['utm_source'] . ' / ' : '')
    . ($attribution['utm_campaign'] ?: '') . ($attribution['utm_term'] ? ' / ' . $attribution['utm_term'] : '')));
$gclidHtml = esc($attribution['gclid'] ?: ($attribution['gbraid'] ?: $attribution['wbraid']));

// Email Content (HTML)
$email_message = "
<html>
<head>
  <title>New Website Enquiry</title>
</head>
<body style='font-family: Arial, sans-serif; line-height: 1.6; color: #333;'>
  <div style='max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;'>
    <h2 style='color: #0F4C8C; border-bottom: 2px solid #0F4C8C; padding-bottom: 10px;'>New Enquiry from IKOC Website</h2>
    <table style='width: 100%; border-collapse: collapse; margin-top: 15px;'>
      <tr>
        <td style='padding: 8px 0; font-weight: bold; width: 150px;'>Name:</td>
        <td style='padding: 8px 0;'>{$nameHtml}</td>
      </tr>
      <tr>
        <td style='padding: 8px 0; font-weight: bold;'>Phone:</td>
        <td style='padding: 8px 0;'>{$phoneHtml}</td>
      </tr>
      <tr>
        <td style='padding: 8px 0; font-weight: bold;'>Email:</td>
        <td style='padding: 8px 0;'>{$emailHtml}</td>
      </tr>
      <tr>
        <td style='padding: 8px 0; font-weight: bold;'>Concern:</td>
        <td style='padding: 8px 0;'>{$concernHtml}</td>
      </tr>
      <tr>
        <td style='padding: 8px 0; font-weight: bold;'>Preferred Date:</td>
        <td style='padding: 8px 0;'>{$preferredDateHtml}</td>
      </tr>
      <tr>
        <td style='padding: 8px 0; font-weight: bold;'>Preferred Time:</td>
        <td style='padding: 8px 0;'>{$preferredTimeHtml}</td>
      </tr>
      <tr>
        <td style='padding: 8px 0; font-weight: bold; vertical-align: top;'>Message:</td>
        <td style='padding: 8px 0;'>{$messageHtml}</td>
      </tr>
      <tr>
        <td style='padding: 8px 0; font-weight: bold;'>Campaign:</td>
        <td style='padding: 8px 0;'>{$campaignHtml}</td>
      </tr>
      <tr>
        <td style='padding: 8px 0; font-weight: bold;'>Click ID:</td>
        <td style='padding: 8px 0;'>{$gclidHtml}</td>
      </tr>
    </table>
    <div style='margin-top: 25px; font-size: 11px; color: #666; border-top: 1px solid #eee; padding-top: 10px;'>
      This enquiry was submitted from the contact form on ikoc.in.
    </div>
  </div>
</body>
</html>
";

// Headers
$headers = [];
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-type: text/html; charset=UTF-8';
$headers[] = 'From: IKOC Website <no-reply@ikoc.in>';
$headers[] = 'Reply-To: ' . (!empty($email) ? $email : 'no-reply@ikoc.in');

// Send email
$emailSent = @mail($to, $subject, $email_message, implode("\r\n", $headers));

if ($emailSent || $sheetSaved) {
    echo json_encode(['success' => true, 'message' => 'Enquiry submitted successfully.']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to send enquiry. Please try again later.']);
}
