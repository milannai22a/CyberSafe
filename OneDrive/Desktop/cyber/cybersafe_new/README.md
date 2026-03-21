# 🛡️ CyberSafe — AI-Powered Cyber Crime Support Platform

India's first full-stack AI platform for cyber crime victims. Built with React, Node.js, MongoDB, and OpenAI GPT-4o.

---

## 🚀 QUICK START

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Gmail account (for SMTP)
- OpenAI API key

---

## ⚙️ SETUP INSTRUCTIONS

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your credentials (see below)
npm install
npm start
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

### 3. Environment Variables (backend/.env)

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/cybersafe
# Or MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cybersafe

# JWT Secret (change this!)
JWT_SECRET=your_super_secret_key_change_this_in_production_2024

# Email SMTP (Gmail)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your.email@gmail.com
SMTP_PASS=your_gmail_app_password   # Use App Password, not regular password

# Admin Credentials (DO NOT CHANGE - hardcoded in system)
ADMIN_EMAIL=mukeshbhainai1978@gmail.com
ADMIN_PHONE=9265856989
ADMIN_PASSWORD=Helloalex2212

# OpenAI (for Alex AI)
OPENAI_API_KEY=sk-your-openai-api-key-here

# App
PORT=5000
NODE_ENV=production
FRONTEND_URL=http://localhost:3000
```

### 4. Gmail App Password Setup
1. Go to Google Account → Security
2. Enable 2-Step Verification
3. Go to App Passwords
4. Create app password for "Mail"
5. Use that 16-char password as SMTP_PASS

---

## 🌐 DEPLOYMENT

### Deploy Backend (Railway / Render / VPS)
1. Push backend to GitHub
2. Connect to Railway/Render
3. Add environment variables
4. Deploy

### Deploy Frontend (Vercel / Netlify)
1. Push frontend to GitHub
2. Connect to Vercel
3. Set build command: `npm run build`
4. Set output dir: `build`
5. Add environment variable: `REACT_APP_API_URL=your-backend-url`

### MongoDB Atlas (Free Tier)
1. Create account at mongodb.com/atlas
2. Create free cluster
3. Add connection string to MONGODB_URI

---

## 🏗️ PROJECT STRUCTURE

```
cybersafe/
├── backend/
│   ├── server.js              # Main Express server
│   ├── models/
│   │   ├── User.js            # User model (Aadhaar verified)
│   │   ├── CrimeReport.js     # Crime report model
│   │   ├── ChatSession.js     # Alex chat sessions
│   │   └── Feedback.js        # User feedbacks
│   ├── routes/
│   │   ├── auth.js            # Registration, Login, Admin auth
│   │   ├── alex.js            # Alex AI chat & report generation
│   │   ├── admin.js           # Admin dashboard APIs
│   │   ├── cases.js           # User case tracking
│   │   └── user.js            # Profile management
│   ├── middleware/
│   │   └── auth.js            # JWT protection middleware
│   └── utils/
│       └── emailService.js    # All email templates
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js             # Routes & layout
        ├── index.css          # Global styles
        ├── context/
        │   └── AuthContext.js # Auth state management
        ├── components/
        │   ├── Navbar.js      # Navigation
        │   └── Footer.js      # Footer with helplines
        └── pages/
            ├── HomePage.js        # Landing page with stats
            ├── RegisterPage.js    # 4-step Aadhaar registration
            ├── LoginPage.js       # 2-step secure login
            ├── AlexPage.js        # AI chat investigator
            ├── AwarenessPage.js   # Cyber crime prevention guide
            ├── ProfilePage.js     # User account & case tracking
            ├── AdminLoginPage.js  # Admin authentication
            └── AdminDashboard.js  # Full admin control panel
```

---

## 🔐 SECURITY FEATURES

- ✅ Aadhaar verification on registration
- ✅ OTP verification (registration + login)
- ✅ JWT authentication with 7-day expiry
- ✅ bcrypt password hashing (12 rounds)
- ✅ Rate limiting (100 req/15min, 10 auth/15min)
- ✅ Helmet.js security headers
- ✅ CORS protection
- ✅ Admin-only routes with role-based JWT
- ✅ Input validation & sanitization
- ✅ Password strength enforcement

---

## 🤖 ALEX AI CAPABILITIES

Alex is powered by GPT-4o and can:
1. Identify if the issue is a cyber crime
2. Collect evidence and case details
3. Generate professional NCC complaint reports
4. Email reports to admin for approval
5. Submit to NCC portal after approval
6. Provide step-by-step guidance
7. Alert admin for unresolved 7-day-old cases (cron job)

---

## 📋 ADMIN CREDENTIALS

```
Email:    mukeshbhainai1978@gmail.com
Phone:    9265856989
Password: Helloalex2212
```
Access admin panel at: `/admin/login`

---

## 📞 HELPLINES FEATURED

- Cyber Crime Helpline: **1930**
- Women Helpline: **1091**
- Child Helpline: **1098**
- Police: **100**
- CERT-In: **1800-11-4949**
- RBI Ombudsman: **14448**
