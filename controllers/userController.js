const { createTenantUser, getTenantUsers } = require('../services/authService');
const { logAction } = require('../services/auditService');

async function listTenantUsersController(req, res) {
  try {
    const users = await getTenantUsers(req.user.tenantId);
    return res.json({ users });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to list users' });
  }
}

async function createTenantUserController(req, res) {
  const { email, password, role } = req.body || {};

  if (!email || !password || !role) {
    return res.status(400).json({ error: 'email, password, role are required' });
  }

  if (!['admin', 'user'].includes(role)) {
    return res.status(400).json({ error: 'role must be admin or user' });
  }

  try {
    const user = await createTenantUser({
      tenantId: req.user.tenantId,
      email,
      password,
      role,
    });

    await logAction({
      tenantId: req.user.tenantId,
      userId: req.user.id,
      action: 'USER_CREATED',
      resourceType: 'User',
      resourceId: user.id,
      details: { email: user.email, role: user.role },
    });

    return res.status(201).json({ user });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'User email already exists in this tenant' });
    }
    return res.status(500).json({ error: 'Failed to create user' });
  }
}

module.exports = {
  listTenantUsersController,
  createTenantUserController,
};

