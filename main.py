from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import requests

app = FastAPI(title="SURA HASH AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://surafelshumet0-sys.github.io",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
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
        raise HTTPException(
            status_code=503,
            detail="AI service is not configured yet."
        )

    message = data.message.strip()

    if not message:
        raise HTTPException(
            status_code=400,
            detail="Please enter a message."
        )

    if len(message) > 10000:
        raise HTTPException(
            status_code=400,
            detail="Message is too long."
        )

    try:
        response = requests.post(
            "https://api.groq.com/openai/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
            },
            json={
                "model": "openai/gpt-oss-20b",
                "messages": [
                    {
                        "role": "system",
                        "content": (
                            "You are SURA HASH AI, a helpful, intelligent, "
                            "friendly assistant. Be clear, accurate, and "
                            "respectful. Explain difficult topics simply."
                        )
                    },
                    {
                        "role": "user",
                        "content": message
                    }
                ],
                "max_completion_tokens": 1024,
            },
            timeout=60,
        )

        response.raise_for_status()
        result = response.json()

        reply = result["choices"][0]["message"]["content"]

        return {"reply": reply}

    except requests.exceptions.Timeout:
        raise HTTPException(
            status_code=504,
            detail="HASH AI took too long to respond. Please try again."
        )

    except requests.exceptions.RequestException:
        raise HTTPException(
            status_code=502,
            detail="HASH AI could not connect to its AI provider."
        )

    except (KeyError, IndexError, TypeError):
        raise HTTPException(
            status_code=502,
            detail="HASH AI received an unexpected response."
        )
