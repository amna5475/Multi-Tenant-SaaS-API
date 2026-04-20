const jwt = require('jsonwebtoken');
const config = require('../config/config');
const JWT_SECRET = config.jwt.secret;
const JWT_EXPIRES_IN = config.jwt.expiresIn;

function signAuthToken({ userId, tenantId, role }) {
  return jwt.sign({ userId, tenantId, role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

function verifyAuthToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

module.exports = {
  signAuthToken,
  verifyAuthToken,
};

