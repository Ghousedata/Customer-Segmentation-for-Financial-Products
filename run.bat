@echo off
echo Starting Customer Segmentation Application...
echo.

REM Check if virtual environment exists
if not exist "venv\Scripts\activate.bat" (
    echo Creating virtual environment...
    python -m venv venv
    echo.
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install dependencies if needed
echo Checking dependencies...
pip install -r requirements.txt --quiet

echo.
echo Starting server...
echo Open http://localhost:8000 in your browser
echo Press CTRL+C to stop the server
echo.

REM Start the server
python -m uvicorn app.main:app --reload

pause

