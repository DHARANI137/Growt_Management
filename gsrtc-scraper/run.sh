#!/bin/bash
# GSRTC Scraper - Quick Start Script

echo "🚌 Starting GSRTC Bus Schedule Scraper"
echo "======================================"

# Check if Python 3.11+ is available
python_version=$(python3 --version 2>/dev/null | cut -d' ' -f2)
if [[ -z "$python_version" ]]; then
    echo "❌ Python 3.11+ is required but not found"
    exit 1
fi

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies
echo "📚 Installing dependencies..."
pip install -r requirements.txt

# Create logs directory
mkdir -p logs

# Copy environment file if it doesn't exist
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "⚙️  Created .env file - please configure your settings"
fi

# Initialize database (SQLite for development)
echo "🗄️  Initializing database..."
python -c "
from database.models import init_db
init_db()
print('✅ Database initialized')
"

# Start the API server
echo "🚀 Starting API server on http://localhost:8000"
uvicorn api.main:app --host 0.0.0.0 --port 8000 --reload