import google.generativeai as genai
import os
import time

genai.configure(api_key='AIzaSyBNCq1WyO_H5ULQtdbN1yscba_XfJX_ZpQ')

def test_models():
    models_to_try = [
        "gemini-1.5-flash",
        "gemini-1.5-flash-latest",
        "gemini-1.5-flash-8b",
        "gemini-2.0-flash-exp",
        "gemini-2.0-flash",
        "gemini-2.0-flash-lite-preview-09-2025",
        "gemini-pro"
    ]
    
    for mName in models_to_try:
        print(f"Testing {mName}...", end=" ", flush=True)
        try:
            model = genai.GenerativeModel(mName)
            response = model.generate_content("Hi", request_options={"timeout": 10})
            print(f"✅ SUCCESS: {response.text[:20]}...")
        except Exception as e:
            msg = str(e)
            if "429" in msg:
                print("❌ 429 Quota Exceeded")
            elif "404" in msg:
                print("❌ 404 Not Found")
            else:
                print(f"❌ ERROR: {msg[:50]}")
        time.sleep(1)

if __name__ == "__main__":
    test_models()
