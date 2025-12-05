// Global state
let customerData = [];
let currentChart = null;

// Tab switching
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// Generate sample data
async function generateSampleData() {
    try {
        const response = await fetch('/api/generate-sample?n_samples=50');
        const data = await response.json();
        customerData = data.customers;
        displayDataTable();
        showSuccess('Sample data generated successfully!');
    } catch (error) {
        showError('Failed to generate sample data: ' + error.message);
    }
}

// Clear data
function clearData() {
    customerData = [];
    displayDataTable();
    document.getElementById('results-container').style.display = 'none';
    showSuccess('Data cleared!');
}

// Display data table
function displayDataTable() {
    const container = document.getElementById('data-table-container');
    const countDiv = document.getElementById('data-count');
    
    if (customerData.length === 0) {
        container.innerHTML = '<p class="loading">No customer data. Generate sample data or upload a file.</p>';
        countDiv.textContent = '';
        return;
    }
    
    countDiv.textContent = `Total Customers: ${customerData.length}`;
    
    let html = '<table><thead><tr><th>#</th><th>Income ($)</th><th>Spending ($)</th><th>Credit Score</th></tr></thead><tbody>';
    
    customerData.forEach((customer, index) => {
        html += `<tr>
            <td>${index + 1}</td>
            <td>${formatCurrency(customer.income)}</td>
            <td>${formatCurrency(customer.spending)}</td>
            <td>${customer.credit_score.toFixed(0)}</td>
        </tr>`;
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

// Handle file upload
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const text = e.target.result;
            let data;
            
            if (file.name.endsWith('.json')) {
                data = JSON.parse(text);
            } else if (file.name.endsWith('.csv')) {
                data = parseCSV(text);
            } else {
                throw new Error('Unsupported file format');
            }
            
            // Validate and convert data
            customerData = data.map(item => ({
                income: parseFloat(item.income || item.Income || item.INCOME),
                spending: parseFloat(item.spending || item.Spending || item.SPENDING),
                credit_score: parseFloat(item.credit_score || item.creditScore || item.Credit_Score || item.CREDIT_SCORE)
            })).filter(item => !isNaN(item.income) && !isNaN(item.spending) && !isNaN(item.credit_score));
            
            displayDataTable();
            showSuccess(`Loaded ${customerData.length} customers from file!`);
        } catch (error) {
            showError('Failed to parse file: ' + error.message);
        }
    };
    reader.readAsText(file);
}

// Parse CSV
function parseCSV(text) {
    const lines = text.split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    const data = [];
    
    for (let i = 1; i < lines.length; i++) {
        if (lines[i].trim()) {
            const values = lines[i].split(',').map(v => v.trim());
            const obj = {};
            headers.forEach((header, index) => {
                obj[header] = values[index];
            });
            data.push(obj);
        }
    }
    
    return data;
}

// Perform segmentation
async function performSegmentation() {
    if (customerData.length < 2) {
        showError('Need at least 2 customers for segmentation');
        return;
    }
    
    const method = document.getElementById('method').value;
    const n_clusters = parseInt(document.getElementById('n_clusters').value);
    
    if (n_clusters < 2 || n_clusters > customerData.length) {
        showError('Number of clusters must be between 2 and number of customers');
        return;
    }
    
    try {
        showLoading('Performing segmentation...');
        
        const response = await fetch('/api/segment', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                customers: customerData,
                method: method,
                n_clusters: n_clusters
            })
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Segmentation failed');
        }
        
        const result = await response.json();
        displayResults(result);
        showSuccess('Segmentation completed successfully!');
    } catch (error) {
        showError('Segmentation failed: ' + error.message);
    }
}

// Display results
function displayResults(result) {
    // Update metrics
    document.getElementById('result-method').textContent = result.method.toUpperCase();
    document.getElementById('result-clusters').textContent = result.clusters;
    document.getElementById('result-score').textContent = result.silhouette_score.toFixed(4);
    
    // Display cluster visualization
    displayClusterChart(result);
    
    // Display cluster details
    displayClusterDetails(result);
    
    // Display recommendations
    displayRecommendations(result.cluster_recommendations);
    
    // Show results container
    document.getElementById('results-container').style.display = 'block';
}

// Display cluster chart
function displayClusterChart(result) {
    const ctx = document.getElementById('cluster-chart').getContext('2d');
    
    // Destroy existing chart
    if (currentChart) {
        currentChart.destroy();
    }
    
    // Prepare data by cluster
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
            y: customer.spending,
            credit_score: customer.credit_score
        });
    });
    
    // Create scatter plot
    currentChart = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: Object.values(clusters).map(cluster => ({
                label: cluster.label,
                data: cluster.data.map(point => ({
                    x: point.x,
                    y: point.y
                })),
                backgroundColor: cluster.backgroundColor,
                borderColor: cluster.backgroundColor,
                pointRadius: 6,
                pointHoverRadius: 8
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Customer Segmentation (Income vs Spending)',
                    font: {
                        size: 16
                    }
                },
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const point = clusters[context.datasetIndex].data[context.dataIndex];
                            return [
                                `Cluster: ${context.dataset.label}`,
                                `Income: $${formatNumber(point.x)}`,
                                `Spending: $${formatNumber(point.y)}`,
                                `Credit Score: ${point.credit_score.toFixed(0)}`
                            ];
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Annual Income ($)'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Annual Spending ($)'
                    }
                }
            }
        }
    });
}

