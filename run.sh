#!/bin/bash

echo "Starting Customer Segmentation Application..."
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
    echo ""
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies if needed
echo "Checking dependencies..."
pip install -r requirements.txt --quiet

echo ""
echo "Starting server..."
echo "Open http://localhost:8000 in your browser"
echo "Press CTRL+C to stop the server"
echo ""

# Start the server
python -m uvicorn app.main:app --reload

