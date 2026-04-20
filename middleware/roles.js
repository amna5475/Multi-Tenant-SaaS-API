function requireRole(requiredRole) {
  return (req, res, next) => {
    if (!req.user) return res.status(500).json({ error: 'Auth middleware not applied' });

    if (req.user.role !== requiredRole) {
      return res.status(403).json({ error: `Requires role: ${requiredRole}` });
    }

    return next();
  };
}

module.exports = { requireRole };

