#!/bin/bash
# Check if python3 is available
if command -v python3 &> /dev/null; then
    echo "Starting Ad_Renamer on http://localhost:8000..."
    python3 -m http.server 8000
else
    echo "Python 3 is not installed. Please install Python 3 to run this app."
    exit 1
fi
