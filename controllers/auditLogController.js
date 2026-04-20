const { getAuditLogs } = require('../services/auditService');

async function listAuditLogsController(req, res) {
  try {
    const { limit, offset } = req.query;
    const options = {
      limit: limit ? parseInt(limit, 10) : 50,
      offset: offset ? parseInt(offset, 10) : 0,
    };

    const { logs, total } = await getAuditLogs(req.user.tenantId, options);
    return res.json({ logs, total, limit: options.limit, offset: options.offset });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to list audit logs' });
  }
}

module.exports = {
  listAuditLogsController,
};
