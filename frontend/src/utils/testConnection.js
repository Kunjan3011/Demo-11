/**
 * Test connection to backend
 */
export const testBackendConnection = async () => {
  try {
    console.log('🔍 Testing backend connection...');
    
    // Test 1: Through proxy (this is how the app actually connects)
    try {
      const proxyResponse = await fetch('/api/v1/health');
      if (proxyResponse.ok) {
        const proxyData = await proxyResponse.json();
        console.log('✅ Proxy connection successful:', proxyData);
        return { success: true, proxy: proxyData };
      } else {
        console.error('❌ Proxy connection failed:', proxyResponse.status, proxyResponse.statusText);
        return { success: false, error: `HTTP ${proxyResponse.status}` };
      }
    } catch (proxyError) {
      console.error('❌ Proxy connection error:', proxyError);
      
      // Test 2: Direct fetch to backend (for debugging)
      try {
        const directResponse = await fetch('http://127.0.0.1:8000/health');
        const directData = await directResponse.json();
        console.log('✅ Direct backend connection works:', directData);
        console.warn('⚠️ Proxy is not working, but direct connection works. Check Vite proxy configuration.');
        return { success: false, direct: directData, error: 'Proxy not working' };
      } catch (directError) {
        console.error('❌ Direct backend connection also failed:', directError);
        console.error('⚠️ Backend might not be running on port 8000');
        return { success: false, error: 'Backend not accessible' };
      }
    }
  } catch (error) {
    console.error('❌ Connection test failed:', error);
    return { success: false, error: error.message };
  }
};

