from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import numpy as np
import pandas as pd
from sklearn.cluster import KMeans, AgglomerativeClustering
from sklearn.mixture import GaussianMixture
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score
import json
import os
from pathlib import Path

from app.models.segmentation import CustomerSegmentation
from app.models.recommendations import ProductRecommender

# Get the base directory (project root)
BASE_DIR = Path(__file__).resolve().parent.parent

app = FastAPI(
    title="Customer Segmentation API",
    description="API for customer segmentation and financial product recommendations",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files
static_dir = BASE_DIR / "static"
app.mount("/static", StaticFiles(directory=str(static_dir)), name="static")

# Initialize models
segmentation_model = CustomerSegmentation()
product_recommender = ProductRecommender()


class CustomerData(BaseModel):
    income: float
    spending: float
    credit_score: float


class SegmentationRequest(BaseModel):
    customers: List[CustomerData]
    method: str  # "kmeans", "hierarchical", "gmm"
    n_clusters: Optional[int] = None


class PredictionRequest(BaseModel):
    income: float
    spending: float
    credit_score: float
    method: str = "kmeans"


@app.get("/", response_class=HTMLResponse)
async def read_root():
    html_path = BASE_DIR / "static" / "index.html"
    with open(html_path, "r", encoding="utf-8") as f:
        return HTMLResponse(content=f.read())


@app.post("/api/segment")
async def segment_customers(request: SegmentationRequest):
    """
    Segment customers using the specified clustering method
    """
    try:
        # Convert to DataFrame
        data = pd.DataFrame([
            {
                "income": c.income,
                "spending": c.spending,
                "credit_score": c.credit_score
            }
            for c in request.customers
        ])
        
        if len(data) < 2:
            raise HTTPException(status_code=400, detail="Need at least 2 customers for segmentation")
        
        # Determine optimal number of clusters if not provided
        n_clusters = request.n_clusters
        if n_clusters is None:
            n_clusters = min(5, max(2, len(data) // 3))
        
        # Perform segmentation
        if request.method == "kmeans":
            labels, centroids, score = segmentation_model.kmeans_segment(data, n_clusters)
        elif request.method == "hierarchical":
            labels, centroids, score = segmentation_model.hierarchical_segment(data, n_clusters)
        elif request.method == "gmm":
            labels, centroids, score = segmentation_model.gmm_segment(data, n_clusters)
        else:
            raise HTTPException(status_code=400, detail="Invalid method. Use 'kmeans', 'hierarchical', or 'gmm'")
        
        # Add cluster labels to data (convert to list if Series)
        if isinstance(labels, pd.Series):
            data['cluster'] = labels.values
        else:
            data['cluster'] = labels
        
        # Get recommendations for each cluster
        cluster_recommendations = {}
        for cluster_id in range(n_clusters):
            cluster_data = data[data['cluster'] == cluster_id]
            if len(cluster_data) > 0:
                avg_customer = cluster_data[['income', 'spending', 'credit_score']].mean()
                recommendations = product_recommender.recommend(
                    avg_customer['income'],
                    avg_customer['spending'],
                    avg_customer['credit_score'],
                    cluster_id
                )
                cluster_recommendations[cluster_id] = recommendations
        
        # Prepare response
        result = {
            "clusters": n_clusters,
            "silhouette_score": float(score),
            "centroids": centroids.tolist() if isinstance(centroids, np.ndarray) else centroids,
            "customers": data.to_dict('records'),
            "cluster_recommendations": cluster_recommendations,
            "method": request.method
        }
        
        return JSONResponse(content=result)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/predict")
async def predict_segment(request: PredictionRequest):
    """
    Predict which segment a single customer belongs to
    """
    try:
        # Create a temporary dataset with the customer
        data = pd.DataFrame([{
            "income": request.income,
            "spending": request.spending,
            "credit_score": request.credit_score
        }])
        
        # Use a default dataset for training (in production, this would come from a database)
        # For demo purposes, we'll create a synthetic dataset
        np.random.seed(42)
        n_samples = 100
        synthetic_data = pd.DataFrame({
            "income": np.random.normal(50000, 20000, n_samples),
            "spending": np.random.normal(30000, 15000, n_samples),
            "credit_score": np.random.normal(700, 100, n_samples)
        })
        
        # Combine with the new customer
        combined_data = pd.concat([synthetic_data, data], ignore_index=True)
        
        # Segment
        n_clusters = 4
        if request.method == "kmeans":
            labels, _, _ = segmentation_model.kmeans_segment(combined_data, n_clusters)
        elif request.method == "hierarchical":
            labels, _, _ = segmentation_model.hierarchical_segment(combined_data, n_clusters)
        elif request.method == "gmm":
            labels, _, _ = segmentation_model.gmm_segment(combined_data, n_clusters)
        else:
            raise HTTPException(status_code=400, detail="Invalid method")
        
        # Get the cluster for the new customer (last one)
        if isinstance(labels, pd.Series):
            predicted_cluster = int(labels.iloc[-1])
        else:
            predicted_cluster = int(labels[-1])
        
        # Get recommendations
        recommendations = product_recommender.recommend(
            request.income,
            request.spending,
            request.credit_score,
            predicted_cluster
        )
        
        return JSONResponse(content={
            "cluster": predicted_cluster,
            "recommendations": recommendations
        })
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/generate-sample")
async def generate_sample_data(n_samples: int = 50):
    """
    Generate sample customer data for testing
    """
    np.random.seed(42)
    
    # Create diverse customer segments
    segments = []
    
    # High income, high spending, high credit (Premium)
    n1 = n_samples // 4
    segments.append({
        "income": np.random.normal(100000, 20000, n1),
        "spending": np.random.normal(70000, 15000, n1),
        "credit_score": np.random.normal(800, 50, n1)
    })
    
    # Medium income, medium spending, good credit (Standard)
    n2 = n_samples // 4
    segments.append({
        "income": np.random.normal(60000, 15000, n2),
        "spending": np.random.normal(40000, 10000, n2),
        "credit_score": np.random.normal(720, 60, n2)
    })
    
    # Low income, low spending, fair credit (Basic)
    n3 = n_samples // 4
    segments.append({
        "income": np.random.normal(35000, 10000, n3),
        "spending": np.random.normal(25000, 8000, n3),
        "credit_score": np.random.normal(650, 70, n3)
    })
    
    # Variable income, high spending, variable credit (Risky)
    n4 = n_samples - n1 - n2 - n3
    segments.append({
        "income": np.random.normal(45000, 25000, n4),
        "spending": np.random.normal(50000, 20000, n4),
        "credit_score": np.random.normal(600, 100, n4)
    })
    
    # Combine all segments
    all_data = {
        "income": np.concatenate([s["income"] for s in segments]),
        "spending": np.concatenate([s["spending"] for s in segments]),
        "credit_score": np.concatenate([s["credit_score"] for s in segments])
    }
    
    # Ensure positive values
    all_data["income"] = np.abs(all_data["income"])
    all_data["spending"] = np.abs(all_data["spending"])
    all_data["credit_score"] = np.clip(all_data["credit_score"], 300, 850)
    
    # Shuffle
    indices = np.random.permutation(len(all_data["income"]))
    customers = [
        {
            "income": float(all_data["income"][i]),
            "spending": float(all_data["spending"][i]),
            "credit_score": float(all_data["credit_score"][i])
        }
        for i in indices
    ]
    
    return JSONResponse(content={"customers": customers})


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

