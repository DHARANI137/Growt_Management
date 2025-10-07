#!/bin/bash

# DivineFlow Setup Script
# This script sets up the complete DivineFlow temple management system with AI chatbot

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Print colored output
print_color() {
    printf "${1}${2}${NC}\n"
}

# Print header
print_header() {
    echo ""
    print_color $PURPLE "=================================="
    print_color $PURPLE "    🕉️  DivineFlow Setup 🕉️    "
    print_color $PURPLE "   Temple Management + AI Suite  "
    print_color $PURPLE "=================================="
    echo ""
}

# Check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check prerequisites
check_prerequisites() {
    print_color $BLUE "📋 Checking prerequisites..."
    
    # Check Node.js
    if command_exists node; then
        NODE_VERSION=$(node --version)
        print_color $GREEN "✅ Node.js found: $NODE_VERSION"
        
        # Extract major version number
        NODE_MAJOR=$(echo $NODE_VERSION | sed 's/v\([0-9]*\).*/\1/')
        if [ "$NODE_MAJOR" -lt 18 ]; then
            print_color $RED "❌ Node.js version 18 or higher is required"
            print_color $YELLOW "Please update Node.js: https://nodejs.org/"
            exit 1
        fi
    else
        print_color $RED "❌ Node.js not found"
        print_color $YELLOW "Please install Node.js: https://nodejs.org/"
        exit 1
    fi
    
    # Check npm
    if command_exists npm; then
        NPM_VERSION=$(npm --version)
        print_color $GREEN "✅ npm found: v$NPM_VERSION"
    else
        print_color $RED "❌ npm not found"
        exit 1
    fi
    
    # Check git
    if command_exists git; then
        print_color $GREEN "✅ Git found"
    else
        print_color $YELLOW "⚠️  Git not found (optional for development)"
    fi
}

# Install dependencies
install_dependencies() {
    print_color $BLUE "📦 Installing dependencies..."
    
    if [ -f "package-lock.json" ]; then
        print_color $CYAN "Using npm ci for faster, reliable installation..."
        npm ci
    else
        print_color $CYAN "Installing packages with npm install..."
        npm install
    fi
    
    if [ $? -eq 0 ]; then
        print_color $GREEN "✅ Dependencies installed successfully"
    else
        print_color $RED "❌ Failed to install dependencies"
        exit 1
    fi
}

# Setup environment
setup_environment() {
    print_color $BLUE "🔧 Setting up environment..."
    
    if [ ! -f ".env.local" ]; then
        if [ -f ".env.example" ]; then
            cp .env.example .env.local
            print_color $GREEN "✅ Created .env.local from example"
            print_color $YELLOW "💡 You can edit .env.local to add your API keys (optional for demo)"
        else
            print_color $YELLOW "⚠️  No .env.example found, creating basic .env.local"
            cat > .env.local << EOL
# DivineFlow Environment Configuration
NEXT_PUBLIC_APP_URL=http://localhost:9002
NEXT_PUBLIC_APP_NAME=DivineFlow

# Optional: Add your API keys here for full functionality
# GOOGLE_GENAI_API_KEY=your_key_here
# NEXT_PUBLIC_FIREBASE_API_KEY=your_key_here
EOL
        fi
    else
        print_color $GREEN "✅ .env.local already exists"
    fi
}

# Run build check
build_check() {
    print_color $BLUE "🏗️  Running build check..."
    
    npm run typecheck
    if [ $? -eq 0 ]; then
        print_color $GREEN "✅ TypeScript check passed"
    else
        print_color $RED "❌ TypeScript check failed"
        print_color $YELLOW "💡 This may be due to missing type definitions, but the app should still run"
    fi
}

# Start development server
start_dev_server() {
    print_color $BLUE "🚀 Starting development server..."
    print_color $CYAN "The application will be available at: http://localhost:9002"
    print_color $YELLOW "Press Ctrl+C to stop the server"
    echo ""
    
    # Give user a moment to read
    sleep 2
    
    npm run dev
}

# Show completion message
show_completion() {
    echo ""
    print_color $GREEN "🎉 Setup completed successfully!"
    echo ""
    print_color $CYAN "🔗 Quick Links:"
    print_color $NC "   • Application: http://localhost:9002"
    print_color $NC "   • Documentation: README.md"
    print_color $NC "   • Components: http://localhost:9002 (Authority & Pilgrim tabs)"
    echo ""
    print_color $YELLOW "💡 What's Next:"
    print_color $NC "   1. Explore the Authority Dashboard with live analytics"
    print_color $NC "   2. Try the Pilgrim Services with Divine Assistant"
    print_color $NC "   3. Test the multilingual voice chatbot"
    print_color $NC "   4. Experience the modern spiritual-themed UI"
    print_color $NC "   5. Set up API keys for full AI functionality"
    echo ""
    print_color $PURPLE "🙏 Thank you for using DivineFlow!"
    echo ""
}

# Main execution
main() {
    print_header
    check_prerequisites
    install_dependencies
    setup_environment
    build_check
    show_completion
    
    # Ask if user wants to start dev server
    print_color $BLUE "Would you like to start the development server now? (y/N): "
    read -r response
    case "$response" in
        [yY][eE][sS]|[yY]) 
            start_dev_server
            ;;
        *)
            print_color $CYAN "You can start the development server later with:"
            print_color $NC "   npm run dev"
            echo ""
            ;;
    esac
}

# Handle interrupts gracefully
trap 'print_color $RED "\n❌ Setup interrupted by user"; exit 1' INT

# Run main function
main