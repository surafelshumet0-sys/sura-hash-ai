import os
import json
import requests
import firebase_admin

from firebase_admin import credentials, auth
from fastapi import FastAPI, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


app = FastAPI(title="SURA HASH AI")


# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://surafelshumet0-sys.github.io",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# FIREBASE ADMIN
service_account_json = os.getenv("FIREBASE_SERVICE_ACCOUNT_JSON")

if not service_account_json:
    raise RuntimeError("FIREBASE_SERVICE_ACCOUNT_JSON is missing.")

try:
    service_account_info = json.loads(service_account_json)
    credential = credentials.Certificate(service_account_info)

    if not firebase_admin._apps:
        firebase_admin.initialize_app(credential)

    print("Firebase Admin initialized successfully.")

except Exception as error:
    print("Firebase initialization failed:", error)
    raise


# REQUEST MODEL
class ChatRequest(BaseModel):
    message: str


# AUTHENTICATION
def verify_user(authorization: str | None):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=401,
            detail="Please sign in with Google."
        )

    token = authorization.split(" ", 1)[1]

    try:
        return auth.verify_id_token(token)

    except Exception:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired login session."
        )


# HOME
@app.get("/")
def home():
    return {
        "status": "SURA HASH AI is online",
        "message": "Backend is running successfully."
    }


# AI CHAT
@app.post("/chat")
def chat(
    data: ChatRequest,
    authorization: str | None = Header(default=None)
):
    user = verify_user(authorization)

    message = data.message.strip()

    if not message:
        raise HTTPException(status_code=400, detail="Message cannot be empty.")

    if len(message) > 4000:
        raise HTTPException(status_code=400, detail="Message is too long.")

    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="GROQ_API_KEY is missing."
        )

    url = "https://api.groq.com/openai/v1/chat/completions"

    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    }

    payload = {
        "model": "openai/gpt-oss-20b",
        "messages": [
            {
                "role": "system",
                "content": (
                    "You are SURA HASH AI, a helpful, intelligent, "
                    "friendly and professional AI assistant. "
                    "Give clear and useful answers."
                )
            },
            {
                "role": "user",
                "content": message
            }
        ],
        "temperature": 0.7,
        "max_completion_tokens": 1024
    }

    try:
        response = requests.post(
            url,
            headers=headers,
            json=payload,
            timeout=60
        )

        if response.status_code != 200:
            print("Groq error:", response.status_code, response.text)
            raise HTTPException(
                status_code=502,
                detail="The AI service could not process your request."
            )

        result = response.json()
        reply = result["choices"][0]["message"]["content"]

        return {
            "reply": reply,
            "user": user.get("uid")
        }

    except requests.exceptions.Timeout:
        raise HTTPException(
            status_code=504,
            detail="The AI service took too long to respond."
        )

    except requests.exceptions.RequestException as error:
        print("Connection error:", error)
        raise HTTPException(
            status_code=502,
            detail="Could not connect to the AI service."
        )

    except (KeyError, IndexError, ValueError) as error:
        print("Invalid AI response:", error)
        raise HTTPException(
            status_code=502,
            detail="The AI service returned an invalid response."
        )


# HEALTH CHECK
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "SURA HASH AI"
    }