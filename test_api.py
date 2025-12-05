"""
Test script for Customer Segmentation API
Run this script to test all API endpoints
"""

import requests
import json
import time

BASE_URL = "http://127.0.0.1:8080"

def print_section(title):
    print("\n" + "="*60)
    print(f"  {title}")
    print("="*60)

def test_generate_sample():
    """Test sample data generation"""
    print_section("Testing Sample Data Generation")
    try:
        response = requests.get(f"{BASE_URL}/api/generate-sample?n_samples=20")
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Success! Generated {len(data['customers'])} customers")
            print(f"   First customer: {data['customers'][0]}")
            return data['customers']
        else:
            print(f"❌ Failed with status {response.status_code}")
            return None
    except Exception as e:
        print(f"❌ Error: {e}")
        return None

def test_segmentation(method="kmeans", n_clusters=4):
    """Test customer segmentation"""
    print_section(f"Testing Segmentation - {method.upper()}")
    
    # Load test data
    try:
        with open("test_data/test_customers_medium.csv", "r") as f:
            lines = f.readlines()
            customers = []
            for line in lines[1:]:  # Skip header
                parts = line.strip().split(",")
                if len(parts) == 3:
                    customers.append({
                        "income": float(parts[0]),
                        "spending": float(parts[1]),
                        "credit_score": float(parts[2])
                    })
    except:
        print("⚠️  Could not load test file, using generated data")
        customers = test_generate_sample()
        if not customers:
            return
    
    payload = {
        "customers": customers[:15],  # Use first 15 for testing
        "method": method,
        "n_clusters": n_clusters
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/api/segment",
            json=payload,
            headers={"Content-Type": "application/json"}
        )
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Success!")
            print(f"   Method: {data['method']}")
            print(f"   Clusters: {data['clusters']}")
            print(f"   Silhouette Score: {data['silhouette_score']:.4f}")
            print(f"   Customers processed: {len(data['customers'])}")
            
            # Show cluster distribution
            clusters = {}
            for customer in data['customers']:
                cluster = customer['cluster']
                clusters[cluster] = clusters.get(cluster, 0) + 1
            
            print(f"   Cluster distribution: {clusters}")
            
            # Show recommendations
            if data.get('cluster_recommendations'):
                print(f"   Recommendations generated for {len(data['cluster_recommendations'])} clusters")
            
            return data
        else:
            print(f"❌ Failed with status {response.status_code}")
            print(f"   Response: {response.text}")
            return None
    except Exception as e:
        print(f"❌ Error: {e}")
        return None

def test_predict():
    """Test single customer prediction"""
    print_section("Testing Single Customer Prediction")
    
    test_cases = [
        {"income": 100000, "spending": 60000, "credit_score": 800, "method": "kmeans"},
        {"income": 50000, "spending": 30000, "credit_score": 720, "method": "kmeans"},
        {"income": 35000, "spending": 25000, "credit_score": 650, "method": "kmeans"},
        {"income": 30000, "spending": 28000, "credit_score": 580, "method": "kmeans"},
    ]
    
    for i, test_case in enumerate(test_cases, 1):
        print(f"\n  Test Case {i}:")
        print(f"    Income: ${test_case['income']:,.0f}")
        print(f"    Spending: ${test_case['spending']:,.0f}")
        print(f"    Credit Score: {test_case['credit_score']}")
        
        try:
            response = requests.post(
                f"{BASE_URL}/api/predict",
                json=test_case,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                data = response.json()
                print(f"    ✅ Predicted Cluster: {data['cluster']}")
                print(f"    ✅ Recommendations: {len(data['recommendations'])} products")
                if data['recommendations']:
                    print(f"       Top recommendation: {data['recommendations'][0]['name']}")
            else:
                print(f"    ❌ Failed with status {response.status_code}")
        except Exception as e:
            print(f"    ❌ Error: {e}")

def test_all_methods():
    """Test all clustering methods"""
    methods = ["kmeans", "hierarchical", "gmm"]
    for method in methods:
        test_segmentation(method=method, n_clusters=4)
        time.sleep(1)  # Small delay between requests

def test_home_page():
    """Test home page"""
    print_section("Testing Home Page")
    try:
        response = requests.get(f"{BASE_URL}/")
        if response.status_code == 200:
            print("✅ Home page loaded successfully")
            print(f"   Content length: {len(response.text)} characters")
        else:
            print(f"❌ Failed with status {response.status_code}")
    except Exception as e:
        print(f"❌ Error: {e}")

def main():
    print("\n" + "="*60)
    print("  CUSTOMER SEGMENTATION API TEST SUITE")
    print("="*60)
    
    # Test home page
    test_home_page()
    
    # Test sample generation
    test_generate_sample()
    
    # Test all clustering methods
    test_all_methods()
    
    # Test prediction
    test_predict()
    
    print("\n" + "="*60)
    print("  TEST SUITE COMPLETE")
    print("="*60)
    print("\n💡 Tip: Open http://127.0.0.1:8080 in your browser")
    print("   to use the web interface!\n")

if __name__ == "__main__":
    main()

