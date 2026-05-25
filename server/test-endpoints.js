const http = require('http');

const PORT = 5000;

function request(method, path, data = null, token = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: PORT,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };
    
    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }
    
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve({ status: res.statusCode, body: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, body });
        }
      });
    });
    
    req.on('error', (err) => reject(err));
    
    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

async function runTests() {
  console.log('--- STARTING PORTFOLIO API ENDPOINT TESTS ---');
  
  try {
    // Test 1: Get portfolio data
    console.log('\nTest 1: Fetching public portfolio data...');
    const r1 = await request('GET', '/api/portfolio');
    if (r1.status === 200 && r1.body.profile && r1.body.skills) {
      console.log('✓ Success! Portfolio data retrieved.');
      console.log(`Profile Name: ${r1.body.profile.name}`);
      console.log(`Skills Count: ${r1.body.skills.length}`);
    } else {
      console.error('✗ Failed to fetch portfolio data', r1);
      process.exit(1);
    }
    
    // Test 2: Login with incorrect password
    console.log('\nTest 2: Logging in with wrong password...');
    const r2 = await request('POST', '/api/login', { password: 'wrongpassword' });
    if (r2.status === 401) {
      console.log('✓ Success! Correctly blocked with 401 Unauthorized.');
    } else {
      console.error('✗ Failed! Expected 401 block, got:', r2.status);
      process.exit(1);
    }
    
    // Test 3: Login with correct password
    console.log('\nTest 3: Logging in with correct password...');
    const r3 = await request('POST', '/api/login', { password: 'admin123' });
    if (r3.status === 200 && r3.body.token) {
      console.log('✓ Success! Logged in and received JWT token.');
      const token = r3.body.token;
      
      // Test 4: CRUD operations on Skill
      console.log('\nTest 4: Adding a new skill...');
      const r4 = await request('POST', '/api/admin/skills', {
        name: 'Docker',
        category: 'Tools',
        level: 75
      }, token);
      
      if (r4.status === 201 && r4.body.data && r4.body.data.id) {
        console.log('✓ Success! Skill "Docker" added with ID:', r4.body.data.id);
        const skillId = r4.body.data.id;
        
        // Test 5: Update the skill
        console.log('\nTest 5: Updating the skill...');
        const r5 = await request('PUT', `/api/admin/skills/${skillId}`, {
          name: 'Docker & Containers',
          category: 'Tools',
          level: 80
        }, token);
        
        if (r5.status === 200 && r5.body.data.name === 'Docker & Containers') {
          console.log('✓ Success! Skill updated.');
          
          // Test 6: Delete the skill
          console.log('\nTest 6: Deleting the skill...');
          const r6 = await request('DELETE', `/api/admin/skills/${skillId}`, null, token);
          if (r6.status === 200) {
            console.log('✓ Success! Skill deleted.');
            
            // Verify deletion in database
            const r7 = await request('GET', '/api/portfolio');
            const deletedExists = r7.body.skills.some(s => s.id === skillId);
            if (!deletedExists) {
              console.log('✓ Success! Verified skill is no longer in the database.');
              console.log('\n--- ALL ENDPOINT TESTS PASSED SUCCESSFULLY! ---');
              process.exit(0);
            } else {
              console.error('✗ Failure! Skill still exists in DB after deletion.');
              process.exit(1);
            }
          } else {
            console.error('✗ Failed to delete skill', r6);
            process.exit(1);
          }
        } else {
          console.error('✗ Failed to update skill', r5);
          process.exit(1);
        }
      } else {
        console.error('✗ Failed to add skill', r4);
        process.exit(1);
      }
    } else {
      console.error('✗ Failed login with correct credentials', r3);
      process.exit(1);
    }
  } catch (err) {
    console.error('Error running test script:', err);
    process.exit(1);
  }
}

runTests();
