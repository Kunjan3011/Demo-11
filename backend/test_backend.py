"""
Quick test script to verify backend is working
"""
import requests
import json

try:
    # Test root endpoint
    print("Testing root endpoint...")
    response = requests.get("http://127.0.0.1:8000/")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
    print()
    
    # Test health endpoint
    print("Testing health endpoint...")
    response = requests.get("http://127.0.0.1:8000/health")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
    print()
    
    # Test API docs
    print("Testing API docs endpoint...")
    response = requests.get("http://127.0.0.1:8000/docs")
    print(f"Status: {response.status_code}")
    print("API docs available at: http://127.0.0.1:8000/docs")
    print()
    
    # Test registration endpoint (should fail without data, but should respond)
    print("Testing registration endpoint...")
    response = requests.post("http://127.0.0.1:8000/api/v1/auth/register", json={})
    print(f"Status: {response.status_code}")
    print(f"Response: {response.text}")
    
except requests.exceptions.ConnectionError:
    print("ERROR: Cannot connect to backend. Is it running on port 8000?")
except Exception as e:
    print(f"ERROR: {e}")



