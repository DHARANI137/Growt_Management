@echo off
REM GSRTC Scraper - Windows Quick Start Script

echo 🚌 Starting GSRTC Bus Schedule Scraper
echo ======================================

REM Check if Python is available
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python 3.11+ is required but not found
    exit /b 1
)

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo 📦 Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate

REM Install dependencies
echo 📚 Installing dependencies...
pip install -r requirements.txt

REM Create logs directory
if not exist "logs" mkdir logs

REM Copy environment file if it doesn't exist
if not exist ".env" (
    copy .env.example .env
    echo ⚙️  Created .env file - please configure your settings
)

REM Initialize database (SQLite for development)
echo 🗄️  Initializing database...
python -c "from database.models import init_db; init_db(); print('✅ Database initialized')"

REM Start the API server
echo 🚀 Starting API server on http://localhost:8000
uvicorn api.main:app --host 0.0.0.0 --port 8000 --reload