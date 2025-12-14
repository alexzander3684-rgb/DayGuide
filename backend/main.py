from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pathlib import Path
import os

app = FastAPI()

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND = BASE_DIR / "frontend"

app.mount("/static", StaticFiles(directory=FRONTEND), name="static")

@app.get("/", response_class=HTMLResponse)
def home():
    return (FRONTEND / "index.html").read_text()

# --- MONETIZATION STUBS (READY FOR STRIPE) ---

@app.post("/api/subscribe")
async def subscribe(data: dict):
    tier = data.get("tier")
    # Hook Stripe here later
    return {"status": "ok", "tier": tier}

@app.post("/api/cancel")
async def cancel():
    return {"status": "cancelled"}
