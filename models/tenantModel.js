const dbModel = require('./dbmodel');

module.exports = {
  Tenant: dbModel.Tenant,
  createTenant: dbModel.createTenant,
  getTenantById: dbModel.getTenantById,
};
