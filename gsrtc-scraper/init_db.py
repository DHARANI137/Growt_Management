#!/usr/bin/env python3
"""
Database initialization script for GSRTC scraper
"""
import os
import sys
from pathlib import Path

# Add the current directory to Python path
current_dir = Path(__file__).parent
sys.path.insert(0, str(current_dir))

from database.models import init_db

def main():
    """Initialize the database"""
    try:
        print("🗄️  Initializing GSRTC database...")
        init_db()
        print("✅ Database initialized successfully!")
        
        # Check if database file was created
        db_file = current_dir / "gsrtc.db"
        if db_file.exists():
            print(f"📁 Database file created: {db_file}")
        else:
            print("⚠️  Database file not found, using in-memory database")
            
    except Exception as e:
        print(f"❌ Error initializing database: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()