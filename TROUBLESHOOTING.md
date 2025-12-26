# Troubleshooting Registration Issues

## Step-by-Step Debugging Guide

### 1. Check Backend is Running
```powershell
# Check if backend is listening on port 8000
netstat -ano | findstr :8000
```

### 2. Check Frontend is Running
```powershell
# Check if frontend is listening on port 5173
netstat -ano | findstr :5173
```

### 3. Test Backend Directly

Open a new terminal and run:
```powershell
cd backend
python test_register.py
```

This will test the registration endpoint directly and show you the exact error.

### 4. Check Browser Console

1. Open browser DevTools (F12)
2. Go to **Console** tab
3. Try to register
4. Look for:
   - `📝 Form submitted with data:`
   - `🚀 Sending registration request...`
   - `📤 API Request:`
   - `✅ API Response:` or `❌ API Error:`

### 5. Check Network Tab

1. Open browser DevTools (F12)
2. Go to **Network** tab
3. Try to register
4. Find the request to `/api/v1/auth/register`
5. Click on it and check:
   - **Status Code** (should be 200 for success)
   - **Request Payload** (the data being sent)
   - **Response** (the data received)

### 6. Check Backend Terminal

When you try to register, the backend terminal should show:
```
============================================================
📝 REGISTRATION REQUEST RECEIVED
   Email: user@example.com
   Username: username
   User Type: client
============================================================
🔐 Hashing password...
👤 Creating user in database...
✅ User saved to database with ID: 1
🎫 Generating access token...
✅ Token generated
🔄 Converting user to response format...
✅ User created successfully!
   User ID: 1
   Username: username
✅ Token generated and user logged in
============================================================
```

If you see an error instead, it will show:
```
============================================================
❌ ERROR IN REGISTRATION: ErrorType
   Message: Error message
   Full error: Complete traceback
============================================================
```

## Common Issues and Solutions

### Issue: "Request failed with status code 500"
**Solution:** Check the backend terminal for the exact error message. Common causes:
- Database not initialized → Run `python init_db.py`
- Missing dependencies → Run `pip install -r requirements.txt`
- Enum serialization error → Already fixed in latest code

### Issue: "Request failed with status code 400"
**Solution:** Check the error message:
- "Email already registered" → Use a different email
- "Username already taken" → Use a different username
- "Invalid user_type" → Should be 'client' or 'freelancer'

### Issue: "Network Error" or "Connection Failed"
**Solution:**
- Backend not running → Start backend server
- Proxy not working → Restart frontend dev server
- Port conflict → Check if ports 8000 and 5173 are available

### Issue: No Request in Network Tab
**Solution:**
- Form not submitting → Check browser console for JavaScript errors
- Button disabled → Check if `isLoading` is stuck
- JavaScript error → Check console for red errors

### Issue: Request Succeeds but User Not Logged In
**Solution:**
- Check if `response.data.user` exists
- Check if `response.data.access_token` exists
- Check browser console for login errors
- Check localStorage for stored token

## Quick Test Commands

### Test Backend Health
```powershell
# In browser or PowerShell
curl http://127.0.0.1:8000/health
```

### Test API Health
```powershell
curl http://127.0.0.1:8000/api/v1/health
```

### Test Registration Endpoint
```powershell
cd backend
python test_register.py
```

## What to Share for Help

If registration still doesn't work, please share:

1. **Backend Terminal Output:**
   - Copy the full error message from backend terminal

2. **Browser Console Output:**
   - Copy all console logs (especially errors)

3. **Network Tab Details:**
   - Status code
   - Request payload
   - Response body

4. **Error Message:**
   - The exact error message shown on the page



