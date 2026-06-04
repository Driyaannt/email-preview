# Email Readable - OTP Verification Service

A beautiful, modern OTP (One-Time Password) email verification system built with Node.js, Express, and vanilla HTML/CSS.

## 📁 Project Structure

```
email-readable-cws/
├── src/
│   └── server.js          # Express backend server
├── public/
│   └── index.html         # Frontend OTP form
├── css/
│   └── style.css          # Beautiful CSS styling
├── package.json
└── README.md
```

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Email:**
   - Open `src/server.js`
   - Replace `user` and `pass` with your Gmail credentials
   - Use an **App Password** (not your regular password) for Gmail

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   ```
   http://localhost:3000/public/index.html
   ```

## ✨ Features

- 🎨 **Modern Dark Theme** - Beautiful dark UI with gradients and animations
- 📱 **Responsive Design** - Works perfectly on mobile and desktop
- ⚡ **Loading States** - Smooth loading indicators
- 🔒 **Input Validation** - Email format validation
- 🎭 **Success/Error Messages** - Clear feedback for users
- 🌊 **Smooth Animations** - Floating icons, shimmer effects, transitions
- ♿ **Accessibility** - Reduced motion support, high contrast mode

## 📧 Email Configuration

The server uses Nodemailer with Gmail. For Gmail, you need to:

1. Enable 2-Factor Authentication on your Google account
2. Generate an App Password:
   - Go to Google Account → Security
   - Select "2-Step Verification"
   - Click "App passwords"
   - Generate a new app password for "Mail"
3. Use this app password in the `pass` field

## 🔧 API Endpoints

### POST /send-otp
Send OTP code to user's email.

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response (Success):**
```json
{
  "message": "OTP berhasil dikirim!"
}
```

**Response (Error):**
```json
{
  "message": "Gagal mengirim email OTP"
}
```

## 🎨 Styling Preview

The UI features:
- Dark navy background with gradient overlays
- Purple/indigo accent colors
- Floating animated email icon
- Glassmorphism card effect
- Animated gradient border
- Smooth hover transitions
- Custom SVG icons

## 📝 License

MIT License - Feel free to use and modify!