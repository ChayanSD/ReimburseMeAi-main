#!/usr/bin/env node

// Production verification script for ReimburseMe
const https = require('https');

const BASE_URL = process.env.APP_URL || 'https://reimbursemeai.com';

console.log('🔍 ReimburseMe Production Verification');
console.log('=====================================');
console.log(`Testing: ${BASE_URL}`);
console.log('');

// Helper function to make HTTP requests
function makeRequest(url, method = 'GET') {
  return new Promise((resolve, reject) => {
    const options = {
      method,
      headers: {
        'User-Agent': 'ReimburseMe-Production-Verifier/1.0'
      }
    };

    const req = https.request(url, options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: data
        });
      });
    });

    req.on('error', reject);
    req.setTimeout(10000, () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    req.end();
  });
}

// Test functions
async function testHealthCheck() {
  try {
    console.log('🏥 Testing health check...');
    const response = await makeRequest(`${BASE_URL}/api/health`);
    
    if (response.status === 200) {
      const health = JSON.parse(response.body);
      console.log('✅ Health check passed');
      console.log(`   Status: ${health.status}`);
      console.log(`   Database: ${health.services?.database?.status || 'unknown'}`);
      console.log(`   OpenAI: ${health.services?.openai?.status || 'unknown'}`);
      console.log(`   Key Validation: ${health.services?.key_validation?.status || 'unknown'}`);
      return true;
    } else {
      console.log(`❌ Health check failed: ${response.status}`);
      return false;
    }
  } catch (error) {
    console.log(`❌ Health check error: ${error.message}`);
    return false;
  }
}

async function testHomepage() {
  try {
    console.log('🏠 Testing homepage...');
    const response = await makeRequest(BASE_URL);
    
    if (response.status === 200) {
      console.log('✅ Homepage loads successfully');
      return true;
    } else {
      console.log(`❌ Homepage failed: ${response.status}`);
      return false;
    }
  } catch (error) {
    console.log(`❌ Homepage error: ${error.message}`);
    return false;
  }
}

async function testPricingPage() {
  try {
    console.log('💰 Testing pricing page...');
    const response = await makeRequest(`${BASE_URL}/pricing`);
    
    if (response.status === 200) {
      console.log('✅ Pricing page loads successfully');
      return true;
    } else {
      console.log(`❌ Pricing page failed: ${response.status}`);
      return false;
    }
  } catch (error) {
    console.log(`❌ Pricing page error: ${error.message}`);
    return false;
  }
}

async function testSecurityHeaders() {
  try {
    console.log('🔒 Testing security headers...');
    const response = await makeRequest(`${BASE_URL}/api/health`);
    
    const requiredHeaders = {
      'x-content-type-options': 'nosniff',
      'x-frame-options': 'DENY',
      'x-xss-protection': '1; mode=block',
      'referrer-policy': 'strict-origin-when-cross-origin'
    };
    
    let allPresent = true;
    for (const [header, expectedValue] of Object.entries(requiredHeaders)) {
      const actualValue = response.headers[header];
      if (actualValue === expectedValue) {
        console.log(`   ✅ ${header}: ${actualValue}`);
      } else {
        console.log(`   ❌ ${header}: expected "${expectedValue}", got "${actualValue}"`);
        allPresent = false;
      }
    }
    
    if (allPresent) {
      console.log('✅ All security headers present');
      return true;
    } else {
      console.log('❌ Some security headers missing');
      return false;
    }
  } catch (error) {
    console.log(`❌ Security headers test error: ${error.message}`);
    return false;
  }
}

async function testHTTPS() {
  try {
    console.log('🔐 Testing HTTPS...');
    const response = await makeRequest(BASE_URL);
    
    if (response.status === 200) {
      console.log('✅ HTTPS working correctly');
      return true;
    } else {
      console.log(`❌ HTTPS test failed: ${response.status}`);
      return false;
    }
  } catch (error) {
    console.log(`❌ HTTPS test error: ${error.message}`);
    return false;
  }
}

// Main verification function
async function runVerification() {
  console.log('Starting production verification...');
  console.log('');
  
  const tests = [
    { name: 'Health Check', fn: testHealthCheck },
    { name: 'Homepage', fn: testHomepage },
    { name: 'Pricing Page', fn: testPricingPage },
    { name: 'Security Headers', fn: testSecurityHeaders },
    { name: 'HTTPS', fn: testHTTPS }
  ];
  
  const results = [];
  
  for (const test of tests) {
    try {
      const result = await test.fn();
      results.push({ name: test.name, passed: result });
    } catch (error) {
      console.log(`❌ ${test.name} crashed: ${error.message}`);
      results.push({ name: test.name, passed: false });
    }
    console.log('');
  }
  
  // Summary
  console.log('📊 VERIFICATION SUMMARY');
  console.log('======================');
  
  const passed = results.filter(r => r.passed).length;
  const total = results.length;
  
  results.forEach(result => {
    const status = result.passed ? '✅' : '❌';
    console.log(`${status} ${result.name}`);
  });
  
  console.log('');
  console.log(`Overall: ${passed}/${total} tests passed`);
  
  if (passed === total) {
    console.log('🎉 All tests passed! ReimburseMe is production-ready!');
    process.exit(0);
  } else {
    console.log('⚠️  Some tests failed. Check the issues above.');
    process.exit(1);
  }
}

// Run verification
runVerification().catch(error => {
  console.error('💥 Verification script crashed:', error);
  process.exit(1);
});
