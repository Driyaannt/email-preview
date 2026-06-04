const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

// Load environment variables
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from public directory
app.use(express.static(path.join(__dirname, "../public")));

// Serve template files
app.use("/templates", express.static(path.join(__dirname, "../templates")));

// Konfigurasi Email (Contoh menggunakan Gmail)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

// Helper function to get email template
function getEmailTemplate(otpCode, isPreview = false) {
  let html = fs.readFileSync(
    path.join(__dirname, "../templates/email-template.html"),
    "utf8",
  );

  // Replace placeholders
  html = html.replace(/\{\{OTP_CODE\}\}/g, otpCode);
  html = html.replace(/\{\{YEAR\}\}/g, new Date().getFullYear().toString());

  // For email, use full URL path so it renders in email clients
  const baseUrl = `http://localhost:${PORT}`;
  html = html.replace(
    /src="kelava-logo.png"/g,
    `src="${baseUrl}/templates/kelava-logo.png"`,
  );

  return html;
}

// Endpoint untuk mengirim OTP
app.post("/send-otp", async (req, res) => {
  const { email } = req.body;

  // Validasi email
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Format email tidak valid" });
  }

  // Menghasilkan 6 digit angka random
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

  // Get email HTML from template
  const emailHtml = getEmailTemplate(otpCode, false);

  const mailOptions = {
    from: process.env.GMAIL_USER,
    to: email,
    subject: "Kode OTP Anda - Ciputra Points",
    text: `Kode rahasia Anda adalah: ${otpCode}\n\nJangan berikan kode ini kepada siapapun.\n\nPesan ini dikirim secara otomatis oleh Email Readable.`,
    html: emailHtml,
  };

  try {
    await transporter.sendMail(mailOptions);

    console.log(`✅ OTP ${otpCode} dikirim ke ${email}`);
    res.status(200).json({ message: "OTP berhasil dikirim!" });
  } catch (error) {
    console.error("❌ Error mengirim email:", error);
    res.status(500).json({ message: "Gagal mengirim email OTP" });
  }
});

// Preview email template (for development)
app.get("/preview-email", (req, res) => {
  const sampleOtp = "123456";
  const emailHtml = getEmailTemplate(sampleOtp, true);
  res.type("text/html").send(emailHtml);
});

// Root route - serve the frontend
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🚀 Email Readable Server Started!                        ║
║                                                            ║
║   📍 URL: http://localhost:${PORT}                            ║
║   📧 OTP Endpoint: http://localhost:${PORT}/send-otp         ║
║   📧 Preview Email: http://localhost:${PORT}/preview-email   ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `);
});
