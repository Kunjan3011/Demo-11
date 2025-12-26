# Frontend Debugging Guide

## 🔍 How to Debug API Requests

### 1. Open Browser DevTools
- Press `F12` or `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac)
- Go to the **Console** tab
- Go to the **Network** tab

### 2. Check Console Logs

When you try to register, you should see logs like:

```
📝 Form submitted with data: {email: "...", username: "...", ...}
🚀 Sending registration request...
📤 API Request: {method: "POST", url: "/auth/register", ...}
✅ API Response: {status: 200, data: {...}}
```

### 3. Check Network Tab

1. Open **Network** tab in DevTools
2. Try to register
3. Look for a request to `/api/v1/auth/register`
4. Click on it to see:
   - **Request Headers**
   - **Request Payload**
   - **Response** (if any)
   - **Status Code**

### 4. Test API Connection

On the registration page, there's a "Test Connection" button that will:
- Test if the proxy is working
- Test if the backend is accessible
- Show the result in an alert

### 5. Common Issues

#### No Request in Network Tab
- **Problem:** Request not being sent
- **Check:**
  - Is the form submitting? (Check console for "Form submitted")
  - Are there JavaScript errors in console?
  - Is the button disabled?

#### Request Fails with CORS Error
- **Problem:** Backend CORS not configured
- **Solution:** Check backend CORS settings in `backend/app/main.py`

#### Request Fails with 404
- **Problem:** Route not found
- **Check:**
  - Backend routes are registered
  - URL path is correct (`/api/v1/auth/register`)

#### Request Fails with Connection Error
- **Problem:** Backend not running or proxy not working
- **Check:**
  - Backend is running on port 8000
  - Vite proxy is configured correctly
  - No firewall blocking connection

#### Request Succeeds but No Response Data
- **Problem:** Response format mismatch
- **Check:**
  - Backend returns correct format
  - Frontend expects correct format

## 🛠️ Manual Testing

### Test Backend Directly
```powershell
# Test health endpoint
curl http://127.0.0.1:8000/health

# Test API health
curl http://127.0.0.1:8000/api/v1/health

# Test registration (should fail without data, but should respond)
curl -X POST http://127.0.0.1:8000/api/v1/auth/register -H "Content-Type: application/json" -d "{}"
```

### Test Frontend Proxy
1. Open browser console
2. Run:
```javascript
fetch('/api/v1/health')
  .then(r => r.json())
  .then(console.log)
  .catch(console.error)
```

## 📊 What to Look For

### In Console:
- ✅ Green checkmarks = Success
- ❌ Red X = Error
- 📤 = Outgoing request
- 📥 = Incoming response

### In Network Tab:
- Status 200 = Success
- Status 404 = Not Found
- Status 500 = Server Error
- (failed) = Connection Failed

## 🚨 If Still Not Working

1. **Check Backend Terminal:**
   - Is it running?
   - Are there any error messages?
   - Do you see incoming requests?

2. **Check Frontend Terminal (Vite):**
   - Are there proxy errors?
   - Is the dev server running?

3. **Check Both Ports:**
   ```powershell
   netstat -ano | findstr ":5173 :8000"
   ```

4. **Restart Both Servers:**
   - Stop both frontend and backend
   - Start backend first
   - Then start frontend



