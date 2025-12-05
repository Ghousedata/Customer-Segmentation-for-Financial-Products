# API Documentation

## Base URL
```
http://localhost:8000
```

## Endpoints

### 1. Get Home Page
**GET** `/`

Returns the main web interface HTML page.

**Response:** HTML content

---

### 2. Generate Sample Data
**GET** `/api/generate-sample`

Generates synthetic customer data for testing purposes.

**Query Parameters:**
- `n_samples` (integer, optional): Number of customers to generate. Default: 50

**Example Request:**
```http
GET /api/generate-sample?n_samples=50
```

**Response:**
```json
{
  "customers": [
    {
      "income": 52341.23,
      "spending": 31245.67,
      "credit_score": 720.5
    },
    ...
  ]
}
```

---

### 3. Perform Customer Segmentation
**POST** `/api/segment`

Performs customer segmentation using the specified clustering algorithm.

**Request Body:**
```json
{
  "customers": [
    {
      "income": 50000,
      "spending": 30000,
      "credit_score": 720
    },
    {
      "income": 60000,
      "spending": 35000,
      "credit_score": 750
    }
  ],
  "method": "kmeans",
  "n_clusters": 4
}
```

**Parameters:**
- `customers` (array, required): Array of customer objects
  - `income` (float, required): Annual income
  - `spending` (float, required): Annual spending
  - `credit_score` (float, required): Credit score (typically 300-850)
- `method` (string, required): Clustering method
  - `"kmeans"`: K-Means clustering
  - `"hierarchical"`: Hierarchical clustering
  - `"gmm"`: Gaussian Mixture Model
- `n_clusters` (integer, optional): Number of clusters. If not provided, automatically determined.

**Example Request:**
```bash
curl -X POST http://localhost:8000/api/segment \
  -H "Content-Type: application/json" \
  -d '{
    "customers": [
      {"income": 50000, "spending": 30000, "credit_score": 720},
      {"income": 60000, "spending": 35000, "credit_score": 750}
    ],
    "method": "kmeans",
    "n_clusters": 4
  }'
```

**Response:**
```json
{
  "clusters": 4,
  "silhouette_score": 0.6543,
  "centroids": [
    [52341.23, 31245.67, 720.5],
    [61234.56, 35678.90, 745.2],
    [42345.67, 25678.90, 680.3],
    [45678.90, 34567.89, 695.4]
  ],
  "customers": [
    {
      "income": 50000,
      "spending": 30000,
      "credit_score": 720,
      "cluster": 0
    },
    {
      "income": 60000,
      "spending": 35000,
      "credit_score": 750,
      "cluster": 1
    }
  ],
  "cluster_recommendations": {
    "0": [
      {
        "name": "Standard Credit Card",
        "description": "Rewards credit card with good benefits",
        "features": ["2% cashback", "Fraud protection", "Mobile app"],
        "eligibility": "Credit Score > 650",
        "match_score": 85,
        "segment": "standard"
      }
    ],
    "1": [
      {
        "name": "Premium Credit Card",
        "description": "High credit limit with exclusive rewards",
        "features": ["5% cashback", "Travel insurance", "Airport lounge access"],
        "eligibility": "Income > $80k, Credit Score > 750",
        "match_score": 90,
        "segment": "premium"
      }
    ]
  },
  "method": "kmeans"
}
```

**Error Responses:**
- `400 Bad Request`: Invalid method or insufficient data
- `500 Internal Server Error`: Server error during segmentation

---

### 4. Predict Customer Segment
**POST** `/api/predict`

Predicts which segment a single customer belongs to.

**Request Body:**
```json
{
  "income": 50000,
  "spending": 30000,
  "credit_score": 720,
  "method": "kmeans"
}
```

**Parameters:**
- `income` (float, required): Annual income
- `spending` (float, required): Annual spending
- `credit_score` (float, required): Credit score
- `method` (string, optional): Clustering method. Default: "kmeans"

**Example Request:**
```bash
curl -X POST http://localhost:8000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "income": 50000,
    "spending": 30000,
    "credit_score": 720,
    "method": "kmeans"
  }'
```

**Response:**
```json
{
  "cluster": 2,
  "recommendations": [
    {
      "name": "Standard Credit Card",
      "description": "Rewards credit card with good benefits",
      "features": ["2% cashback", "Fraud protection", "Mobile app"],
      "eligibility": "Credit Score > 650",
      "match_score": 85,
      "segment": "standard"
    },
    {
      "name": "Personal Loan",
      "description": "Competitive rates for personal expenses",
      "features": ["Fixed rates", "Flexible terms", "Quick approval"],
      "eligibility": "Credit Score > 680",
      "match_score": 80,
      "segment": "standard"
    }
  ]
}
```

**Error Responses:**
- `400 Bad Request`: Invalid method
- `500 Internal Server Error`: Server error during prediction

---

## Data Formats

### Customer Object
```json
{
  "income": 50000.0,
  "spending": 30000.0,
  "credit_score": 720.0
}
```

### Product Recommendation
```json
{
  "name": "Product Name",
  "description": "Product description",
  "features": ["Feature 1", "Feature 2"],
  "eligibility": "Eligibility criteria",
  "match_score": 85,
  "segment": "standard"
}
```

---

## Clustering Methods

### K-Means Clustering
- **Method value:** `"kmeans"`
- **Description:** Partitions customers into k clusters by minimizing within-cluster variance
- **Best for:** Well-separated, spherical clusters
- **Parameters:** `n_clusters` (number of clusters)

### Hierarchical Clustering
- **Method value:** `"hierarchical"`
- **Description:** Builds a tree of clusters using linkage criteria
- **Best for:** Understanding cluster relationships
- **Parameters:** `n_clusters` (number of clusters)

### Gaussian Mixture Model (GMM)
- **Method value:** `"gmm"`
- **Description:** Uses probabilistic models to identify customer segments
- **Best for:** Overlapping clusters, probabilistic assignments
- **Parameters:** `n_clusters` (number of components)

---

## Response Codes

- `200 OK`: Request successful
- `400 Bad Request`: Invalid request parameters
- `500 Internal Server Error`: Server error

---

## Rate Limiting

Currently, there is no rate limiting implemented. For production use, consider implementing rate limiting to prevent abuse.

---

## Interactive API Documentation

FastAPI provides automatic interactive API documentation:

- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

These interfaces allow you to test the API directly from your browser.

