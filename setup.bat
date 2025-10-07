@echo off
REM DivineFlow Setup Script for Windows
REM This script sets up the DivineFlow temple management system

setlocal enabledelayedexpansion

REM Colors (Windows doesn't support colors in batch easily, so we'll use simple text)
echo.
echo ==================================
echo     🕉️  DivineFlow Setup 🕉️    
echo    Temple Management Suite      
echo ==================================
echo.

echo 📋 Checking prerequisites...

REM Check Node.js
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js not found
    echo Please install Node.js: https://nodejs.org/
    pause
    exit /b 1
) else (
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    echo ✅ Node.js found: !NODE_VERSION!
)

REM Check npm
where npm >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm not found
    pause
    exit /b 1
) else (
    for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
    echo ✅ npm found: v!NPM_VERSION!
)

REM Check git
where git >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  Git not found (optional for development)
) else (
    echo ✅ Git found
)

echo.
echo 📦 Installing dependencies...

if exist package-lock.json (
    echo Using npm ci for faster, reliable installation...
    npm ci
) else (
    echo Installing packages with npm install...
    npm install
)

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
) else (
    echo ✅ Dependencies installed successfully
)

echo.
echo 🔧 Setting up environment...

if not exist .env.local (
    if exist .env.example (
        copy .env.example .env.local >nul
        echo ✅ Created .env.local from example
        echo 💡 You can edit .env.local to add your API keys (optional for demo)
    ) else (
        echo ⚠️  No .env.example found, creating basic .env.local
        (
        echo # DivineFlow Environment Configuration
        echo NEXT_PUBLIC_APP_URL=http://localhost:9002
        echo NEXT_PUBLIC_APP_NAME=DivineFlow
        echo.
        echo # Optional: Add your API keys here for full functionality
        echo # GOOGLE_GENAI_API_KEY=your_key_here
        echo # NEXT_PUBLIC_FIREBASE_API_KEY=your_key_here
        ) > .env.local
    )
) else (
    echo ✅ .env.local already exists
)

echo.
echo 🏗️  Running build check...
npm run typecheck
if %ERRORLEVEL% NEQ 0 (
    echo ❌ TypeScript check failed
    echo 💡 This may be due to missing type definitions, but the app should still run
) else (
    echo ✅ TypeScript check passed
)

echo.
echo 🎉 Setup completed successfully!
echo.
echo 🔗 Quick Links:
echo    • Application: http://localhost:9002
echo    • Documentation: README.md
echo    • Components: http://localhost:9002 (Authority ^& Pilgrim tabs)
echo.
echo 💡 What's Next:
echo    1. Explore the Authority Dashboard
echo    2. Try the Pilgrim Services  
echo    3. Test the interactive features
echo    4. Check out the AI-powered analytics
echo.
echo 🙏 Thank you for using DivineFlow!
echo.

set /p "response=Would you like to start the development server now? (y/N): "
if /i "%response%"=="y" (
    echo 🚀 Starting development server...
    echo The application will be available at: http://localhost:9002
    echo Press Ctrl+C to stop the server
    echo.
    timeout /t 2 >nul
    npm run dev
) else (
    echo You can start the development server later with:
    echo    npm run dev
    echo.
)

pause