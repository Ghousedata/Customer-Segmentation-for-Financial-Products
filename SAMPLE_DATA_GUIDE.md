# Sample Data Guide

This guide explains all available sample data files for the Customer Segmentation project.

## 📁 Available Sample Data Files

### Root Directory Sample Files

#### 1. `sample_data.csv` (20 customers)
- **Size:** Small-medium dataset
- **Purpose:** General testing
- **Segments:** Mixed (Premium, Standard, Basic, Risky)
- **Best for:** Quick testing and demonstrations

#### 2. `sample_data.json` (20 customers)
- **Format:** JSON
- **Purpose:** API testing
- **Same data as:** `sample_data.csv`
- **Best for:** API integration and JSON-based workflows

#### 3. `sample_data_comprehensive.csv` (50 customers)
- **Size:** Large dataset
- **Purpose:** Comprehensive testing
- **Segments:** All four segments represented
- **Best for:** Full feature testing, performance testing

#### 4. `sample_data_comprehensive.json` (50 customers)
- **Format:** JSON
- **Purpose:** Comprehensive API testing
- **Same data as:** `sample_data_comprehensive.csv`
- **Best for:** Large-scale API testing

### Test Data Directory (`test_data/`)

#### Small Datasets

1. **`test_customers_small.csv`** (5 customers)
   - Quick functionality tests
   - Minimal data for fast execution
   - Use for: Initial testing, debugging

#### Medium Datasets

2. **`test_customers_medium.csv`** (20 customers)
   - Balanced dataset
   - Recommended for most scenarios
   - Use for: Standard testing, demonstrations

3. **`test_customers.json`** (10 customers)
   - JSON format
   - Use for: API testing

#### Large Datasets

4. **`test_customers_large.csv`** (70 customers)
   - Large dataset
   - Use for: Performance testing, realistic scenarios

#### Segment-Specific Datasets

5. **`test_premium_customers.csv`** (10 customers)
   - High income (>$90k)
   - High credit score (>780)
   - Use for: Testing premium segment identification

6. **`test_standard_customers.csv`** (10 customers)
   - Medium income ($50k-$70k)
   - Good credit (700-730)
   - Use for: Testing standard segment identification

7. **`test_basic_customers.csv`** (10 customers)
   - Lower income ($35k-$45k)
   - Fair credit (625-670)
   - Use for: Testing basic segment identification

8. **`test_risky_customers.csv`** (10 customers)
   - Lower income
   - High spending ratio
   - Lower credit (<610)
   - Use for: Testing risky segment identification

#### Mixed Segment Dataset

9. **`test_mixed_segments.json`** (8 customers)
   - Includes expected segment labels
   - Use for: Validation testing

## 📊 Data Format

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

## 🎯 Which File to Use?

### For Quick Testing
- `test_customers_small.csv` (5 customers)
- `sample_data.csv` (20 customers)

### For Standard Use
- `sample_data.csv` or `sample_data.json` (20 customers)
- `test_customers_medium.csv` (20 customers)

### For Comprehensive Testing
- `sample_data_comprehensive.csv` (50 customers)
- `test_customers_large.csv` (70 customers)

### For Segment Validation
- `test_premium_customers.csv`
- `test_standard_customers.csv`
- `test_basic_customers.csv`
- `test_risky_customers.csv`

### For API Testing
- `sample_data.json`
- `sample_data_comprehensive.json`
- `test_customers.json`

## 📈 Data Statistics

### Sample Data Overview

**sample_data.csv / sample_data.json:**
- Total customers: 20
- Income range: $30,000 - $90,000
- Spending range: $22,000 - $55,000
- Credit score range: 600 - 800

**sample_data_comprehensive.csv:**
- Total customers: 50
- Income range: $25,000 - $112,000
- Spending range: $22,000 - $66,000
- Credit score range: 520 - 815
- Includes all four segments

## 🚀 How to Use Sample Data

### Method 1: Web Interface

1. Open http://127.0.0.1:8080
2. Click "Upload CSV/JSON"
3. Select any sample data file
4. Click "Perform Segmentation"

### Method 2: API

**Using curl:**
```bash
# CSV file
curl -X POST http://127.0.0.1:8080/api/segment \
  -H "Content-Type: application/json" \
  -d @sample_data.json

# Or load CSV and convert
```

**Using Python:**
```python
import requests
import pandas as pd

# Load CSV
df = pd.read_csv("sample_data.csv")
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
```

### Method 3: Generate Sample Data

The API can also generate sample data:

```bash
curl http://127.0.0.1:8080/api/generate-sample?n_samples=50
```

## 📝 Sample Data Examples

### Example 1: Premium Customer
```json
{
  "income": 100000,
  "spending": 60000,
  "credit_score": 800
}
```

### Example 2: Standard Customer
```json
{
  "income": 60000,
  "spending": 35000,
  "credit_score": 720
}
```

### Example 3: Basic Customer
```json
{
  "income": 40000,
  "spending": 25000,
  "credit_score": 650
}
```

### Example 4: Risky Customer
```json
{
  "income": 30000,
  "spending": 25000,
  "credit_score": 580
}
```

## 🔍 Expected Results

### With 4 Clusters

**Premium Segment:**
- Average income: >$90,000
- Average credit: >780
- Products: Premium Credit Card, Wealth Management

**Standard Segment:**
- Average income: $50,000-$80,000
- Average credit: 700-750
- Products: Standard Credit Card, Personal Loan

**Basic Segment:**
- Average income: $35,000-$50,000
- Average credit: 625-680
- Products: Basic Credit Card, Secured Card

**Risky Segment:**
- Average income: <$40,000
- Average credit: <610
- Products: Credit Builder Loan, Financial Education

## 💡 Tips

1. **Start Small:** Use `test_customers_small.csv` for initial testing
2. **Validate Segments:** Use segment-specific files to verify clustering accuracy
3. **Test Different Methods:** Try all three clustering methods with the same data
4. **Check Scores:** Higher silhouette scores indicate better clustering
5. **Compare Results:** Use the same data with different methods to compare

## 📚 Related Documentation

- **TEST_GUIDE.md** - Complete testing guide
- **test_data/README.md** - Detailed test data documentation
- **API_DOCUMENTATION.md** - API usage examples

---

**All sample data files are ready to use!** Choose the one that best fits your testing needs.

