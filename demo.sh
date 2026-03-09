#!/bin/bash

# Simple demo script for Tic Tac Toe game
echo "🎮 Tic Tac Toe Game Demo"
echo "========================="
echo ""
echo "Starting local development server..."
echo ""

# Check if Python is available
if command -v python3 &> /dev/null; then
    echo "Using Python 3 to start server on http://localhost:8000"
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "Using Python to start server on http://localhost:8000"
    python -m http.server 8000
elif command -v node &> /dev/null; then
    echo "Python not found. Using Node.js http-server..."
    if command -v npx &> /dev/null; then
        npx http-server -p 8000
    else
        echo "Please install http-server globally: npm install -g http-server"
        exit 1
    fi
else
    echo "Neither Python nor Node.js found."
    echo "Please install Python or Node.js to run the demo server."
    echo "Alternatively, open game.html directly in your browser."
    exit 1
fi