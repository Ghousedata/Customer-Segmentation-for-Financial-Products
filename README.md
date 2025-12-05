# Customer Segmentation for Financial Products

A comprehensive web application for segmenting customers and recommending financial products using advanced machine learning clustering algorithms.

## 🎯 Project Overview

This project demonstrates customer segmentation for financial services using three powerful clustering algorithms:
- **K-Means Clustering**: Partitions customers into k clusters by minimizing within-cluster variance
- **Hierarchical Clustering**: Builds a tree of clusters using linkage criteria
- **Gaussian Mixture Model (GMM)**: Uses probabilistic models to identify customer segments

The application segments customers based on:
- **Income**: Annual income level
- **Spending**: Annual spending patterns
- **Credit Score**: Creditworthiness indicator

Based on these segments, the system recommends appropriate financial products tailored to each customer group.

## 🚀 Features

- **Multiple Clustering Algorithms**: Compare K-Means, Hierarchical, and GMM clustering methods
- **Interactive Visualization**: Visualize customer segments with interactive charts
- **Product Recommendations**: Get personalized financial product recommendations based on customer segments
- **Data Upload**: Upload your own customer data in CSV or JSON format
- **Sample Data Generation**: Generate synthetic customer data for testing
- **Real-time Segmentation**: Perform segmentation with customizable parameters
- **Single Customer Prediction**: Predict which segment a new customer belongs to

## 📋 Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Modern web browser (Chrome, Firefox, Safari, Edge)

## 🛠️ Installation

### Step 1: Clone or Download the Project

```bash
cd "Customer Segmentation for Financial Products  - Capstone Project"
```

### Step 2: Create a Virtual Environment (Recommended)

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Linux/Mac:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

## 🏃 Running the Application

### Start the FastAPI Server

```bash
python -m uvicorn app.main:app --reload
```

Or:

```bash
python app/main.py
```

The application will be available at:
- **Web Interface**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Alternative API Docs**: http://localhost:8000/redoc

## 📖 Usage Guide

### Web Interface

1. **Open the Application**: Navigate to http://localhost:8000 in your web browser

2. **Customer Segmentation Tab**:
   - Click "Generate Sample Data" to create sample customer data
   - Or upload your own CSV/JSON file with customer data
   - Select clustering method (K-Means, Hierarchical, or GMM)
   - Set the number of clusters (2-10)
   - Click "Perform Segmentation"
   - View results including cluster visualization, statistics, and product recommendations

3. **Predict Segment Tab**:
   - Enter customer details (income, spending, credit score)
   - Select clustering method
   - Click "Predict Segment"
   - View predicted cluster and recommended products

### API Endpoints

#### 1. Generate Sample Data
```http
GET /api/generate-sample?n_samples=50
```

**Response:**
```json
{
  "customers": [
    {
      "income": 50000,
      "spending": 30000,
      "credit_score": 720
    },
    ...
  ]
}
```

#### 2. Perform Segmentation
```http
POST /api/segment
Content-Type: application/json

{
  "customers": [
    {
      "income": 50000,
      "spending": 30000,
      "credit_score": 720
    }
  ],
  "method": "kmeans",
  "n_clusters": 4
}
```

**Response:**
```json
{
  "clusters": 4,
  "silhouette_score": 0.65,
  "centroids": [[...], [...]],
  "customers": [...],
  "cluster_recommendations": {...},
  "method": "kmeans"
}
```

#### 3. Predict Segment
```http
POST /api/predict
Content-Type: application/json

{
  "income": 50000,
  "spending": 30000,
  "credit_score": 720,
  "method": "kmeans"
}
```

**Response:**
```json
{
  "cluster": 2,
  "recommendations": [...]
}
```

## 📁 Project Structure

```
Customer Segmentation for Financial Products  - Capstone Project/
│
├── app/
│   ├── __init__.py
│   ├── main.py                 # FastAPI application and routes
│   └── models/
│       ├── __init__.py
│       ├── segmentation.py     # Clustering algorithms implementation
│       └── recommendations.py  # Product recommendation logic
│
├── static/
│   ├── index.html              # Main web interface
│   ├── styles.css              # Styling
│   └── app.js                  # Frontend JavaScript
│
├── requirements.txt            # Python dependencies
├── .gitignore                  # Git ignore file
└── README.md                   # This file
```

## 🔬 Clustering Algorithms Explained

### K-Means Clustering
- **How it works**: Divides data into k clusters by minimizing the sum of squared distances between points and their cluster centroids
- **Best for**: Well-separated, spherical clusters
- **Pros**: Fast, simple, works well with large datasets
- **Cons**: Requires specifying k, sensitive to initial centroids

