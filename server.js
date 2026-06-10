
require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const path = require('path');

const sqlGuard = require('./middleware/sqlGuard');
const authRoutes = require('./routes/auth');
const dataRoutes = require('./routes/data');

const app = express();
const PORT = process.env.PORT || 3000;

// Security headers
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting (brute-force protection)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { error: 'Too many requests, please try again later.' }
});
app.use(limiter);

// Serve frontend
app.use(express.static(path.join(__dirname, 'public')));

// Apply SQL injection guard to all API routes (Layer 1)
app.use('/api', sqlGuard);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/data', dataRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'online', security: 'double-layer active' });
});

app.listen(PORT, () => {
  console.log(`\n🛡️  SQL Injection Detection System running on port ${PORT}`);
  console.log(`🔐 Layer 1: SQL Guard - ACTIVE`);
  console.log(`🔑 Layer 2: Capability Code Gate - ACTIVE`);
  console.log(`🔒 AES-256 Encryption - ACTIVE\n`);
});