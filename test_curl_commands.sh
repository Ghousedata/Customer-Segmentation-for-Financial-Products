#!/bin/bash
# Test commands for Customer Segmentation API using curl
# Run these commands in your terminal

BASE_URL="http://127.0.0.1:8080"

echo "=== Customer Segmentation API Test Commands ==="
echo ""

echo "1. Test Home Page:"
echo "curl $BASE_URL/"
echo ""

echo "2. Generate Sample Data (20 customers):"
echo "curl $BASE_URL/api/generate-sample?n_samples=20"
echo ""

echo "3. Perform Segmentation (K-Means):"
echo "curl -X POST $BASE_URL/api/segment \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{"
echo "    \"customers\": ["
echo "      {\"income\": 50000, \"spending\": 30000, \"credit_score\": 720},"
echo "      {\"income\": 60000, \"spending\": 35000, \"credit_score\": 750},"
echo "      {\"income\": 45000, \"spending\": 28000, \"credit_score\": 680}"
echo "    ],"
echo "    \"method\": \"kmeans\","
echo "    \"n_clusters\": 3"
echo "  }'"
echo ""

echo "4. Perform Segmentation (Hierarchical):"
echo "curl -X POST $BASE_URL/api/segment \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d @test_data/test_customers.json"
echo ""

echo "5. Predict Single Customer:"
echo "curl -X POST $BASE_URL/api/predict \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{"
echo "    \"income\": 50000,"
echo "    \"spending\": 30000,"
echo "    \"credit_score\": 720,"
echo "    \"method\": \"kmeans\""
echo "  }'"
echo ""

echo "=== Actual Test Execution ==="
echo ""

echo "Testing home page..."
curl -s -o /dev/null -w "Status: %{http_code}\n" $BASE_URL/

echo ""
echo "Generating sample data..."
curl -s "$BASE_URL/api/generate-sample?n_samples=5" | python -m json.tool | head -20

echo ""
echo "Testing prediction..."
curl -s -X POST "$BASE_URL/api/predict" \
  -H 'Content-Type: application/json' \
  -d '{
    "income": 50000,
    "spending": 30000,
    "credit_score": 720,
    "method": "kmeans"
  }' | python -m json.tool

echo ""
echo "Done! Open $BASE_URL in your browser for the web interface."

