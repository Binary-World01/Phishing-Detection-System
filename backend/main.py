import http.server
import json
import requests
import tldextract
from engine import engine

API_URL = "https://api-inference.huggingface.co/models/r3ddkahili/final-complete-malicious-url-model"

class AegisHandler(http.server.BaseHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/scan':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            data = json.loads(post_data)
            url = data.get('url', '')

            # 1. Cloud AI Scan
            try:
                response = requests.post(API_URL, json={"inputs": url}, timeout=5)
                ai_data = response.json()
                risk_score = 0
                if isinstance(ai_data, list) and len(ai_data) > 0:
                    for item in ai_data[0]:
                        if item['label'].lower() in ['phishing', 'malware']:
                            risk_score = max(risk_score, item['score'] * 100)
            except:
                risk_score = 45.0

            # 2. Basic Forensic Check
            ext = tldextract.extract(url)
            is_shady = ext.suffix in ['tk', 'ml', 'ga', 'top', 'xyz']
            verdict = "MALICIOUS" if (risk_score > 60 or is_shady) else "SAFE"

            # 3. Send Response
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*') # For Frontend
            self.end_headers()
            
            output = {
                "url": url,
                "verdict": verdict,
                "risk_score": round(risk_score, 2),
                "shady_tld": is_shady
            }
            self.wfile.write(json.dumps(output).encode())

        elif self.path == '/analyze':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            data = json.loads(post_data)
            text = data.get('text', '')

            # Call the local model
            analysis = engine.analyze_text(text)

            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            self.wfile.write(json.dumps(analysis).encode())

    def do_OPTIONS(self): # Fix for Frontend CORS
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

if __name__ == "__main__":
    server = http.server.HTTPServer(('0.0.0.0', 8000), AegisHandler)
    print("--- AegisView Built-in Server Running on Port 8000 ---")
    server.serve_forever()