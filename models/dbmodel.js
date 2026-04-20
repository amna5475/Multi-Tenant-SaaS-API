const config = require('../config/config');
const { Sequelize, DataTypes } = require('sequelize');

const { database } = config;

const sequelize = database.url
  ? new Sequelize(database.url, {
      dialect: 'postgres',
      logging: false,
      pool: {
        max: database.settings.dbConnections.max,
        min: database.settings.dbConnections.min,
        idle: database.settings.idleTime,
        acquire: database.settings.aquireDB,
        evict: database.settings.evictDB,
      },
      timezone: 'Asia/Karachi'
    })
  : new Sequelize(database.dbName, database.username, database.password, {
      dialect: 'postgres',
      host: database.host,
      port: database.port,
      logging: false,
      pool: {
        max: database.settings.dbConnections.max,
        min: database.settings.dbConnections.min,
        idle: database.settings.idleTime,
        acquire: database.settings.aquireDB,
        evict: database.settings.evictDB,
      },
      timezone: 'Asia/Karachi'
    });

sequelize
  .authenticate()
  .then(() => {
    console.log('Connection has been established successfully.');
  })
  .catch(err => {
    console.error('Unable to connect to the database:', err);
  });

/**
 * Define Models
 */

const Tenant = sequelize.define('Tenant', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  createdAt: { allowNull: true, type: DataTypes.DATE, field: 'created_at' },
  updatedAt: { allowNull: true, type: DataTypes.DATE, field: 'updated_at' }
}, {
  tableName: 'tenants',
  timestamps: true,
});

const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  tenantId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'tenant_id',
    references: {
      model: 'tenants',
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isEmail: true,
    },
  },
  passwordHash: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'password_hash',
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isIn: [['admin', 'user']],
    },
  },
  createdAt: { allowNull: true, type: DataTypes.DATE, field: 'created_at' },
  updatedAt: { allowNull: true, type: DataTypes.DATE, field: 'updated_at' }
}, {
  tableName: 'users',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['tenant_id', 'email'],
    },
  ],
});

const Project = sequelize.define('Project', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  tenantId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'tenant_id',
    references: {
      model: 'tenants',
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  createdByUserId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'created_by_user_id',
    references: {
      model: 'users',
      key: 'id',
    },
    onDelete: 'RESTRICT',
  },
  createdAt: { allowNull: true, type: DataTypes.DATE, field: 'created_at' },
  updatedAt: { allowNull: true, type: DataTypes.DATE, field: 'updated_at' },
  deletedAt: { allowNull: true, type: DataTypes.DATE, field: 'deleted_at' }
}, {
  tableName: 'projects',
  timestamps: true,
  paranoid: true,
});

const AuditLog = sequelize.define('AuditLog', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  tenantId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'tenant_id',
    references: {
      model: 'tenants',
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: true,
    field: 'user_id',
    references: {
      model: 'users',
      key: 'id',
    },
    onDelete: 'SET NULL',
  },
  action: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  resourceType: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'resource_type',
  },
  resourceId: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'resource_id',
  },
  details: {
    type: DataTypes.JSONB,
    allowNull: true,
  },
  createdAt: { allowNull: true, type: DataTypes.DATE, field: 'created_at' },
  updatedAt: { allowNull: true, type: DataTypes.DATE, field: 'updated_at' }
}, {
  tableName: 'audit_logs',
  timestamps: true,
});

/**
 * Define Associations
 */

Tenant.hasMany(User, { foreignKey: 'tenantId', onDelete: 'CASCADE' });
User.belongsTo(Tenant, { foreignKey: 'tenantId' });

Tenant.hasMany(Project, { foreignKey: 'tenantId', onDelete: 'CASCADE' });
Project.belongsTo(Tenant, { foreignKey: 'tenantId' });

User.hasMany(Project, { foreignKey: 'createdByUserId', onDelete: 'RESTRICT' });
Project.belongsTo(User, { foreignKey: 'createdByUserId' });

Tenant.hasMany(AuditLog, { foreignKey: 'tenantId', onDelete: 'CASCADE' });
AuditLog.belongsTo(Tenant, { foreignKey: 'tenantId' });

