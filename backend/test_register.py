"""
Test registration endpoint directly
"""
import requests
import json

# Test data
test_user = {
    "email": "test@example.com",
    "username": "testuser",
    "password": "testpass123",
    "full_name": "Test User",
    "user_type": "client"
}

print("=" * 60)
print("Testing Registration Endpoint")
print("=" * 60)
print(f"URL: http://127.0.0.1:8000/api/v1/auth/register")
print(f"Data: {json.dumps(test_user, indent=2)}")
print("=" * 60)

try:
    response = requests.post(
        "http://127.0.0.1:8000/api/v1/auth/register",
        json=test_user,
        headers={"Content-Type": "application/json"}
    )
    
    print(f"\nStatus Code: {response.status_code}")
    print(f"Response Headers: {dict(response.headers)}")
    
    try:
        print(f"Response Body: {json.dumps(response.json(), indent=2)}")
    except:
        print(f"Response Text: {response.text}")
    
    if response.status_code == 200:
        print("\n✅ Registration successful!")
    else:
        print(f"\n❌ Registration failed with status {response.status_code}")
        
except requests.exceptions.ConnectionError:
    print("\n❌ ERROR: Cannot connect to backend. Is it running on port 8000?")
except Exception as e:
    print(f"\n❌ ERROR: {type(e).__name__}: {e}")



