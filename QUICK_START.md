# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 2: Run the Application
**Windows:**
```bash
run.bat
```

**Linux/Mac:**
```bash
chmod +x run.sh
./run.sh
```

**Or manually:**
```bash
python -m uvicorn app.main:app --reload
```

### Step 3: Open in Browser
Navigate to: **http://localhost:8000**

## 📋 What You Can Do

### 1. Generate Sample Data
- Click "Generate Sample Data" button
- Creates 50 sample customers automatically

### 2. Upload Your Data
- Click "Upload CSV/JSON"
- Use provided `sample_data.csv` or `sample_data.json`
- Or create your own with columns: `income`, `spending`, `credit_score`

### 3. Perform Segmentation
- Select clustering method (K-Means, Hierarchical, or GMM)
- Set number of clusters (2-10)
- Click "Perform Segmentation"
- View results with visualizations and recommendations

### 4. Predict Single Customer
- Go to "Predict Segment" tab
- Enter customer details
- Get instant segment prediction and product recommendations

## 📊 Sample Data Format

### CSV Format
```csv
income,spending,credit_score
50000,30000,720
60000,35000,750
```

### JSON Format
```json
[
  {"income": 50000, "spending": 30000, "credit_score": 720},
  {"income": 60000, "spending": 35000, "credit_score": 750}
]
```

## 🔍 API Testing

### Using Browser
- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

### Using curl
```bash
# Generate sample data
curl http://localhost:8000/api/generate-sample?n_samples=10

# Perform segmentation
curl -X POST http://localhost:8000/api/segment \
  -H "Content-Type: application/json" \
  -d @sample_data.json
```

## 📚 Documentation Files

- **README.md** - Complete project documentation
- **SETUP.md** - Detailed setup instructions
- **API_DOCUMENTATION.md** - Full API reference
- **PROJECT_OVERVIEW.md** - Architecture and design overview

## ⚡ Troubleshooting

**Port already in use?**
```bash
uvicorn app.main:app --reload --port 8001
```

**Module not found?**
```bash
pip install -r requirements.txt
```

**Static files not loading?**
- Make sure `static/` folder exists with `index.html`, `styles.css`, and `app.js`

## 🎯 Next Steps

1. Explore the web interface
2. Try different clustering methods
3. Upload your own customer data
4. Review the API documentation
5. Customize product recommendations

---

**Happy Segmenting! 🎉**

