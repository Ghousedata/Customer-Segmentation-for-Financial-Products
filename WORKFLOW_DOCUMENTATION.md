# Workflow Documentation: How the System Works

## Visual Workflow Diagrams

### 1. Complete User Journey

```
┌─────────────────────────────────────────────────────────────────┐
│                    USER STARTS APPLICATION                      │
│                    Opens http://127.0.0.1:8080                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    WEB INTERFACE LOADS                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ Segmentation │  │   Predict    │  │    About     │          │
│  │     Tab      │  │     Tab      │  │     Tab      │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└────────────────────────────┬────────────────────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│ Generate     │   │ Upload       │   │ Enter Single │
│ Sample Data  │   │ CSV/JSON     │   │ Customer     │
└──────┬───────┘   └──────┬───────┘   └──────┬───────┘
       │                  │                   │
       └──────────────────┼───────────────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │  CUSTOMER DATA READY  │
              └───────────┬───────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │  SELECT CLUSTERING     │
              │  METHOD & CLUSTERS    │
              └───────────┬───────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │  CLICK "PERFORM        │
              │  SEGMENTATION"         │
              └───────────┬───────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │  API REQUEST SENT      │
              │  POST /api/segment     │
              └───────────┬───────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │  BACKEND PROCESSING   │
              │  - Validate Data      │
              │  - Preprocess         │
              │  - Run Clustering     │
              │  - Generate Recs      │
              └───────────┬───────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │  RESULTS RETURNED      │
              │  - Cluster Labels     │
              │  - Visualizations     │
              │  - Recommendations    │
              └───────────┬───────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │  DISPLAY RESULTS      │
              │  - Cluster Chart       │
              │  - Statistics         │
              │  - Product Recs       │
              └───────────────────────┘
```

### 2. Data Processing Pipeline

```
INPUT DATA
    │
    ├─ CSV File
    ├─ JSON File
    └─ Generated Sample
         │
         ▼
┌────────────────────┐
│  DATA VALIDATION   │
│  - Check format    │
│  - Validate types │
│  - Check ranges    │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│  DATA CONVERSION  │
│  CSV/JSON →       │
│  DataFrame        │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│  FEATURE EXTRACTION│
│  - income          │
│  - spending        │
│  - credit_score   │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│  FEATURE SCALING   │
│  StandardScaler    │
│  (Normalization)   │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│  CLUSTERING        │
│  Algorithm         │
│  (K-Means/Hier/GMM)│
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│  POST-PROCESSING   │
│  - Get labels      │
│  - Calc centroids  │
│  - Compute score   │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│  RECOMMENDATIONS   │
│  - Classify segs   │
│  - Get products    │
│  - Score matches   │
└─────────┬──────────┘
          │
          ▼
    OUTPUT DATA
```

### 3. Clustering Algorithm Flow

#### K-Means Flow

```
START
  │
  ▼
Initialize k centroids randomly
  │
  ▼
┌─────────────────┐
│  ASSIGNMENT     │
│  For each point:│
│  Find nearest   │
│  centroid       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  UPDATE         │
│  Recalculate    │
│  centroids as   │
│  mean of points │
└────────┬────────┘
         │
         ▼
    Converged?
         │
    ┌────┴────┐
    │         │
   NO        YES
    │         │
    └────┬────┘
         │
         ▼
    RETURN
    Labels & Centroids
```

#### Hierarchical Clustering Flow

```
START
  │
  ▼
Each point is its own cluster
  │
  ▼
┌─────────────────┐
│  ITERATION      │
│  Find two       │
│  closest        │
│  clusters       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  MERGE          │
│  Combine two    │
│  closest        │
│  clusters       │
└────────┬────────┘
         │
         ▼
    k clusters?
         │
    ┌────┴────┐
    │         │
   NO        YES
    │         │
    └────┬────┘
         │
         ▼
    RETURN
    Labels & Centroids
```

#### GMM Flow

```
START
  │
  ▼
Initialize parameters
(means, covariances, weights)
  │
  ▼
┌─────────────────┐
│  E-STEP         │
│  Calculate      │
│  responsibilities│
│  (probabilities)│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  M-STEP         │
│  Update         │
│  parameters     │
│  (maximize      │
│  likelihood)    │
└────────┬────────┘
         │
         ▼
    Converged?
         │
    ┌────┴────┐
    │         │
   NO        YES
    │         │
    └────┬────┘
         │
         ▼
    RETURN
    Labels & Centroids
```

### 4. Recommendation System Flow

```
CLUSTER DATA
    │
    ▼
Calculate cluster averages
(mean income, spending, credit)
    │
    ▼
┌────────────────────┐
│  SEGMENT           │
│  CLASSIFICATION    │
│                    │
│  Premium?          │
│  Standard?         │
│  Basic?           │
│  Risky?            │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│  GET PRODUCTS     │
│  FOR SEGMENT      │
│  (from database)  │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│  CALCULATE         │
│  MATCH SCORES      │
│                    │
│  For each product: │
│  - Income match    │
│  - Credit match    │
│  - Spending ratio  │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│  SORT BY SCORE     │
│  (highest first)   │
└─────────┬──────────┘
          │
          ▼
    RETURN
    Recommendations
```

