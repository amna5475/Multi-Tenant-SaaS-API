const {
  getProjectsForTenant,
  createTenantProject,
  removeProject,
  recoverProject,
} = require('../services/projectService');
const { logAction } = require('../services/auditService');

async function listProjectsController(req, res) {
  try {
    const { limit, offset, search, includeDeleted } = req.query;
    const options = {
      limit: limit ? parseInt(limit, 10) : 10,
      offset: offset ? parseInt(offset, 10) : 0,
      search: search || '',
      includeDeleted: includeDeleted === 'true',
    };

    const { projects, total } = await getProjectsForTenant(req.user.tenantId, options);
    return res.json({ projects, total, limit: options.limit, offset: options.offset });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to list projects' });
  }
}

async function createProjectController(req, res) {
  const { name } = req.body || {};
  if (!name) return res.status(400).json({ error: 'name is required' });

  try {
    const project = await createTenantProject({
      tenantId: req.user.tenantId,
      name,
      createdByUserId: req.user.id,
    });

    await logAction({
      tenantId: req.user.tenantId,
      userId: req.user.id,
      action: 'PROJECT_CREATED',
      resourceType: 'Project',
      resourceId: project.id,
      details: { name: project.name },
    });

    return res.status(201).json({ project });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to create project' });
  }
}

async function deleteProjectController(req, res) {
  const { id } = req.params;
  try {
    const deletedCount = await removeProject(req.user.tenantId, id);
    if (deletedCount === 0) return res.status(404).json({ error: 'Project not found' });

    await logAction({
      tenantId: req.user.tenantId,
      userId: req.user.id,
      action: 'PROJECT_DELETED',
      resourceType: 'Project',
      resourceId: id,
    });

    return res.json({ message: 'Project soft-deleted successfully' });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to delete project' });
  }
}

async function restoreProjectController(req, res) {
  const { id } = req.params;
  try {
    await recoverProject(req.user.tenantId, id);

    await logAction({
      tenantId: req.user.tenantId,
      userId: req.user.id,
      action: 'PROJECT_RESTORED',
      resourceType: 'Project',
      resourceId: id,
    });

    return res.json({ message: 'Project restored successfully' });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to restore project' });
  }
}

module.exports = {
  listProjectsController,
  createProjectController,
  deleteProjectController,
  restoreProjectController,
};

