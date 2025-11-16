// Chart.js implementation for progress visualization

let weightChart = null;
let strengthChart = null;

document.addEventListener('DOMContentLoaded', async () => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
        window.location.href = '/login.html';
        return;
    }

    // Logout handler
    document.getElementById('logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('user');
        window.location.href = '/index.html';
    });

    try {
        // Fetch chart data
        const response = await fetch(`/progress/charts/${user.userId}`);
        const chartData = await response.json();

        // Fetch stats
        const statsResponse = await fetch(`/progress/stats/${user.userId}`);
        const stats = await statsResponse.json();

        // Check if there's data to display
        if (chartData.weightData.data.length === 0 && chartData.strengthData.datasets.length === 0) {
            document.getElementById('chartsContainer').style.display = 'none';
            document.getElementById('noData').style.display = 'block';
            return;
        }

        // Display stats
        document.getElementById('totalEntries').textContent = stats.totalEntries;
        document.getElementById('weightChangeStat').textContent = stats.weightChange ? 
            (stats.weightChange > 0 ? '+' : '') + stats.weightChange + ' kg' : '--';
        document.getElementById('startWeight').textContent = stats.startWeight ? 
            stats.startWeight.toFixed(1) + ' kg' : '--';
        document.getElementById('currentWeight').textContent = stats.latestWeight ? 
            stats.latestWeight.toFixed(1) + ' kg' : '--';

        // Create weight chart if data exists
        if (chartData.weightData.data.length > 0) {
            createWeightChart(chartData.weightData);
        }

        // Create strength chart if data exists
        if (chartData.strengthData.datasets.length > 0) {
            createStrengthChart(chartData.strengthData);
        }

    } catch (error) {
        console.error('Error loading chart data:', error);
        document.getElementById('chartsContainer').innerHTML = 
            '<div class="alert alert-error">Error loading chart data. Please try again.</div>';
    }
});

function createWeightChart(weightData) {
    const ctx = document.getElementById('weightChart').getContext('2d');
    
    // Format dates for display
    const labels = weightData.labels.map(date => {
        const d = new Date(date);
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    });

    weightChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Weight (kg)',
                data: weightData.data,
                borderColor: '#4CAF50',
                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: '#4CAF50',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            return `Weight: ${context.parsed.y.toFixed(1)} kg`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return value.toFixed(1) + ' kg';
                        },
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 12
                        },
                        maxRotation: 45,
                        minRotation: 45
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

function createStrengthChart(strengthData) {
    const ctx = document.getElementById('strengthChart').getContext('2d');
    
    // Format dates for display
    const labels = strengthData.labels.map(date => {
        const d = new Date(date);
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    });

    // Define colors for different exercises
    const colors = [
        { border: '#2196F3', bg: 'rgba(33, 150, 243, 0.1)' },
        { border: '#FF9800', bg: 'rgba(255, 152, 0, 0.1)' },
        { border: '#9C27B0', bg: 'rgba(156, 39, 176, 0.1)' },
        { border: '#F44336', bg: 'rgba(244, 67, 54, 0.1)' }
    ];

    const datasets = strengthData.datasets.map((dataset, index) => ({
        label: dataset.label,
        data: dataset.data,
        borderColor: colors[index % colors.length].border,
        backgroundColor: colors[index % colors.length].bg,
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: colors[index % colors.length].border,
        pointBorderColor: '#fff',
        pointBorderWidth: 2
    }));

    strengthChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        usePointStyle: true,
                        padding: 15
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.parsed.y.toFixed(1)} kg`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value.toFixed(0) + ' kg';
                        },
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 12
                        },
                        maxRotation: 45,
                        minRotation: 45
                    },
                    grid: {
                        display: false
                    }
                }
            },
            interaction: {
                mode: 'index',
                intersect: false
            }
        }
    });
}

// Export chart instances for potential updates
window.chartInstances = {
    weightChart,
    strengthChart
};