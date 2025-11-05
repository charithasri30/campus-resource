// Full-stack test script
const { spawn } = require('child_process');
const axios = require('axios');

console.log('🧪 Testing Full-Stack Campus Resource System...\n');

async function testServer() {
  console.log('1️⃣ Testing Server...');
  
  try {
    // Test health endpoint
    const response = await axios.get('http://localhost:5000/health', { timeout: 5000 });
    console.log('✅ Server health check passed');
    console.log('📊 Response:', response.data);
    return true;
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.log('❌ Server not running on port 5000');
      console.log('💡 Start server with: cd server && npm start');
    } else {
      console.log('❌ Server test failed:', error.message);
    }
    return false;
  }
}

async function testClient() {
  console.log('\n2️⃣ Testing Client...');
  
  try {
    // Test if client is running
    const response = await axios.get('http://localhost:5173', { timeout: 5000 });
    console.log('✅ Client is running on port 5173');
    return true;
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.log('❌ Client not running on port 5173');
      console.log('💡 Start client with: cd client && npm run dev');
    } else {
      console.log('❌ Client test failed:', error.message);
    }
    return false;
  }
}

async function runTests() {
  const serverOk = await testServer();
  const clientOk = await testClient();
  
  console.log('\n📊 TEST SUMMARY');
  console.log('================');
  console.log(`Server: ${serverOk ? '✅ Running' : '❌ Not Running'}`);
  console.log(`Client: ${clientOk ? '✅ Running' : '❌ Not Running'}`);
  
  if (serverOk && clientOk) {
    console.log('\n🎉 Full-stack system is running!');
    console.log('🌐 Access your app at: http://localhost:5173');
  } else {
    console.log('\n⚠️  Some services are not running');
    console.log('💡 Use the startup script: start-dev.bat');
  }
}

runTests();