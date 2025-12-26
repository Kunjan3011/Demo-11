"""
Quick test to verify backend is running and receiving requests
"""
import requests
import time

print("=" * 60)
print("Testing Backend Connection")
print("=" * 60)

# Test 1: Health endpoint
print("\n1. Testing /health endpoint...")
try:
    response = requests.get("http://127.0.0.1:8000/health", timeout=5)
    print(f"   Status: {response.status_code}")
    print(f"   Response: {response.json()}")
except Exception as e:
    print(f"   ❌ Error: {e}")

# Test 2: API health endpoint
print("\n2. Testing /api/v1/health endpoint...")
try:
    response = requests.get("http://127.0.0.1:8000/api/v1/health", timeout=5)
    print(f"   Status: {response.status_code}")
    print(f"   Response: {response.json()}")
except Exception as e:
    print(f"   ❌ Error: {e}")

# Test 3: Registration endpoint (should fail without data, but should respond)
print("\n3. Testing /api/v1/auth/register endpoint...")
try:
    response = requests.post(
        "http://127.0.0.1:8000/api/v1/auth/register",
        json={"test": "data"},
        timeout=5
    )
    print(f"   Status: {response.status_code}")
    print(f"   Response: {response.text[:200]}")
except Exception as e:
    print(f"   ❌ Error: {e}")

print("\n" + "=" * 60)
print("If you see errors above, the backend might not be running")
print("Start it with: python run_server.py")
print("=" * 60)