### Hierarchical Clustering
- **How it works**: Builds a tree of clusters using linkage criteria (ward, complete, average)
- **Best for**: Understanding cluster relationships, dendrograms
- **Pros**: No need to specify k beforehand, shows cluster hierarchy
- **Cons**: Computationally expensive for large datasets

### Gaussian Mixture Model (GMM)
- **How it works**: Assumes data points are generated from a mixture of Gaussian distributions
- **Best for**: Overlapping clusters, probabilistic assignments
- **Pros**: Soft clustering (probabilistic), handles overlapping clusters
- **Cons**: More complex, requires more computational resources

## 💼 Financial Products

The system recommends products based on customer segments:

### Premium Segment
- Premium Credit Card
- Wealth Management Account
- Premium Savings Account

### Standard Segment
- Standard Credit Card
- Personal Loan
- High-Yield Savings

### Basic Segment
- Basic Credit Card
- Secured Credit Card
- Basic Checking Account

### Risky Segment
- Credit Builder Loan
- Financial Education Program
- Basic Savings Account

## 📊 Data Format

### CSV Format
```csv
income,spending,credit_score
50000,30000,720
60000,35000,750
40000,25000,680
```

### JSON Format
```json
[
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
]
```

## 🧪 Testing

### Test the API with curl

**Generate Sample Data:**
```bash
curl http://localhost:8000/api/generate-sample?n_samples=10
```

**Perform Segmentation:**
```bash
curl -X POST http://localhost:8000/api/segment \
  -H "Content-Type: application/json" \
  -d '{
    "customers": [
      {"income": 50000, "spending": 30000, "credit_score": 720},
      {"income": 60000, "spending": 35000, "credit_score": 750}
    ],
    "method": "kmeans",
    "n_clusters": 2
  }'
```

## 🐛 Troubleshooting

### Port Already in Use
If port 8000 is already in use, specify a different port:
```bash
uvicorn app.main:app --reload --port 8001
```

### Module Not Found Error
Make sure you've activated your virtual environment and installed all dependencies:
```bash
pip install -r requirements.txt
```

### Static Files Not Loading
Ensure the `static` directory exists and contains the HTML, CSS, and JS files.

## 📚 Comprehensive Documentation

This project includes extensive documentation to help you understand how everything works:

- **TECHNICAL_DOCUMENTATION.md** - Complete technical documentation explaining:
  - System architecture and components
  - How each clustering algorithm works (with formulas)
  - Data flow and processing pipeline
  - API endpoints deep dive
  - Code structure and implementation details
  - Performance and security considerations

- **WORKFLOW_DOCUMENTATION.md** - Visual workflow documentation with:
  - Step-by-step user journey diagrams
  - Data processing pipeline flows
  - Algorithm execution flows
  - Frontend-backend communication diagrams
  - Real-world examples

- **API_DOCUMENTATION.md** - Complete API reference with:
  - All endpoints documented
  - Request/response examples
  - Error handling
  - Testing examples

- **PROJECT_OVERVIEW.md** - High-level project overview:
  - Architecture overview
  - Technology stack
  - Use cases and business logic

- **TEST_GUIDE.md** - Testing guide with:
  - Test data files explanation
  - Testing scenarios
  - API testing examples

- **SETUP.md** - Quick setup guide
- **QUICK_START.md** - Quick reference guide

## 🔒 Security Notes

- This is a demonstration project. For production use:
  - Add authentication and authorization
  - Validate and sanitize all inputs
  - Use HTTPS
  - Implement rate limiting
  - Store sensitive data securely

## 📈 Future Enhancements

- [ ] Database integration for persistent storage
- [ ] User authentication and multi-user support
- [ ] Export segmentation results to CSV/Excel
- [ ] Advanced visualizations (3D plots, dendrograms)
- [ ] Real-time data streaming
- [ ] A/B testing for different clustering methods
- [ ] Machine learning model persistence
- [ ] RESTful API versioning

## 🤝 Contributing

This is a capstone project. Feel free to fork and enhance it for your own use!

## 📄 License

This project is provided as-is for educational and demonstration purposes.

## 👨‍💻 Author

Customer Segmentation for Financial Products - Capstone Project

## 🙏 Acknowledgments

- FastAPI for the excellent web framework
- scikit-learn for machine learning algorithms
- Chart.js for data visualization
- All open-source contributors

---

**Happy Segmenting! 🎉**

