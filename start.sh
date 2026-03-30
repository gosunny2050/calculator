#!/bin/bash

echo "📱 Starting Calculator App..."
echo ""

# Start backend in background
python app.py &
BACKEND_PID=$!
echo "🔧 Backend server started (PID: $BACKEND_PID)"
echo "🌐 Backend API: http://localhost:5000"
echo ""

# Wait a moment for backend to start
sleep 2

# Start frontend
npm run dev

# Cleanup on exit
trap "kill $BACKEND_PID" EXIT