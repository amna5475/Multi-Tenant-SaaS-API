const { registerTenant, login } = require('../services/authService');

async function registerTenantController(req, res) {
  const { companyName, adminEmail, adminPassword } = req.body || {};

  if (!companyName || !adminEmail || !adminPassword) {
    return res.status(400).json({
      error: 'companyName, adminEmail, adminPassword are required',
    });
  }

  try {
    const result = await registerTenant({ companyName, adminEmail, adminPassword });
    return res.status(201).json(result);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'Admin email already exists for this tenant' });
    }
    return res.status(500).json({ error: 'Failed to register tenant' });
  }
}

async function loginController(req, res) {
  const { tenantId, email, password } = req.body || {};

  if (!tenantId || !email || !password) {
    return res.status(400).json({ error: 'tenantId, email, password are required' });
  }

  try {
    const result = await login({ tenantId, email, password });
    if (result.type === 'TENANT_NOT_FOUND') return res.status(404).json({ error: 'Tenant not found' });
    if (result.type === 'INVALID_CREDENTIALS') return res.status(401).json({ error: 'Invalid credentials' });
    return res.json(result.data);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to login' });
  }
}

module.exports = {
  registerTenantController,
  loginController,
};

