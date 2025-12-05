# Technical Documentation: Customer Segmentation for Financial Products

## Table of Contents

1. [Project Architecture](#project-architecture)
2. [System Overview](#system-overview)
3. [Backend Architecture](#backend-architecture)
4. [Frontend Architecture](#frontend-architecture)
5. [Clustering Algorithms](#clustering-algorithms)
6. [Product Recommendation System](#product-recommendation-system)
7. [Data Flow](#data-flow)
8. [API Endpoints Deep Dive](#api-endpoints-deep-dive)
9. [Code Structure](#code-structure)
10. [Algorithm Implementation Details](#algorithm-implementation-details)
11. [Visualization System](#visualization-system)
12. [Error Handling](#error-handling)
13. [Performance Considerations](#performance-considerations)

---

## Project Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Client Browser                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Frontend (HTML/CSS/JavaScript)                      │   │
│  │  - User Interface                                     │   │
│  │  - Data Visualization (Chart.js)                      │   │
│  │  - API Communication                                  │   │
│  └──────────────────────────────────────────────────────┘   │
└───────────────────────┬─────────────────────────────────────┘
                        │ HTTP Requests
                        │ (REST API)
┌───────────────────────▼─────────────────────────────────────┐
│              FastAPI Backend Server                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  API Layer (app/main.py)                              │   │
│  │  - Request Validation                                 │   │
│  │  - Route Handling                                     │   │
│  │  - Response Formatting                                │   │
│  └───────────────┬──────────────────────────────────────┘   │
│                  │                                           │
│  ┌───────────────▼──────────────────────────────────────┐   │
│  │  Business Logic Layer                                │   │
│  │  ┌──────────────────┐  ┌──────────────────────────┐ │   │
│  │  │ Segmentation     │  │ Recommendations         │ │   │
│  │  │ Models           │  │ Engine                  │ │   │
│  │  └──────────────────┘  └──────────────────────────┘ │   │
│  └───────────────┬──────────────────────────────────────┘   │
│                  │                                           │
│  ┌───────────────▼──────────────────────────────────────┐   │
│  │  ML Libraries (scikit-learn)                         │   │
│  │  - KMeans, AgglomerativeClustering, GaussianMixture │   │
│  │  - StandardScaler, silhouette_score                  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## System Overview

### Technology Stack

**Backend:**
- **FastAPI**: Modern Python web framework for building APIs
- **scikit-learn**: Machine learning library for clustering
- **pandas**: Data manipulation and analysis
- **numpy**: Numerical computing
- **scipy**: Scientific computing (used by scikit-learn)

**Frontend:**
- **HTML5**: Structure and markup
- **CSS3**: Styling and responsive design
- **JavaScript (ES6+)**: Client-side logic
- **Chart.js**: Data visualization library

**Server:**
- **Uvicorn**: ASGI server for running FastAPI

### Key Components

1. **API Server** (`app/main.py`): Handles HTTP requests and responses
2. **Segmentation Engine** (`app/models/segmentation.py`): Implements clustering algorithms
3. **Recommendation Engine** (`app/models/recommendations.py`): Generates product recommendations
4. **Web Interface** (`static/`): User-facing frontend application

---

## Backend Architecture

### FastAPI Application Structure

```python
app/main.py
├── FastAPI App Initialization
├── CORS Middleware Configuration
├── Static Files Mounting
├── Model Initialization
│   ├── CustomerSegmentation
│   └── ProductRecommender
└── API Endpoints
    ├── GET / (Home Page)
    ├── POST /api/segment (Segmentation)
    ├── POST /api/predict (Single Prediction)
    └── GET /api/generate-sample (Sample Data)
```

### Request-Response Flow

```
1. Client sends HTTP request
   ↓
2. FastAPI receives request
   ↓
3. Pydantic validates request body
   ↓
4. Business logic processes data
   ↓
5. ML algorithms execute
   ↓
6. Results formatted as JSON
   ↓
7. Response sent to client
```

### Data Models

**CustomerData (Pydantic Model):**
```python
class CustomerData(BaseModel):
    income: float          # Annual income
    spending: float        # Annual spending
    credit_score: float   # Credit score (300-850)
```

**SegmentationRequest:**
```python
class SegmentationRequest(BaseModel):
    customers: List[CustomerData]  # List of customers
    method: str                    # "kmeans", "hierarchical", "gmm"
    n_clusters: Optional[int]      # Number of clusters
```

---

## Frontend Architecture

### Component Structure

```
static/
├── index.html          # Main HTML structure
├── styles.css          # Styling and layout
└── app.js              # Application logic
    ├── Data Management
    ├── API Communication
    ├── Visualization
    └── UI Interactions
```

### Frontend Data Flow

```
User Action
    ↓
Event Handler (app.js)
    ↓
API Request (fetch)
    ↓
Display Loading State
    ↓
Receive Response
    ↓
Process Data
    ↓
Update UI
    ↓
Render Visualizations
```

### Key Frontend Functions

1. **Data Management:**
   - `generateSampleData()`: Fetches sample data from API
   - `handleFileUpload()`: Processes uploaded CSV/JSON files
   - `clearData()`: Resets application state

2. **Segmentation:**
   - `performSegmentation()`: Sends segmentation request
   - `displayResults()`: Renders segmentation results
   - `displayClusterChart()`: Creates visualization

3. **Prediction:**
   - `predictSegment()`: Predicts single customer segment
   - `displayPredictionResult()`: Shows prediction results

---

## Clustering Algorithms

### 1. K-Means Clustering

#### How It Works

K-Means is a centroid-based clustering algorithm that partitions data into k clusters.

**Algorithm Steps:**

1. **Initialization:**
   - Randomly select k initial centroids
   - Or use k-means++ initialization (default in scikit-learn)

2. **Assignment:**
   - Assign each data point to the nearest centroid
   - Distance calculated using Euclidean distance

3. **Update:**
   - Recalculate centroids as the mean of all points in each cluster

4. **Iteration:**
   - Repeat steps 2-3 until convergence
   - Convergence: centroids no longer change significantly

**Mathematical Formula:**

For cluster assignment:
```
argmin_c ||x_i - μ_c||²
```

For centroid update:
```
μ_c = (1/|C_c|) Σ x_i  for all x_i in cluster c
```

**Implementation in Code:**

```python
def kmeans_segment(self, data: pd.DataFrame, n_clusters: int = 4):
    # Scale features
    X_scaled = self.scaler.fit_transform(data[['income', 'spending', 'credit_score']])
    
    # Initialize and fit K-Means
    kmeans = KMeans(n_clusters=n_clusters, random_state=42, n_init=10)
    labels = kmeans.fit_predict(X_scaled)
    
    # Get centroids in original scale
    centroids = self.scaler.inverse_transform(kmeans.cluster_centers_)
    
    # Calculate quality metric
    score = silhouette_score(X_scaled, labels)
    
    return labels, centroids, score
```

**Advantages:**
- Fast and efficient
- Works well with spherical clusters
- Simple to understand and implement

**Disadvantages:**
- Requires specifying k (number of clusters)
- Sensitive to initial centroid placement
- Assumes clusters are spherical

### 2. Hierarchical Clustering

#### How It Works

Hierarchical clustering builds a tree of clusters using linkage criteria.

**Algorithm Types:**

1. **Agglomerative (Bottom-Up):**
   - Start with each point as its own cluster
   - Merge closest clusters iteratively
   - Continue until desired number of clusters

2. **Divisive (Top-Down):**
   - Start with all points in one cluster
   - Split clusters recursively
   - Continue until desired number of clusters

**Linkage Criteria:**

1. **Ward Linkage (Default):**
   - Minimizes within-cluster variance
   - Formula: Minimize increase in total within-cluster variance

2. **Complete Linkage:**
   - Maximum distance between clusters
   - Formula: max(d(x_i, y_j)) for all points in clusters

3. **Average Linkage:**
   - Average distance between clusters
   - Formula: (1/|C1||C2|) Σ d(x_i, y_j)

**Implementation in Code:**

```python
def hierarchical_segment(self, data: pd.DataFrame, n_clusters: int = 4, linkage: str = 'ward'):
    # Scale features
    X_scaled = self.scaler.fit_transform(data[['income', 'spending', 'credit_score']])
    
    # Initialize and fit hierarchical clustering
    hierarchical = AgglomerativeClustering(
        n_clusters=n_clusters,
        linkage=linkage
    )
    labels = hierarchical.fit_predict(X_scaled)
    
    # Calculate centroids (mean of each cluster)
    centroids = []
    for i in range(n_clusters):
        cluster_data = data[labels == i]
        centroid = cluster_data[['income', 'spending', 'credit_score']].mean().values
        centroids.append(centroid)
    
    # Calculate quality metric
    score = silhouette_score(X_scaled, labels)
    
    return labels, centroids, score
```

**Advantages:**
- No need to specify k beforehand
- Produces dendrogram showing cluster hierarchy
- Can handle non-spherical clusters

**Disadvantages:**
- Computationally expensive O(n³)
- Sensitive to noise and outliers
- Difficult to handle large datasets

### 3. Gaussian Mixture Model (GMM)

#### How It Works

GMM assumes data points are generated from a mixture of Gaussian distributions.

**Mathematical Model:**

The probability density function:
```
p(x) = Σ(k=1 to K) π_k * N(x | μ_k, Σ_k)
```

Where:
- π_k: Mixing coefficient (weight of component k)
- μ_k: Mean of component k
- Σ_k: Covariance matrix of component k
- N: Gaussian distribution

**Expectation-Maximization (EM) Algorithm:**

1. **E-Step (Expectation):**
   - Calculate responsibility (probability) of each point belonging to each component
   ```
   γ(z_nk) = π_k * N(x_n | μ_k, Σ_k) / Σ(j=1 to K) π_j * N(x_n | μ_j, Σ_j)
   ```

2. **M-Step (Maximization):**
   - Update parameters to maximize likelihood
   ```
   μ_k = (1/N_k) Σ(n=1 to N) γ(z_nk) * x_n
   Σ_k = (1/N_k) Σ(n=1 to N) γ(z_nk) * (x_n - μ_k)(x_n - μ_k)^T
   π_k = N_k / N
   ```

**Implementation in Code:**

```python
def gmm_segment(self, data: pd.DataFrame, n_clusters: int = 4):
    # Scale features
    X_scaled = self.scaler.fit_transform(data[['income', 'spending', 'credit_score']])
    
    # Initialize and fit GMM
    gmm = GaussianMixture(n_components=n_clusters, random_state=42)
    labels = gmm.fit_predict(X_scaled)
    
    # Get centroids (means) in original scale
    centroids = self.scaler.inverse_transform(gmm.means_)
    
    # Calculate quality metric
    score = silhouette_score(X_scaled, labels)
    
    return labels, centroids, score
```

**Advantages:**
- Soft clustering (probabilistic assignments)
- Handles overlapping clusters well
- More flexible cluster shapes

**Disadvantages:**
- More complex than K-Means
- Requires more computational resources
- Can converge to local optima

### Evaluation Metric: Silhouette Score

**Formula:**
```
s(i) = (b(i) - a(i)) / max(a(i), b(i))
```

Where:
- a(i): Average distance from point i to other points in same cluster
- b(i): Average distance from point i to points in nearest other cluster

**Interpretation:**
- Range: -1 to 1
- +1: Point is well-clustered
- 0: Point is on cluster boundary
- -1: Point is in wrong cluster

**Usage:**
```python
score = silhouette_score(X_scaled, labels)
```

---

## Product Recommendation System

### Classification Logic

The system classifies customers into four segments:

1. **Premium Segment:**
   - Income > $80,000
   - Credit Score > 750
   - Spending < 70% of income

2. **Standard Segment:**
   - Income > $50,000
   - Credit Score > 650

3. **Basic Segment:**
   - Income < $50,000 OR
   - Credit Score < 650

4. **Risky Segment:**
   - Income < $40,000 OR
   - Credit Score < 600

### Recommendation Algorithm

```python
def recommend(self, income: float, spending: float, credit_score: float, cluster_id: int):
    # 1. Classify segment
    segment = self._classify_segment(income, spending, credit_score, cluster_id)
    
    # 2. Get base recommendations for segment
    recommendations = self.products[segment].copy()
    
    # 3. Calculate match score for each product
    for product in recommendations:
        score = 0
        
        # Score based on income eligibility
        if income > 100000:
            score += 30
        elif income > 80000:
            score += 20
        elif income > 50000:
            score += 10
        
        # Score based on credit score eligibility
        if credit_score > 750:
            score += 30
        elif credit_score > 700:
            score += 20
        elif credit_score > 650:
            score += 10
        
        # Score based on spending patterns
        spending_ratio = spending / income if income > 0 else 1
        if spending_ratio < 0.5:
            score += 20  # Low spending ratio is good
        elif spending_ratio < 0.7:
            score += 10
        
        product["match_score"] = min(100, score)
    
    # 4. Sort by match score
    recommendations.sort(key=lambda x: x.get("match_score", 0), reverse=True)
    
    return recommendations
```

### Product Database Structure

```python
products = {
    "premium": [
        {
            "name": "Premium Credit Card",
            "description": "...",
            "features": [...],
            "eligibility": "..."
        },
        ...
    ],
    "standard": [...],
    "basic": [...],
    "risky": [...]
}
```

---

## Data Flow

### Complete Segmentation Flow

```
1. User Input
   ├── Upload CSV/JSON file
   ├── Generate sample data
   └── Enter single customer data
        ↓
2. Data Validation
   ├── Check required fields
   ├── Validate data types
   └── Check value ranges
        ↓
3. Data Preprocessing
   ├── Convert to DataFrame
   ├── Extract features (income, spending, credit_score)
   └── Standardize features (StandardScaler)
        ↓
4. Clustering Algorithm
   ├── K-Means: Initialize centroids → Assign → Update → Iterate
   ├── Hierarchical: Build dendrogram → Cut at k clusters
   └── GMM: Initialize → E-Step → M-Step → Iterate
        ↓
5. Post-Processing
   ├── Get cluster labels
   ├── Calculate centroids
   ├── Compute silhouette score
   └── Map labels to customers
        ↓
6. Recommendation Generation
   ├── Calculate cluster averages
   ├── Classify segment for each cluster
   ├── Get products for segment
   ├── Calculate match scores
   └── Sort by relevance
        ↓
7. Response Formatting
   ├── Structure JSON response
   ├── Include cluster data
   ├── Include recommendations
   └── Include metrics
        ↓
8. Frontend Display
   ├── Render cluster visualization
   ├── Show cluster statistics
   ├── Display recommendations
   └── Update UI
```

### Data Transformation Pipeline

```
Raw Customer Data
    ↓
[income, spending, credit_score]
    ↓
StandardScaler.fit_transform()
    ↓
Normalized Features (mean=0, std=1)
    ↓
Clustering Algorithm
    ↓
Cluster Labels (0, 1, 2, 3, ...)
    ↓
Inverse Transform Centroids
    ↓
Original Scale Centroids
```

---

## API Endpoints Deep Dive

### 1. GET / (Home Page)

**Purpose:** Serve the main web interface

**Implementation:**
```python
@app.get("/", response_class=HTMLResponse)
async def read_root():
    html_path = BASE_DIR / "static" / "index.html"
    with open(html_path, "r", encoding="utf-8") as f:
        return HTMLResponse(content=f.read())
```

**Flow:**
1. Read HTML file from static directory
2. Return as HTML response
3. Browser loads HTML, CSS, and JavaScript

### 2. POST /api/segment

**Purpose:** Perform customer segmentation

**Request Processing:**
```python
1. Receive JSON request
2. Validate with Pydantic
3. Convert to DataFrame
4. Determine n_clusters if not provided
5. Call appropriate clustering method
6. Generate recommendations for each cluster
7. Format and return response
```

**Response Structure:**
```json
{
    "clusters": 4,
    "silhouette_score": 0.6543,
    "centroids": [[...], [...]],
    "customers": [
        {
            "income": 50000,
            "spending": 30000,
            "credit_score": 720,
            "cluster": 0
        },
        ...
    ],
    "cluster_recommendations": {
        "0": [...],
        "1": [...],
        ...
    },
    "method": "kmeans"
}
```

### 3. POST /api/predict

**Purpose:** Predict segment for a single customer

**Special Handling:**
- Creates synthetic dataset for training
- Adds new customer to dataset
- Performs segmentation
- Returns cluster assignment for new customer

**Why Synthetic Data?**
- Clustering requires multiple data points
- In production, this would use historical data
- For demo, generates representative dataset

### 4. GET /api/generate-sample

**Purpose:** Generate synthetic customer data

**Generation Strategy:**
- Creates 4 distinct customer segments
- Uses normal distributions for each segment
- Ensures realistic data ranges
- Shuffles to mix segments

---

## Code Structure

### File Organization

```
app/
├── __init__.py              # Package initialization
├── main.py                  # FastAPI application
└── models/
    ├── __init__.py          # Models package
    ├── segmentation.py      # Clustering algorithms
    └── recommendations.py   # Product recommendations

static/
├── index.html               # Main HTML
├── styles.css               # Styling
└── app.js                   # Frontend logic
```

### Key Classes and Functions

**CustomerSegmentation Class:**
- `_prepare_data()`: Data preprocessing
- `kmeans_segment()`: K-Means implementation
- `hierarchical_segment()`: Hierarchical clustering
- `gmm_segment()`: GMM clustering

**ProductRecommender Class:**
- `_classify_segment()`: Segment classification
- `recommend()`: Generate recommendations

**Frontend Functions:**
- `generateSampleData()`: Fetch sample data
- `performSegmentation()`: Execute segmentation
- `displayClusterChart()`: Create visualization
- `predictSegment()`: Single customer prediction

---

## Algorithm Implementation Details

### Feature Scaling

**Why Scale?**
- Income: ~$30,000 - $100,000
- Spending: ~$20,000 - $60,000
- Credit Score: 300 - 850

Different scales can bias clustering toward features with larger values.

**StandardScaler:**
```python
X_scaled = (X - mean) / std
```

Result: Mean = 0, Standard Deviation = 1

**Inverse Transform:**
```python
centroids_original = scaler.inverse_transform(centroids_scaled)
```

Converts centroids back to original scale for interpretation.

### Cluster Centroid Calculation

**K-Means:**
- Centroids are directly available from `cluster_centers_`
- Already in scaled space, need inverse transform

**Hierarchical:**
- No direct centroids
- Calculate as mean of points in each cluster

**GMM:**
- Centroids are the means (`gmm.means_`)
- In scaled space, need inverse transform

---

## Visualization System

### Chart.js Integration

**Chart Type:** Scatter Plot

**Data Preparation:**
```javascript
// Group customers by cluster
const clusters = {};
result.customers.forEach(customer => {
    const cluster = customer.cluster;
    if (!clusters[cluster]) {
        clusters[cluster] = {
            label: `Cluster ${cluster}`,
            data: [],
            backgroundColor: getClusterColor(cluster)
        };
    }
    clusters[cluster].data.push({
        x: customer.income,
        y: customer.spending
    });
});
```

**Chart Configuration:**
- X-axis: Annual Income
- Y-axis: Annual Spending
- Color: Different color per cluster
- Tooltip: Shows income, spending, credit score

### Color Scheme

```javascript
const colors = [
    'rgba(37, 99, 235, 0.6)',   // Blue
    'rgba(16, 185, 129, 0.6)',  // Green
    'rgba(245, 158, 11, 0.6)',  // Yellow
    'rgba(239, 68, 68, 0.6)',   // Red
    ...
];
```

---

## Error Handling

### Backend Error Handling

**Validation Errors:**
```python
try:
    # Process request
except ValueError as e:
    raise HTTPException(status_code=400, detail=str(e))
```

**Processing Errors:**
```python
try:
    # ML processing
except Exception as e:
    raise HTTPException(status_code=500, detail=str(e))
```

### Frontend Error Handling

**API Errors:**
```javascript
try {
    const response = await fetch('/api/segment', {...});
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Request failed');
    }
} catch (error) {
    showError(error.message);
}
```

**User Feedback:**
- Success messages (green)
- Error messages (red)
- Loading indicators

---

## Performance Considerations

### Optimization Strategies

1. **Data Scaling:**
   - Pre-compute scaler on training data
   - Reuse for new predictions

2. **Clustering:**
   - K-Means: Fast, O(n*k*i) where i = iterations
   - Hierarchical: Slower, O(n³)
   - GMM: Moderate, depends on EM iterations

3. **Frontend:**
   - Lazy loading of visualizations
   - Debounce API calls
   - Cache sample data

### Scalability

**Current Limitations:**
- In-memory processing
- No database persistence
- Single-threaded (can be improved with async)

**Production Improvements:**
- Database for customer data
- Caching for frequent queries
- Background job processing
- Load balancing for multiple instances

---

## Security Considerations

### Current Implementation

1. **Input Validation:**
   - Pydantic models validate all inputs
   - Type checking and range validation

2. **CORS:**
   - Currently allows all origins (development)
   - Should restrict in production

### Production Recommendations

1. **Authentication:**
   - JWT tokens
   - API key authentication

2. **Rate Limiting:**
   - Prevent abuse
   - Limit requests per IP

3. **Data Sanitization:**
   - Validate file uploads
   - Prevent injection attacks

4. **HTTPS:**
   - Encrypt data in transit
   - Use SSL/TLS certificates

---

## Testing Strategy

### Unit Tests

Test individual components:
- Segmentation algorithms
- Recommendation logic
- Data preprocessing

### Integration Tests

Test API endpoints:
- Request/response format
- Error handling
- Data flow

### End-to-End Tests

Test complete workflows:
- Upload data → Segment → View results
- Generate sample → Segment → Recommendations

---

## Deployment

### Development

```bash
uvicorn app.main:app --reload
```

### Production

```bash
# Using Gunicorn with Uvicorn workers
gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker
```

### Docker (Recommended)

```dockerfile
FROM python:3.10
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## Conclusion

This documentation provides a comprehensive overview of how the Customer Segmentation project works. The system combines modern web technologies with machine learning algorithms to provide an end-to-end solution for customer segmentation and product recommendations in the financial services industry.

For specific implementation details, refer to the source code and inline comments.

---

**Last Updated:** 2024
**Version:** 1.0.0

