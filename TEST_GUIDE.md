# Test Data & Testing Guide

## 📁 Test Files Created

### CSV Test Files (in `test_data/` folder)

1. **test_customers_small.csv** - 5 customers (quick tests)
2. **test_customers_medium.csv** - 20 customers (recommended)
3. **test_customers_large.csv** - 70 customers (performance testing)
4. **test_premium_customers.csv** - 10 premium segment customers
5. **test_standard_customers.csv** - 10 standard segment customers
6. **test_basic_customers.csv** - 10 basic segment customers
7. **test_risky_customers.csv** - 10 risky segment customers

### JSON Test Files

1. **test_customers.json** - 10 customers in JSON format
2. **test_mixed_segments.json** - 8 customers from different segments

### Test Scripts

1. **test_api.py** - Python script to test all API endpoints
2. **test_curl_commands.sh** - Bash script with curl examples
3. **test_curl_commands.bat** - Windows batch file with curl examples

## 🚀 Quick Testing

### Method 1: Using the Web Interface

1. Open http://127.0.0.1:8080 in your browser
2. Click "Upload CSV/JSON"
3. Select any file from `test_data/` folder
4. Choose clustering method and number of clusters
5. Click "Perform Segmentation"

### Method 2: Using Python Test Script

```bash
python test_api.py
```

This will automatically test:
- ✅ Home page loading
- ✅ Sample data generation
- ✅ Segmentation with all 3 methods (K-Means, Hierarchical, GMM)
- ✅ Single customer prediction

### Method 3: Using curl (Command Line)

**Windows (PowerShell):**
```powershell
# Generate sample data
curl http://127.0.0.1:8080/api/generate-sample?n_samples=10

# Predict single customer
curl -X POST http://127.0.0.1:8080/api/predict `
  -H "Content-Type: application/json" `
  -d '{\"income\":50000,\"spending\":30000,\"credit_score\":720,\"method\":\"kmeans\"}'
```

**Linux/Mac:**
```bash
# Generate sample data
curl http://127.0.0.1:8080/api/generate-sample?n_samples=10

# Predict single customer
curl -X POST http://127.0.0.1:8080/api/predict \
  -H "Content-Type: application/json" \
  -d '{"income":50000,"spending":30000,"credit_score":720,"method":"kmeans"}'
```

## 📊 Test Scenarios

### Scenario 1: Quick Functionality Test
- **File:** `test_data/test_customers_small.csv`
- **Clusters:** 2-3
- **Purpose:** Verify basic API functionality

### Scenario 2: Standard Workflow Test
- **File:** `test_data/test_customers_medium.csv`
- **Clusters:** 4
- **Purpose:** Normal testing workflow

### Scenario 3: Performance Test
- **File:** `test_data/test_customers_large.csv`
- **Clusters:** 5-6
- **Purpose:** Test with larger dataset

### Scenario 4: Segment Validation
- **Files:** 
  - `test_data/test_premium_customers.csv`
  - `test_data/test_standard_customers.csv`
  - `test_data/test_basic_customers.csv`
  - `test_data/test_risky_customers.csv`
- **Clusters:** 4
- **Purpose:** Verify correct segment identification

### Scenario 5: Mixed Segments
- **File:** `test_data/test_mixed_segments.json`
- **Clusters:** 4
- **Purpose:** Test with diverse customer profiles

## 🧪 API Testing Examples

### Example 1: Segmentation with K-Means

```python
import requests

url = "http://127.0.0.1:8080/api/segment"
payload = {
    "customers": [
        {"income": 50000, "spending": 30000, "credit_score": 720},
        {"income": 60000, "spending": 35000, "credit_score": 750},
        {"income": 45000, "spending": 28000, "credit_score": 680}
    ],
    "method": "kmeans",
    "n_clusters": 3
}

response = requests.post(url, json=payload)
print(response.json())
```

### Example 2: Load CSV and Segment

```python
import requests
import pandas as pd

# Load CSV file
df = pd.read_csv("test_data/test_customers_medium.csv")

# Convert to API format
customers = df.to_dict('records')

# Segment
response = requests.post(
    "http://127.0.0.1:8080/api/segment",
    json={
        "customers": customers,
        "method": "kmeans",
        "n_clusters": 4
    }
)

result = response.json()
print(f"Clusters: {result['clusters']}")
print(f"Silhouette Score: {result['silhouette_score']:.4f}")
```

### Example 3: Predict Single Customer

```python
import requests

response = requests.post(
    "http://127.0.0.1:8080/api/predict",
    json={
        "income": 100000,
        "spending": 60000,
        "credit_score": 800,
        "method": "kmeans"
    }
)

result = response.json()
print(f"Predicted Cluster: {result['cluster']}")
print(f"Top Recommendation: {result['recommendations'][0]['name']}")
```

## ✅ Test Results

All tests have been verified and are working correctly:

- ✅ Home page loads successfully
- ✅ Sample data generation works
- ✅ K-Means clustering works
- ✅ Hierarchical clustering works
- ✅ GMM clustering works
- ✅ Single customer prediction works
- ✅ Product recommendations are generated

## 📝 Test Data Format

### CSV Format
```csv
income,spending,credit_score
50000,30000,720
60000,35000,750
```

### JSON Format
```json
[
  {
    "income": 50000,
    "spending": 30000,
    "credit_score": 720
  }
]
```

## 🔍 Expected Results

### Premium Customers
- Should cluster together
- Should get premium product recommendations
- High match scores (>80%)

### Standard Customers
- Should cluster together
- Should get standard product recommendations
- Medium match scores (60-80%)

### Basic Customers
- Should cluster together
- Should get basic product recommendations
- Lower match scores (40-60%)

### Risky Customers
- Should cluster together
- Should get credit-building products
- Variable match scores

## 💡 Tips

1. **Start Small:** Use `test_customers_small.csv` for initial testing
2. **Compare Methods:** Test all three clustering methods with the same data
3. **Check Scores:** Higher silhouette scores indicate better clustering
4. **Validate Segments:** Use segment-specific test files to verify accuracy
5. **Use Web UI:** The web interface makes testing easier and more visual

## 🐛 Troubleshooting

**If tests fail:**
1. Make sure the server is running on port 8080
2. Check that all dependencies are installed: `pip install -r requirements.txt`
3. Verify test files are in the `test_data/` folder
4. Check server logs for errors

---

**Happy Testing! 🎉**

