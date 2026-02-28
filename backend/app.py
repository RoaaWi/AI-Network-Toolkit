from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from ai_model import analyze_network
from scanner import scan_network
import uvicorn

app = FastAPI(title="AI Network Dashboard API")

# CORS للسماح للفرونت بالتواصل
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "AI Network Dashboard API", "status": "running"}

@app.get("/dashboard")
async def get_dashboard():
    """الحصول على بيانات لوحة التحكم"""
    scan_data = scan_network()
    ai_data = analyze_network()
    
    return JSONResponse({
        **ai_data,
        "devices": scan_data["devices"],
        "connections": scan_data["connections"],
        "timestamp": "2024-02-28 01:45:08"
    })

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