### 5. Frontend-Backend Communication

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (Browser)                    │
│                                                          │
│  User Action                                            │
│    │                                                     │
│    ▼                                                     │
│  JavaScript Function                                     │
│    │                                                     │
│    ▼                                                     │
│  fetch('/api/segment', {                                 │
│    method: 'POST',                                       │
│    body: JSON.stringify(data)                           │
│  })                                                      │
│    │                                                     │
│    ▼                                                     │
│  HTTP Request                                            │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ HTTP POST
                     │ Content-Type: application/json
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│                    BACKEND (FastAPI)                     │
│                                                          │
│  @app.post('/api/segment')                               │
│    │                                                     │
│    ▼                                                     │
│  Pydantic Validation                                     │
│    │                                                     │
│    ▼                                                     │
│  Business Logic                                          │
│    │                                                     │
│    ├─→ Segmentation Model                                │
│    │     │                                               │
│    │     ▼                                               │
│    │   Clustering Algorithm                              │
│    │     │                                               │
│    │     ▼                                               │
│    │   Return Labels & Centroids                         │
│    │                                                     │
│    ├─→ Recommendation Engine                             │
│    │     │                                               │
│    │     ▼                                               │
│    │   Generate Recommendations                         │
│    │                                                     │
│    ▼                                                     │
│  Format JSON Response                                    │
│    │                                                     │
│    ▼                                                     │
│  HTTP Response                                           │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ HTTP 200 OK
                     │ Content-Type: application/json
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (Browser)                    │
│                                                          │
│  Receive Response                                        │
│    │                                                     │
│    ▼                                                     │
│  Parse JSON                                              │
│    │                                                     │
│    ▼                                                     │
│  Update UI                                               │
│    │                                                     │
│    ├─→ Display Chart                                     │
│    ├─→ Show Statistics                                    │
│    └─→ Display Recommendations                          │
└─────────────────────────────────────────────────────────┘
```

### 6. State Management Flow

```
APPLICATION START
    │
    ▼
┌──────────────┐
│  INITIAL     │
│  STATE       │
│              │
│  - No data   │
│  - No results│
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  USER ACTION │
│  (Load Data) │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  DATA LOADED │
│  STATE       │
│              │
│  - customers │
│  - ready     │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  USER ACTION │
│  (Segment)   │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  PROCESSING  │
│  STATE       │
│              │
│  - loading   │
│  - waiting   │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  RESULTS     │
│  STATE       │
│              │
│  - clusters  │
│  - chart     │
│  - recs      │
└──────────────┘
```

## Step-by-Step Example

### Example: Segmenting 20 Customers

**Step 1: Data Input**
```
User uploads test_customers_medium.csv
→ 20 customers loaded
→ Displayed in table
```

**Step 2: Configuration**
```
User selects:
- Method: K-Means
- Clusters: 4
```

**Step 3: API Request**
```json
POST /api/segment
{
  "customers": [
    {"income": 50000, "spending": 30000, "credit_score": 720},
    {"income": 60000, "spending": 35000, "credit_score": 750},
    ...
  ],
  "method": "kmeans",
  "n_clusters": 4
}
```

**Step 4: Backend Processing**
```
1. Convert to DataFrame
2. Extract features: [income, spending, credit_score]
3. Scale features:
   - Mean centering
   - Standard deviation normalization
4. Run K-Means:
   - Initialize 4 centroids
   - Iterate until convergence
   - Assign each customer to cluster
5. Calculate metrics:
   - Silhouette score: 0.6543
6. Generate recommendations:
   - For each cluster, classify segment
   - Get products for segment
   - Calculate match scores
```

**Step 5: Response**
```json
{
  "clusters": 4,
  "silhouette_score": 0.6543,
  "customers": [
    {"income": 50000, "spending": 30000, "credit_score": 720, "cluster": 0},
    {"income": 60000, "spending": 35000, "credit_score": 750, "cluster": 1},
    ...
  ],
  "cluster_recommendations": {
    "0": [...],
    "1": [...],
    ...
  }
}
```

**Step 6: Frontend Display**
```
1. Render scatter plot:
   - X-axis: Income
   - Y-axis: Spending
   - Colors: Different per cluster
2. Display statistics:
   - Cluster 0: 5 customers, avg income $45k
   - Cluster 1: 6 customers, avg income $65k
   - ...
3. Show recommendations:
   - Cluster 0 → Basic products
   - Cluster 1 → Standard products
   - ...
```

## Key Concepts Explained

### Why Feature Scaling?

**Problem:**
- Income: $30,000 - $100,000 (range: 70,000)
- Credit Score: 300 - 850 (range: 550)

Without scaling, income dominates distance calculations.

**Solution:**
StandardScaler normalizes all features to same scale:
- Mean = 0
- Standard Deviation = 1

Now all features contribute equally to clustering.

### Why Multiple Clustering Methods?

**Different Use Cases:**

1. **K-Means:**
   - Fast and efficient
   - Good for well-separated groups
   - Use when speed matters

2. **Hierarchical:**
   - Shows cluster relationships
   - Good for understanding structure
   - Use when exploring data

3. **GMM:**
   - Handles overlapping clusters
   - Probabilistic assignments
   - Use when clusters may overlap

### How Recommendations Work

1. **Segment Classification:**
   - Based on income, spending, credit score
   - Four categories: Premium, Standard, Basic, Risky

2. **Product Matching:**
   - Each segment has product catalog
   - Products filtered by eligibility

3. **Scoring:**
   - Match score based on:
     - Income eligibility
     - Credit score eligibility
     - Spending patterns
   - Higher score = better match

4. **Ranking:**
   - Products sorted by match score
   - Top products shown first

---

This workflow documentation provides a visual and step-by-step understanding of how the entire system operates from user interaction to final results.

