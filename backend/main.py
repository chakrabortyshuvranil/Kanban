import os
from pathlib import Path
from fastapi import FastAPI
from fastapi.responses import HTMLResponse, FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="Project Management API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Verify GOOGLE_API_KEY is set
if not os.getenv("GOOGLE_API_KEY"):
    print("WARNING: GOOGLE_API_KEY not found in environment variables")

# Get the path to static files
static_dir = Path(__file__).parent / "static"


@app.get("/api/health")
def health_check():
    """Health check endpoint"""
    return {
        "status": "ok",
        "service": "Project Management API",
        "api_key_configured": bool(os.getenv("GOOGLE_API_KEY"))
    }


# Serve frontend static files
if static_dir.exists():
    app.mount("", StaticFiles(directory=static_dir, html=True), name="static")


@app.get("/", response_class=HTMLResponse)
def read_root():
    """Serve index.html from static files if it exists, otherwise hello world"""
    index_path = static_dir / "index.html"
    if index_path.exists():
        with open(index_path, "r") as f:
            return f.read()
    
    return """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Hello World</title>
        <style>
            body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                margin: 0;
                background: linear-gradient(135deg, #209dd7 0%, #753991 100%);
            }
            .container {
                text-align: center;
                background: white;
                padding: 40px;
                border-radius: 16px;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            }
            h1 {
                color: #032147;
                margin: 0 0 20px 0;
                font-size: 48px;
            }
            p {
                color: #888888;
                margin: 10px 0;
            }
            .status {
                color: #209dd7;
                font-weight: 600;
                margin-top: 20px;
                padding: 10px 15px;
                background: #f0f8ff;
                border-radius: 8px;
                display: inline-block;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Hello World 🚀</h1>
            <p>Project Management MVP Backend</p>
            <div class="status">✓ Server is running</div>
            <p style="margin-top: 30px; font-size: 14px;">
                Check API health: <a href="/api/health" style="color: #209dd7; text-decoration: none;">/api/health</a>
            </p>
        </div>
    </body>
    </html>
    """


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
