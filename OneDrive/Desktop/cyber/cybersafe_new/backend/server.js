const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();

const express    = require('express');
const mongoose   = require('mongoose');
const cors       = require('cors');
const helmet     = require('helmet');
const rateLimit  = require('express-rate-limit');
const cron       = require('node-cron');
const { Resend } = require('resend');

const REQUIRED_ENV = ['MONGO_URI','JWT_SECRET','ADMIN_EMAIL','ADMIN_PASSWORD','RESEND_API_KEY'];
const missingEnv = REQUIRED_ENV.filter(k => !process.env[k]);
if (missingEnv.length > 0) {
  console.error('❌ Missing env vars:', missingEnv.join(', '));
  process.exit(1);
}

const CONFIG = {
  MONGO_URI:      process.env.MONGO_URI,
  JWT_SECRET:     process.env.JWT_SECRET,
  ADMIN_EMAIL:    process.env.ADMIN_EMAIL,
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
  FRONTEND_URL:   process.env.FRONTEND_URL || 'http://localhost:3000',
  PORT:           parseInt(process.env.PORT || '5000', 10),
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  NODE_ENV:       process.env.NODE_ENV || 'development',
};

const resend = new Resend(CONFIG.RESEND_API_KEY);

async function sendMail({ to, subject, html }) {
  const { data, error } = await resend.emails.send({
    from: 'CyberSafe <onboarding@resend.dev>',
    to: Array.isArray(to) ? to : [to],
    subject, html,
  });
  if (error) throw new Error(error.message);
  return data;
}

const app = express();
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: [CONFIG.FRONTEND_URL, 'http://localhost:3000', 'http://localhost:4000'], credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/api/', rateLimit({ windowMs: 15*60*1000, max: 200, validate: { xForwardedForHeader: false } }));
app.use('/api/auth/', rateLimit({ windowMs: 15*60*1000, max: 20, validate: { xForwardedForHeader: false } }));

app.locals.sendMail = sendMail;
app.locals.config   = CONFIG;

console.log('🔄 Connecting to MongoDB...');
mongoose.connect(CONFIG.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000
})
.then(() => console.log('✅ MongoDB connected!'))
.catch(err => {
  console.error('❌ MongoDB error:', err.message);
  process.exit(1);
});

mongoose.connection.on('disconnected', () => console.warn('⚠️ MongoDB disconnected'));

app.use('/api/auth',  require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/alex',  require('./routes/alex'));
app.use('/api/cases', require('./routes/cases'));
app.use('/api/user',  require('./routes/user'));

app.get('/api/health', (req, res) => res.json({
  status: 'OK', message: 'CyberSafe API Running',
  timestamp: new Date().toISOString(),
  db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
}));

if (CONFIG.NODE_ENV === 'development') {
  app.get('/api/test-email', async (req, res) => {
    try {
      await sendMail({ to: CONFIG.ADMIN_EMAIL, subject: '✅ CyberSafe Test', html: '<h2>Email Working!</h2>' });
      res.json({ success: true, message: `Email sent to ${CONFIG.ADMIN_EMAIL}` });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  });
}

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

cron.schedule('0 9 * * *', async () => {
  try {
    const CrimeReport = require('./models/CrimeReport');
    const sevenDaysAgo = new Date(Date.now() - 7*24*60*60*1000);
    const staleCases = await CrimeReport.find({
      status: { $in: ['submitted','pending','under_review'] },
      submittedAt: { $lt: sevenDaysAgo },
    }).populate('userId','name email uniqueId');
    if (!staleCases.length) return;
    const list = staleCases.map(c => `<li><b>${c.crimeId}</b> — ${c.crimeType}</li>`).join('');
    await sendMail({
      to: CONFIG.ADMIN_EMAIL,
      subject: `⚠️ ${staleCases.length} Cases Unresolved — CyberSafe`,
      html: `<div style="font-family:sans-serif;padding:24px;"><h2>Cases Needing Attention</h2><ul>${list}</ul></div>`,
    });
    const now = new Date();
    await Promise.all(staleCases.map(c => { c.resubmitCount=(c.resubmitCount||0)+1; c.lastReminderSent=now; return c.save(); }));
    console.log(`✅ Cron: reminded ${staleCases.length} stale cases`);
  } catch (err) { console.error('❌ Cron error:', err.message); }
});

const server = app.listen(CONFIG.PORT, () => {
  console.log(`\n🚀 CyberSafe running on http://localhost:${CONFIG.PORT}`);
  console.log(`📧 Email: Resend API ✅`);
  console.log(`📋 Health: http://localhost:${CONFIG.PORT}/api/health\n`);
});

process.on('SIGTERM', () => { server.close(async () => { await mongoose.connection.close(); process.exit(0); }); });
process.on('SIGINT',  () => { server.close(async () => { await mongoose.connection.close(); process.exit(0); }); });
