/**
 * Test API connection and registration
 */
export const testApiConnection = async () => {
  console.log('🧪 Testing API Connection...')
  
  // Test 1: Health endpoint
  try {
    console.log('1. Testing /api/v1/health...')
    const healthResponse = await fetch('/api/v1/health')
    const healthData = await healthResponse.json()
    console.log('✅ Health check:', healthData)
  } catch (err) {
    console.error('❌ Health check failed:', err)
    return { success: false, error: 'Health check failed' }
  }
  
  // Test 2: Direct registration test
  try {
    console.log('2. Testing registration endpoint...')
    const testData = {
      email: `test${Date.now()}@example.com`,
      username: `testuser${Date.now()}`,
      password: 'testpass123',
      full_name: 'Test User',
      user_type: 'client'
    }
    
    console.log('   Sending data:', testData)
    
    const response = await fetch('/api/v1/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    })
    
    const responseData = await response.json()
    console.log('   Status:', response.status)
    console.log('   Response:', responseData)
    
    if (response.ok) {
      console.log('✅ Registration test successful!')
      return { success: true, data: responseData }
    } else {
      console.error('❌ Registration test failed:', responseData)
      return { success: false, error: responseData }
    }
  } catch (err) {
    console.error('❌ Registration test error:', err)
    return { success: false, error: err.message }
  }
}

// Make it available globally for testing in browser console
if (typeof window !== 'undefined') {
  window.testApiConnection = testApiConnection
}



