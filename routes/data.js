const express = require('express');
const router = express.Router();
const pool = require('../db/database');
const capabilityCheck = require('../middleware/capabilityCheck');

router.get('/users', capabilityCheck, async (req, res) => {
  const result = await pool.query('SELECT id, username, created_at FROM users');
  res.json({ success: true, count: result.rows.length, users: result.rows });
});

router.get('/threats', capabilityCheck, async (req, res) => {
  const result = await pool.query(
    'SELECT * FROM access_log WHERE blocked = 1 ORDER BY timestamp DESC LIMIT 50'
  );
  res.json({ success: true, threats: result.rows });
});

router.get('/logs', capabilityCheck, async (req, res) => {
  const result = await pool.query(
    'SELECT * FROM access_log ORDER BY timestamp DESC LIMIT 100'
  );
  res.json({ success: true, logs: result.rows });
});

module.exports = router;