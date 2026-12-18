<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Content-Type: application/json');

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

$name = isset($data['name']) ? strip_tags(trim($data['name'])) : '';
$phone = isset($data['phone']) ? strip_tags(trim($data['phone'])) : '';
$email = isset($data['email']) ? filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL) : '';
$concern = isset($data['concern']) ? strip_tags(trim($data['concern'])) : 'General Enquiry';
$message = isset($data['message']) ? strip_tags(trim($data['message'])) : '';
$language = isset($data['language']) ? strip_tags(trim($data['language'])) : 'en';
$source = isset($data['source']) ? strip_tags(trim($data['source'])) : 'Website';
$honeypot = isset($data['website']) ? trim($data['website']) : '';

// Server-side honeypot check: silently ignore bot submissions
if (!empty($honeypot)) {
    echo json_encode(['success' => true, 'message' => 'Enquiry submitted successfully.']);
    exit;
}

if (empty($name) || empty($phone)) {
    echo json_encode(['success' => false, 'message' => 'Name and Phone Number are required fields.']);
    exit;
}

// Google Sheets Apps Script Web App URL (paste your deployed Web App URL below)
$googleSheetWebhookUrl = 'https://script.google.com/macros/s/AKfycbxxxoMBk4JuqP4662MaNJ48SVo9OtaeuJJF85cvL6NJ29RxpikRl2sof5Q0-g2whcJGSA/exec';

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
        <td style='padding: 8px 0;'>{$name}</td>
      </tr>
      <tr>
        <td style='padding: 8px 0; font-weight: bold;'>Phone:</td>
        <td style='padding: 8px 0;'>{$phone}</td>
      </tr>
      <tr>
        <td style='padding: 8px 0; font-weight: bold;'>Email:</td>
        <td style='padding: 8px 0;'>{$email}</td>
      </tr>
      <tr>
        <td style='padding: 8px 0; font-weight: bold;'>Concern:</td>
        <td style='padding: 8px 0;'>{$concern}</td>
      </tr>
      <tr>
        <td style='padding: 8px 0; font-weight: bold; vertical-align: top;'>Message:</td>
        <td style='padding: 8px 0;'>{$message}</td>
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
