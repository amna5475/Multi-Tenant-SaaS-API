const dbModel = require('./dbmodel');

module.exports = {
  Project: dbModel.Project,
  createProject: dbModel.createProject,
  deleteProject: dbModel.deleteProject,
  restoreProject: dbModel.restoreProject,
  listProjectsByTenantId: dbModel.listProjectsByTenantId,
};
