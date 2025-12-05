# Test Data Files

This directory contains various test datasets for the Customer Segmentation project.

## File Descriptions

### CSV Files

1. **test_customers_small.csv**
   - 5 customers
   - Good for quick testing
   - Use for initial API testing

2. **test_customers_medium.csv**
   - 20 customers
   - Balanced dataset with diverse profiles
   - Recommended for most testing scenarios

3. **test_customers_large.csv**
   - 70 customers
   - Large dataset for performance testing
   - Good for demonstrating clustering with many data points

4. **test_premium_customers.csv**
   - 10 premium customers
   - High income (>$90k), high credit (>780)
   - Use to test premium segment identification

5. **test_standard_customers.csv**
   - 10 standard customers
   - Medium income ($50k-$70k), good credit (700-730)
   - Use to test standard segment identification

6. **test_basic_customers.csv**
   - 10 basic customers
   - Lower income ($35k-$45k), fair credit (625-670)
   - Use to test basic segment identification

7. **test_risky_customers.csv**
   - 10 risky customers
   - Lower income, high spending ratio, lower credit (<610)
   - Use to test risky segment identification

### JSON Files

1. **test_customers.json**
   - 10 customers in JSON format
   - Same as medium CSV but in JSON
   - Use for API testing with JSON payloads

2. **test_mixed_segments.json**
   - 8 customers from different segments
   - Includes expected_segment field for validation
   - Use for testing segment classification accuracy

## Usage Examples

### Upload CSV via Web Interface
1. Open http://127.0.0.1:8080
2. Click "Upload CSV/JSON"
3. Select any CSV file from this directory
4. Click "Perform Segmentation"

### Use with API

**Python:**
```python
import requests
import json

# Load CSV data
with open("test_data/test_customers_medium.csv", "r") as f:
    # Parse CSV and convert to JSON format
    # ... (parsing logic)

# Send to API
response = requests.post(
    "http://127.0.0.1:8080/api/segment",
    json={"customers": customers, "method": "kmeans", "n_clusters": 4}
)
```

**cURL:**
```bash
curl -X POST http://127.0.0.1:8080/api/segment \
  -H "Content-Type: application/json" \
  -d @test_data/test_customers.json
```

## Data Format

All CSV files follow this format:
```csv
income,spending,credit_score
50000,30000,720
60000,35000,750
```

All JSON files follow this format:
```json
[
  {
    "income": 50000,
    "spending": 30000,
    "credit_score": 720
  }
]
```

## Testing Scenarios

### Scenario 1: Quick Test
- Use: `test_customers_small.csv`
- Clusters: 2-3
- Purpose: Verify basic functionality

### Scenario 2: Standard Test
- Use: `test_customers_medium.csv`
- Clusters: 4
- Purpose: Normal testing workflow

### Scenario 3: Performance Test
- Use: `test_customers_large.csv`
- Clusters: 5-6
- Purpose: Test with larger dataset

### Scenario 4: Segment Validation
- Use: `test_premium_customers.csv`, `test_standard_customers.csv`, etc.
- Clusters: 4
- Purpose: Verify correct segment identification

### Scenario 5: Mixed Segments
- Use: `test_mixed_segments.json`
- Clusters: 4
- Purpose: Test with diverse customer profiles

## Running Tests

Use the provided `test_api.py` script to automatically test all endpoints:

```bash
python test_api.py
```

This will test:
- Sample data generation
- Segmentation with all three methods (K-Means, Hierarchical, GMM)
- Single customer prediction
- Home page loading

