const { verifyAuthToken } = require('../helpers/tokenHelper');
const { getAuthUserById } = require('../services/authService');

function parseBearerToken(req) {
  const header = req.headers.authorization;
  if (!header) return null;
  const [type, token] = header.split(' ');
  if (type !== 'Bearer' || !token) return null;
  return token;
}

// Auth middleware:
// - verifies JWT
// - attaches req.user (loaded from store)
//
// Verifies JWT and loads user from PostgreSQL.
async function requireAuth(req, res, next) {
  const token = parseBearerToken(req);
  if (!token) return res.status(401).json({ error: 'Missing Bearer token' });

  try {
    const payload = verifyAuthToken(token);
    const user = await getAuthUserById(payload.userId);
    if (!user) return res.status(401).json({ error: 'Invalid token (user not found)' });
    req.user = user;

    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

module.exports = { requireAuth };

