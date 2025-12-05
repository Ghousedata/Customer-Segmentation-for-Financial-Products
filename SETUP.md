# Quick Setup Guide

## Windows Setup

### 1. Open PowerShell or Command Prompt

Navigate to the project directory:
```powershell
cd "C:\Users\Ghouse\OneDrive\Documents\Customer Segmentation for Financial Products  - Capstone Project"
```

### 2. Create Virtual Environment
```powershell
python -m venv venv
```

### 3. Activate Virtual Environment
```powershell
venv\Scripts\activate
```

### 4. Install Dependencies
```powershell
pip install -r requirements.txt
```

### 5. Run the Application
```powershell
python -m uvicorn app.main:app --reload
```

### 6. Open Browser
Navigate to: http://localhost:8000

## Linux/Mac Setup

### 1. Open Terminal

Navigate to the project directory:
```bash
cd "/path/to/Customer Segmentation for Financial Products  - Capstone Project"
```

### 2. Create Virtual Environment
```bash
python3 -m venv venv
```

### 3. Activate Virtual Environment
```bash
source venv/bin/activate
```

### 4. Install Dependencies
```bash
pip install -r requirements.txt
```

### 5. Run the Application
```bash
python -m uvicorn app.main:app --reload
```

### 6. Open Browser
Navigate to: http://localhost:8000

## Troubleshooting

### Issue: "python: command not found"
**Solution**: Use `python3` instead of `python`

### Issue: "ModuleNotFoundError"
**Solution**: 
1. Make sure virtual environment is activated
2. Reinstall dependencies: `pip install -r requirements.txt`

### Issue: "Port 8000 already in use"
**Solution**: Use a different port:
```bash
uvicorn app.main:app --reload --port 8001
```

### Issue: Static files not loading
**Solution**: Make sure the `static` folder exists with `index.html`, `styles.css`, and `app.js`

## Verification

After starting the server, you should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

Then open http://localhost:8000 in your browser to see the application!

