import requests
import json

# Test the Gemini API directly
GEMINI_API_KEY = 'AIzaSyBJOQYWLOozDVAnJnDgM2XUx-Zt7zJ4yxQ'
GEMINI_API_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}'

# Test data
prompt = "Hello, world!"

request_body = {
    'contents': [{
        'parts': [{
            'text': prompt
        }]
    }]
}

print("Making request to Gemini API...")
print(f"URL: {GEMINI_API_URL}")

try:
    response = requests.post(
        GEMINI_API_URL,
        headers={'Content-Type': 'application/json'},
        json=request_body,
        timeout=30
    )
    
    print(f"Response status: {response.status_code}")
    print(f"Response text: {response.text}")
    
    if response.status_code == 200:
        gemini_response = response.json()
        print("Success!")
        print(json.dumps(gemini_response, indent=2))
    else:
        print("Error!")
except Exception as e:
    print(f"Exception: {str(e)}")