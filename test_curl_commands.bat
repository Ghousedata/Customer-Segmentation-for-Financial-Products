@echo off
REM Test commands for Customer Segmentation API using curl (Windows)
REM Run these commands in PowerShell or Command Prompt

set BASE_URL=http://127.0.0.1:8080

echo === Customer Segmentation API Test Commands ===
echo.

echo 1. Test Home Page:
echo curl %BASE_URL%/
echo.

echo 2. Generate Sample Data (20 customers):
echo curl %BASE_URL%/api/generate-sample?n_samples=20
echo.

echo 3. Perform Segmentation (K-Means):
echo curl -X POST %BASE_URL%/api/segment ^
echo   -H "Content-Type: application/json" ^
echo   -d "{\"customers\":[{\"income\":50000,\"spending\":30000,\"credit_score\":720}],\"method\":\"kmeans\",\"n_clusters\":3}"
echo.

echo 4. Predict Single Customer:
echo curl -X POST %BASE_URL%/api/predict ^
echo   -H "Content-Type: application/json" ^
echo   -d "{\"income\":50000,\"spending\":30000,\"credit_score\":720,\"method\":\"kmeans\"}"
echo.

echo === Actual Test Execution ===
echo.

echo Testing home page...
curl -s -o nul -w "Status: %%{http_code}\n" %BASE_URL%/

echo.
echo Generating sample data...
curl -s "%BASE_URL%/api/generate-sample?n_samples=5"

echo.
echo Testing prediction...
curl -s -X POST "%BASE_URL%/api/predict" -H "Content-Type: application/json" -d "{\"income\":50000,\"spending\":30000,\"credit_score\":720,\"method\":\"kmeans\"}"

echo.
echo Done! Open %BASE_URL% in your browser for the web interface.
pause

