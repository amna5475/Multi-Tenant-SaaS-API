const dbModel = require('./dbmodel');

module.exports = {
  AuditLog: dbModel.AuditLog,
  createAuditLog: dbModel.createAuditLog,
  listAuditLogsByTenantId: dbModel.listAuditLogsByTenantId,
};