User.hasMany(AuditLog, { foreignKey: 'userId', onDelete: 'SET NULL' });
AuditLog.belongsTo(User, { foreignKey: 'userId' });

/**
 * Exports following the structure of d:\NodeApp\models\dbModel.js
 */

exports.Models = async () => {
  return {
    tenant: Tenant,
    user: User,
    project: Project,
    auditLog: AuditLog,
  };
};

exports.sequelize = sequelize;
exports.Op = Sequelize.Op;

exports.dbsync = async function () {
  try {
    await exports.Models();
    await sequelize.sync({
      force: false,
      alter: true
    });
    console.log('Database synchronized successfully.');
  } catch (err) {
    console.error('Database synchronization failed:', err);
    throw err;
  }
};

exports.healthcheck = async function () {
  try {
    let data = await sequelize.query("SELECT NOW()", { type: sequelize.QueryTypes.SELECT });
    return data;
  } catch (error) {
    console.error('Healthcheck failed:', error);
    throw error;
  }
};

exports.connectionCheck = exports.healthcheck;

// Original project exports for compatibility
exports.Tenant = Tenant;
exports.User = User;
exports.Project = Project;
exports.AuditLog = AuditLog;

exports.createTenant = async ({ name }) => {
  const tenant = await Tenant.create({ name });
  return tenant.get({ plain: true });
};

exports.getTenantById = async (tenantId) => {
  const tenant = await Tenant.findByPk(tenantId);
  return tenant ? tenant.get({ plain: true }) : null;
};

exports.createUser = async ({ tenantId, email, passwordHash, role }) => {
  const normalizedEmail = email.toLowerCase();
  const user = await User.create({ tenantId, email: normalizedEmail, passwordHash, role });
  return user.get({ plain: true });
};

exports.findUserByTenantAndEmail = async ({ tenantId, email }) => {
  const normalizedEmail = email.toLowerCase();
  const user = await User.findOne({ where: { tenantId, email: normalizedEmail } });
  return user ? user.get({ plain: true }) : null;
};

exports.getUserById = async (userId) => {
  const user = await User.findByPk(userId);
  return user ? user.get({ plain: true }) : null;
};

exports.listUsersByTenantId = async (tenantId) => {
  const users = await User.findAll({
    where: { tenantId },
    order: [['created_at', 'DESC']],
  });
  return users.map((u) => u.get({ plain: true }));
};

exports.createProject = async ({ tenantId, name, createdByUserId }) => {
  const project = await Project.create({ tenantId, name, createdByUserId });
  return project.get({ plain: true });
};

exports.deleteProject = async (tenantId, projectId) => {
  return Project.destroy({
    where: { id: projectId, tenantId },
  });
};

exports.restoreProject = async (tenantId, projectId) => {
  return Project.restore({
    where: { id: projectId, tenantId },
  });
};

exports.listProjectsByTenantId = async (tenantId, { limit = 10, offset = 0, search = '', includeDeleted = false } = {}) => {
  const where = { tenantId };
  if (search) {
    where.name = { [Sequelize.Op.iLike]: `%${search}%` };
  }

  const { count, rows } = await Project.findAndCountAll({
    where,
    limit,
    offset,
    order: [['created_at', 'DESC']],
    paranoid: !includeDeleted,
  });

  return {
    total: count,
    projects: rows.map((p) => p.get({ plain: true })),
  };
};

exports.createAuditLog = async ({ tenantId, userId, action, resourceType, resourceId, details }) => {
  const log = await AuditLog.create({ tenantId, userId, action, resourceType, resourceId, details });
  return log.get({ plain: true });
};

exports.listAuditLogsByTenantId = async (tenantId, { limit = 50, offset = 0 } = {}) => {
  const { count, rows } = await AuditLog.findAndCountAll({
    where: { tenantId },
    limit,
    offset,
    order: [['created_at', 'DESC']],
  });
  return {
    total: count,
    logs: rows.map((r) => r.get({ plain: true })),
  };
};
