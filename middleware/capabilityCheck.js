require('dotenv').config();
const crypto = require('crypto');

module.exports = function capabilityCheck(req, res, next) {
  const capCode = req.headers['x-capability-code'] || req.body?.capability_code;

  if (!capCode) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Capability code required.',
      layer: 'Layer 2 - Capability Gate'
    });
  }

  // Constant-time comparison to prevent timing attacks
  const expected = process.env.CAPABILITY_SECRET;
  const valid =
    capCode.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(capCode), Buffer.from(expected));

  if (!valid) {
    return res.status(403).json({
      error: 'Forbidden',
      message: 'Invalid capability code.',
      layer: 'Layer 2 - Capability Gate'
    });
  }

  next();
};