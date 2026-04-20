const { createAuditLog, listAuditLogsByTenantId } = require('../models/auditLogModel');

async function logAction({ tenantId, userId, action, resourceType, resourceId, details }) {
  try {
    return await createAuditLog({ tenantId, userId, action, resourceType, resourceId, details });
  } catch (err) {
    console.error('Failed to create audit log:', err.message);
    // Audit log failures shouldn't crash the main operation
  }
}

async function getAuditLogs(tenantId, options = {}) {
  return listAuditLogsByTenantId(tenantId, options);
}

module.exports = {
  logAction,
  getAuditLogs,
};
