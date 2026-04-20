const axios = require('axios');

const API_URL = 'http://localhost:3000';

async function runTest() {
  console.log('🚀 Starting Multi-Tenant Feature Test...\n');

  try {
    // 1. Register Tenant A
    console.log('1️⃣ Registering Tenant A...');
    const regA = await axios.post(`${API_URL}/auth/register-tenant`, {
      companyName: 'Company Alpha',
      adminEmail: 'admin@alpha.com',
      adminPassword: 'password123'
    });
    const tenantA = regA.data.tenant;
    const tokenA = regA.data.token;
    console.log(`✅ Tenant A Registered: ${tenantA.name} (ID: ${tenantA.id})\n`);

    // 2. Create Project for Tenant A
    console.log('2️⃣ Creating Project for Tenant A...');
    const projA = await axios.post(`${API_URL}/projects`, 
      { name: 'Alpha Secret Project' },
      { headers: { Authorization: `Bearer ${tokenA}` } }
    );
    console.log(`✅ Project Created: ${projA.data.project.name}\n`);

    // 3. Register Tenant B
    console.log('3️⃣ Registering Tenant B...');
    const regB = await axios.post(`${API_URL}/auth/register-tenant`, {
      companyName: 'Company Beta',
      adminEmail: 'admin@beta.com',
      adminPassword: 'password123'
    });
    const tenantB = regB.data.tenant;
    const tokenB = regB.data.token;
    console.log(`✅ Tenant B Registered: ${tenantB.name} (ID: ${tenantB.id})\n`);

    // 4. TEST DATA ISOLATION: List projects for Tenant B
    console.log('4️⃣ Testing Data Isolation (Listing projects for Tenant B)...');
    const listB = await axios.get(`${API_URL}/projects`, {
      headers: { Authorization: `Bearer ${tokenB}` }
    });
    
    const projectsFound = listB.data.projects;
    console.log(`📊 Projects found for Tenant B: ${projectsFound.length}`);
    
    const leakedProject = projectsFound.find(p => p.name === 'Alpha Secret Project');
    if (leakedProject) {
      console.log('❌ FAILURE: Tenant B can see Tenant A\'s project! Isolation is broken.');
    } else {
      console.log('✅ SUCCESS: Tenant B cannot see Tenant A\'s data. Isolation is working!');
    }

  } catch (error) {
    console.error('❌ Test failed with error:', error.response ? error.response.data : error.message);
  }
}

runTest();
