// Comprehensive verification script for Campus Resource Management System
const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Campus Resource Management System Setup...\n');

const checks = [];

// Check 1: Verify project structure
console.log('1️⃣ Checking project structure...');
const requiredFiles = [
  'server/package.json',
  'server/server.js', 
  'server/db.js',
  'server/models/User.js',
  'server/models/Resource.js',
  'server/models/Borrow.js',
  'server/routes/userRoutes.js',
  'server/routes/resourceRoutes.js',
  'server/routes/borrowRoutes.js',
  'client/package.json',
  'client/src/App.jsx',
  'client/src/services/api.js',
  'client/src/context/AuthContext.jsx'
];

let structureOk = true;
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`   ✅ ${file}`);
  } else {
    console.log(`   ❌ ${file} - MISSING`);
    structureOk = false;
  }
});

checks.push({ name: 'Project Structure', status: structureOk });

// Check 2: Verify server dependencies
console.log('\n2️⃣ Checking server dependencies...');
try {
  const serverPackage = JSON.parse(fs.readFileSync('server/package.json', 'utf8'));
  const requiredDeps = ['express', 'mongoose', 'cors', 'bcrypt', 'jsonwebtoken'];
  
  let depsOk = true;
  requiredDeps.forEach(dep => {
    if (serverPackage.dependencies[dep]) {
      console.log(`   ✅ ${dep}: ${serverPackage.dependencies[dep]}`);
    } else {
      console.log(`   ❌ ${dep} - MISSING`);
      depsOk = false;
    }
  });
  
  checks.push({ name: 'Server Dependencies', status: depsOk });
} catch (error) {
  console.log('   ❌ Error reading server package.json');
  checks.push({ name: 'Server Dependencies', status: false });
}

// Check 3: Verify client dependencies  
console.log('\n3️⃣ Checking client dependencies...');
try {
  const clientPackage = JSON.parse(fs.readFileSync('client/package.json', 'utf8'));
  const requiredDeps = ['react', 'react-dom', 'react-router-dom', 'axios'];
  
  let depsOk = true;
  requiredDeps.forEach(dep => {
    if (clientPackage.dependencies[dep]) {
      console.log(`   ✅ ${dep}: ${clientPackage.dependencies[dep]}`);
    } else {
      console.log(`   ❌ ${dep} - MISSING`);
      depsOk = false;
    }
  });
  
  checks.push({ name: 'Client Dependencies', status: depsOk });
} catch (error) {
  console.log('   ❌ Error reading client package.json');
  checks.push({ name: 'Client Dependencies', status: false });
}

// Check 4: Verify API configuration alignment
console.log('\n4️⃣ Checking API configuration alignment...');
try {
  const apiFile = fs.readFileSync('client/src/services/api.js', 'utf8');
  const serverFile = fs.readFileSync('server/server.js', 'utf8');
  
  const apiBaseUrl = apiFile.match(/API_BASE_URL = "([^"]+)"/)?.[1];
  const serverPort = serverFile.match(/PORT.*?(\d+)/)?.[1] || '5000';
  
  const expectedUrl = `http://localhost:${serverPort}/api`;
  
  if (apiBaseUrl === expectedUrl) {
    console.log(`   ✅ API Base URL: ${apiBaseUrl}`);
    console.log(`   ✅ Server Port: ${serverPort}`);
    checks.push({ name: 'API Configuration', status: true });
  } else {
    console.log(`   ❌ API Base URL mismatch:`);
    console.log(`      Expected: ${expectedUrl}`);
    console.log(`      Found: ${apiBaseUrl}`);
    checks.push({ name: 'API Configuration', status: false });
  }
} catch (error) {
  console.log('   ❌ Error checking API configuration');
  checks.push({ name: 'API Configuration', status: false });
}

// Check 5: Verify node_modules
console.log('\n5️⃣ Checking installed dependencies...');
const serverNodeModules = fs.existsSync('server/node_modules');
const clientNodeModules = fs.existsSync('client/node_modules');

console.log(`   ${serverNodeModules ? '✅' : '❌'} Server node_modules`);
console.log(`   ${clientNodeModules ? '✅' : '❌'} Client node_modules`);

checks.push({ name: 'Installed Dependencies', status: serverNodeModules && clientNodeModules });

// Summary
console.log('\n📊 VERIFICATION SUMMARY');
console.log('========================');

let allPassed = true;
checks.forEach(check => {
  console.log(`${check.status ? '✅' : '❌'} ${check.name}`);
  if (!check.status) allPassed = false;
});

console.log('\n' + '='.repeat(50));

if (allPassed) {
  console.log('🎉 ALL CHECKS PASSED!');
  console.log('🚀 Your Campus Resource Management System is ready to run!');
  console.log('\n💡 Next steps:');
  console.log('   1. Run: start-dev.bat (automated)');
  console.log('   2. Or manually start server and client');
  console.log('   3. Visit: http://localhost:5173');
} else {
  console.log('⚠️  SOME CHECKS FAILED!');
  console.log('🔧 Please fix the issues above before running the application.');
  console.log('\n💡 Common fixes:');
  console.log('   - Run: npm install (in server and client folders)');
  console.log('   - Check file paths and names');
  console.log('   - Verify configuration settings');
}

console.log('\n📖 For detailed setup instructions, see: SETUP.md');