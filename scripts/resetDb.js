const { sequelize } = require('../models/dbmodel');

async function resetDatabase() {
  console.log('Attempting to clear all data...');
  try {
    // Authenticate first
    await sequelize.authenticate();
    
    // Option 2: Using raw DELETE queries
    // We MUST delete in order: Projects -> Users -> Tenants
    // because of Foreign Key constraints.
    console.log('Running DELETE queries...');
    await sequelize.query('DELETE FROM projects');
    await sequelize.query('DELETE FROM users');
    await sequelize.query('DELETE FROM tenants');
    
    console.log('✅ Success: All data deleted using DELETE queries.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error clearing database:', error);
    process.exit(1);
  }
}

resetDatabase();
