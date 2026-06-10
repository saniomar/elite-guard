<?php
// 1. CORS Headers
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS"); // Restricted for security
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require "vendor/autoload.php";
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$request = $_SERVER["REQUEST_METHOD"];

if ($request === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);

    // Validation: Ensure data exists before processing
    if (!$data) {
        echo json_encode(["code" => 400, "message" => "Invalid JSON input"]);
        exit;
    }

    $clent_name      = $data["name"] ?? "N/A";
    $client_phone     = $data["phone"] ?? "N/A";
    $client_email     = $data["email"] ?? "N/A";
    $client_service   = $data["service"] ?? "General Inquiry";
    $client_message   = $data["message"] ?? "";
    $submited_time    = $data["submittedAt"] ?? date("Y-m-d H:i:s");

    $mail = new PHPMailer(true);

    try {
        // 2. SMTP Server Settings
        $mail->isSMTP();
        $mail->Host       = "smtp.hostinger.com";
        $mail->SMTPAuth   = true;
        $mail->Username   = "care@eliteguardcarcare.com";
        $mail->Password   = "EliteGuard2026@"; // Double-check this in hPanel!
        
        /* FIX: Port 465 + SMTPSecure 'ssl' is Hostinger's 
           recommended setup for stability in 2026.
        */
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; 
        $mail->Port       = 465;

        // 3. Sender and Recipient
        $mail->setFrom("care@eliteguardcarcare.com", "Elite Guard");
        $mail->addAddress("care@eliteguardcarcare.com", "Admin"); 
        $mail->addReplyTo($client_email, $clent_name);

        // 4. Content
        $mail->isHTML(true);
        $mail->Subject = "New Contact Request: $client_service";
        
        // Cleaned up the body variable slightly for readability
        $mail->Body = '
        <!DOCTYPE html>
        <html lang="en">
        <body style="margin:0; padding:0; background-color:#f4f4f4; font-family:Arial, sans-serif;">
          <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f4f4f4; padding:20px 0;">
            <tr>
              <td align="center">
                <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px; background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 16px rgba(0,0,0,0.08);">
                  <tr>
                    <td style="background: linear-gradient(135deg, #165f02 0%, #1e8c03 100%); padding:40px; text-align:center;">
                      <h1 style="margin:0; color:#ffffff; font-size:28px;">Elite Guard Car Care</h1>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:40px;">
                      <h2 style="color:#165f02;">New Message Received</h2>
                      <p><strong>Name:</strong> ' . htmlspecialchars($clent_name) . '</p>
                      <p><strong>Email:</strong> ' . htmlspecialchars($client_email) . '</p>
                      <p><strong>Phone:</strong> ' . htmlspecialchars($client_phone) . '</p>
                      <p><strong>Service:</strong> ' . htmlspecialchars($client_service) . '</p>
                      <hr style="border:0; border-top:1px solid #eee;">
                      <p><strong>Message:</strong></p>
                      <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #ddd;">
                        ' . nl2br(htmlspecialchars($client_message)) . '
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>';

        $mail->send();

        echo json_encode([
            "code" => 200,
            "status" => true,
            "message" => "Email Has Been Sent Successfully"
        ]);

    } catch (Exception $e) {
        // If PHPMailer fails, we catch the specific error
        echo json_encode([
            "code" => 403,
            "status" => false,
            "message" => "Mailer Error: " . $mail->ErrorInfo
        ]);
    }
} else {
    echo json_encode([
        "code" => 405,
        "status" => false,
        "message" => "Method Not Allowed"
    ]);
}
?>