// Get cluster color
function getClusterColor(clusterId) {
    const colors = [
        'rgba(37, 99, 235, 0.6)',   // Blue
        'rgba(16, 185, 129, 0.6)',  // Green
        'rgba(245, 158, 11, 0.6)',  // Yellow
        'rgba(239, 68, 68, 0.6)',   // Red
        'rgba(139, 92, 246, 0.6)',  // Purple
        'rgba(236, 72, 153, 0.6)',  // Pink
        'rgba(20, 184, 166, 0.6)',  // Teal
        'rgba(251, 146, 60, 0.6)'   // Orange
    ];
    return colors[clusterId % colors.length];
}

// Display cluster details
function displayClusterDetails(result) {
    const container = document.getElementById('cluster-details');
    let html = '';
    
    // Group customers by cluster
    const clusters = {};
    result.customers.forEach(customer => {
        const cluster = customer.cluster;
        if (!clusters[cluster]) {
            clusters[cluster] = [];
        }
        clusters[cluster].push(customer);
    });
    
    // Calculate statistics for each cluster
    Object.keys(clusters).sort().forEach(clusterId => {
        const customers = clusters[clusterId];
        const income = customers.map(c => c.income);
        const spending = customers.map(c => c.spending);
        const credit = customers.map(c => c.credit_score);
        
        html += `<div class="cluster-detail">
            <h3>Cluster ${clusterId} (${customers.length} customers)</h3>
            <div class="cluster-stats">
                <div class="stat-item">
                    <div class="stat-label">Avg Income</div>
                    <div class="stat-value">${formatCurrency(income.reduce((a, b) => a + b, 0) / income.length)}</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Avg Spending</div>
                    <div class="stat-value">${formatCurrency(spending.reduce((a, b) => a + b, 0) / spending.length)}</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Avg Credit Score</div>
                    <div class="stat-value">${(credit.reduce((a, b) => a + b, 0) / credit.length).toFixed(0)}</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Min Credit</div>
                    <div class="stat-value">${Math.min(...credit).toFixed(0)}</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Max Credit</div>
                    <div class="stat-value">${Math.max(...credit).toFixed(0)}</div>
                </div>
            </div>
        </div>`;
    });
    
    container.innerHTML = html;
}

// Display recommendations
function displayRecommendations(recommendations) {
    const container = document.getElementById('recommendations-container');
    let html = '';
    
    Object.keys(recommendations).sort().forEach(clusterId => {
        const products = recommendations[clusterId];
        
        html += `<div style="margin-bottom: 2rem;">
            <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Cluster ${clusterId} Recommendations</h3>
            <div class="recommendations-grid">`;
        
        products.forEach(product => {
            html += `<div class="recommendation-card">
                <h4>${product.name}</h4>
                <p>${product.description}</p>
                <ul class="recommendation-features">`;
            
            product.features.forEach(feature => {
                html += `<li>${feature}</li>`;
            });
            
            html += `</ul>
                <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;">
                    <strong>Eligibility:</strong> ${product.eligibility}
                </div>
                <div class="match-score">Match Score: ${product.match_score}%</div>
            </div>`;
        });
        
        html += `</div></div>`;
    });
    
    container.innerHTML = html;
}

// Predict segment
async function predictSegment(event) {
    event.preventDefault();
    
    const income = parseFloat(document.getElementById('predict-income').value);
    const spending = parseFloat(document.getElementById('predict-spending').value);
    const credit = parseFloat(document.getElementById('predict-credit').value);
    const method = document.getElementById('predict-method').value;
    
    try {
        showLoading('Predicting segment...');
        
        const response = await fetch('/api/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                income: income,
                spending: spending,
                credit_score: credit,
                method: method
            })
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Prediction failed');
        }
        
        const result = await response.json();
        displayPredictionResult(result);
        showSuccess('Prediction completed!');
    } catch (error) {
        showError('Prediction failed: ' + error.message);
    }
}

// Display prediction result
function displayPredictionResult(result) {
    document.getElementById('predicted-cluster-badge').textContent = `Cluster ${result.cluster}`;
    document.getElementById('predicted-cluster-text').textContent = 
        `This customer belongs to Cluster ${result.cluster} based on their financial profile.`;
    
    // Display recommendations
    const container = document.getElementById('predict-recommendations');
    let html = '<div class="recommendations-grid">';
    
    result.recommendations.forEach(product => {
        html += `<div class="recommendation-card">
            <h4>${product.name}</h4>
            <p>${product.description}</p>
            <ul class="recommendation-features">`;
        
        product.features.forEach(feature => {
            html += `<li>${feature}</li>`;
        });
        
        html += `</ul>
            <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;">
                <strong>Eligibility:</strong> ${product.eligibility}
            </div>
            <div class="match-score">Match Score: ${product.match_score}%</div>
        </div>`;
    });
    
    html += '</div>';
    container.innerHTML = html;
    
    document.getElementById('predict-results').style.display = 'block';
}

// Utility functions
function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(value);
}

function formatNumber(value) {
    return new Intl.NumberFormat('en-US').format(value);
}

function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    errorDiv.textContent = message;
    document.querySelector('.container').insertBefore(errorDiv, document.querySelector('.container').firstChild);
    setTimeout(() => errorDiv.remove(), 5000);
}

function showSuccess(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success';
    successDiv.textContent = message;
    document.querySelector('.container').insertBefore(successDiv, document.querySelector('.container').firstChild);
    setTimeout(() => successDiv.remove(), 3000);
}

function showLoading(message) {
    // You can implement a loading spinner here
    console.log(message);
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    generateSampleData();
});

