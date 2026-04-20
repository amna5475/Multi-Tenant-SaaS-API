const dbModel = require('./dbmodel');

module.exports = {
  User: dbModel.User,
  createUser: dbModel.createUser,
  findUserByTenantAndEmail: dbModel.findUserByTenantAndEmail,
  getUserById: dbModel.getUserById,
  listUsersByTenantId: dbModel.listUsersByTenantId,
};
