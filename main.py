from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import requests

app = FastAPI(title="SURA HASH AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

@app.get("/")
def home():
    return {"status": "SURA HASH AI is online"}

@app.post("/chat")
def chat(data: ChatRequest):
    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        return {"reply": "AI service is not configured yet."}

    try:
        response = requests.post(
            "https://api.groq.com/openai/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
            },
            json={
                "model": "llama-3.3-70b-versatile",
                "messages": [
                    {"role": "system", "content": "You are SURA HASH AI, a helpful, intelligent, friendly assistant."},
                    {"role": "user", "content": data.message}
                ]
            },
            timeout=60,
        )
        response.raise_for_status()
        result = response.json()
        return {"reply": result["choices"][0]["message"]["content"]}

    except Exception:
        return {"reply": "Sorry, HASH AI could not connect right now."}