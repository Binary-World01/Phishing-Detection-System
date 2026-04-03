import requests
import tldextract
import torch
from transformers import DistilBertForSequenceClassification, DistilBertTokenizer
import os

# Offload the 2GB AI model to the cloud - No local install needed!
API_URL = "https://api-inference.huggingface.co/models/r3ddkahili/final-complete-malicious-url-model"

# Load the local Aegis Tone Model
MODEL_PATH = os.path.join(os.path.dirname(__file__), "aegis_tone_model")

class RiskEngine:
    def __init__(self):
        print(f"[RiskEngine] Loading local model from {MODEL_PATH}...")
        try:
            self.tokenizer = DistilBertTokenizer.from_pretrained("distilbert-base-uncased")
            self.model = DistilBertForSequenceClassification.from_pretrained(MODEL_PATH)
            self.model.eval()
            print("[RiskEngine] Local model loaded successfully.")
        except Exception as e:
            print(f"[RiskEngine] Error loading local model: {e}")
            self.model = None

    def analyze_text(self, text: str):
        if not self.model or not text:
            return {"risk_score": 0, "verdict": "UNKNOWN", "confidence": 0}

        # Tokenize and predict
        inputs = self.tokenizer(text, return_tensors="pt", truncation=True, max_length=512, padding=True)
        with torch.no_grad():
            outputs = self.model(**inputs)
            # Apply softmax to get probabilities
            probs = torch.nn.functional.softmax(outputs.logits, dim=-1)
            # Assuming label 1 is malicious and label 0 is benign for DistilBertForSequenceClassification
            # We get the index with highest probability
            top_prob, top_idx = torch.max(probs, dim=1)
            risk_score = probs[0][1].item() * 100 # Assuming 1 is the positive class (phishing/malicious)
            
        verdict = "MALICIOUS" if risk_score > 50 else "SAFE"
        
        return {
            "risk_score": round(risk_score, 2),
            "verdict": verdict,
            "confidence": round(top_prob.item(), 4)
        }

    def analyze_url(self, url: str):
        # 1. AI Check via Cloud API
        try:
            # Note: For hackathon use, this is free.
            response = requests.post(API_URL, json={"inputs": url}, timeout=5)
            data = response.json()
            
            # Extract the highest risk score from the model's labels
            # Model labels: benign, defacement, phishing, malware
            risk_score = 0
            if isinstance(data, list) and len(data) > 0:
                for item in data[0]:
                    if item['label'].lower() in ['phishing', 'malware']:
                        risk_score = max(risk_score, item['score'] * 100)
        except:
            risk_score = 45  # Safety fallback

        # 2. Heuristic Check (Pure Python)
        ext = tldextract.extract(url)
        shady_list = ['top', 'xyz', 'gq', 'tk', 'ml', 'zip', 'date']
        is_shady = ext.suffix in shady_list

        # 3. Final Scoring Logic
        final_score = min(risk_score + (30 if is_shady else 0), 100)

        return {
            "url": url,
            "risk_score": round(final_score, 2),
            "verdict": "MALICIOUS" if final_score > 55 else "SAFE",
            "detection_method": "AegisView Cloud-AI",
            "shady_tld": is_shady
        }

engine = RiskEngine()