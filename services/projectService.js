const { createProject, listProjectsByTenantId, deleteProject, restoreProject } = require('../models/projectModel');

async function getProjectsForTenant(tenantId, options = {}) {
  return listProjectsByTenantId(tenantId, options);
}

async function createTenantProject({ tenantId, name, createdByUserId }) {
  return createProject({ tenantId, name, createdByUserId });
}

async function removeProject(tenantId, projectId) {
  return deleteProject(tenantId, projectId);
}

async function recoverProject(tenantId, projectId) {
  return restoreProject(tenantId, projectId);
}

module.exports = {
  getProjectsForTenant,
  createTenantProject,
  removeProject,
  recoverProject,
};

