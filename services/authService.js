const bcrypt = require('bcryptjs');
const config = require('../config/config');
const BCRYPT_ROUNDS = config.security.bcryptRounds;
const { createTenant, getTenantById } = require('../models/tenantModel');
const dbModel = require('../models/dbmodel');
const { signAuthToken } = require('../helpers/tokenHelper');

async function registerTenant({ companyName, adminEmail, adminPassword }) {
  const tenant = await createTenant({ name: companyName });
  const passwordHash = await bcrypt.hash(adminPassword, BCRYPT_ROUNDS);

  const adminUser = await dbModel.createUser({
    tenantId: tenant.id,
    email: adminEmail,
    passwordHash,
    role: 'admin',
  });

  const token = signAuthToken({
    userId: adminUser.id,
    tenantId: tenant.id,
    role: adminUser.role,
  });

  return {
    tenant: { id: tenant.id, name: tenant.name },
    user: { id: adminUser.id, email: adminUser.email, role: adminUser.role },
    token,
  };
}

async function login({ tenantId, email, password }) {
  const tenant = await getTenantById(tenantId);
  if (!tenant) return { type: 'TENANT_NOT_FOUND' };

  const user = await dbModel.findUserByTenantAndEmail({ tenantId, email });
  if (!user) return { type: 'INVALID_CREDENTIALS' };

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return { type: 'INVALID_CREDENTIALS' };

  const token = signAuthToken({
    userId: user.id,
    tenantId: user.tenantId,
    role: user.role,
  });

  return {
    type: 'SUCCESS',
    data: {
      tenant: { id: tenant.id, name: tenant.name },
      user: { id: user.id, email: user.email, role: user.role },
      token,
    },
  };
}

async function getAuthUserById(userId) {
  const user = await dbModel.getUserById(userId);
  if (!user) return null; 

  return {
    id: user.id,
    tenantId: user.tenantId,
    role: user.role,
    email: user.email,
  };
}

async function createTenantUser({ tenantId, email, password, role }) {
  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  const user = await dbModel.createUser({
    tenantId,
    email,
    passwordHash,
    role,
  });

  return {
    id: user.id,
    tenantId: user.tenantId,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}

async function getTenantUsers(tenantId) {
  const users = await dbModel.listUsersByTenantId(tenantId);
  return users.map((user) => ({
    id: user.id,
    tenantId: user.tenantId,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  }));
}

module.exports = {
  registerTenant,
  login,
  getAuthUserById,
  createTenantUser,
  getTenantUsers,
};

