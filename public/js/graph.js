// ================= LINE CHART =================

// Base dummy data (DO NOT CHANGE)
const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const baseData = [50, 75, 60, 80, 90, 100, 70];

// Clone base data so original stays safe
const finalData = [...baseData];

// Add user data to today only
if (typeof activitiesData !== 'undefined' && activitiesData.length > 0) {
    const todayIndex = new Date().getDay(); 
    // JS: Sun=0, Mon=1...
    const chartIndex = todayIndex === 0 ? 6 : todayIndex - 1;

    activitiesData.forEach(activity => {
        if (activity.weight) {
            finalData[chartIndex] += Number(activity.weight);
        }
    });
}

const ctx = document.getElementById('lineChart').getContext('2d');

new Chart(ctx, {
    type: 'line',
    data: {
        labels,
        datasets: [{
            label: 'Waste Collected (kg)',
            data: finalData,
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            borderColor: '#10b981',
            borderWidth: 3,
            tension: 0.45,
            fill: true,
            pointRadius: 6,
            pointHoverRadius: 9,
            pointBackgroundColor: '#10b981',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2
        }]
    },
    options: {
        responsive: true,
        interaction: {
            mode: 'index',
            intersect: false
        },
        animations: {
            tension: {
                duration: 1200,
                easing: 'easeOutQuart'
            }
        },
        plugins: {
            legend: {
                position: 'top'
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Waste Collected (kg)'
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'Day of Week'
                }
            }
        }
    }
});


// ================= FULL PIE CHART =================
// ===== PIE / DONUT CHART FROM RECENT ACTIVITIES =====
const categoryCounts = {};

// Count categories from activities
activitiesData.forEach(activity => {
    if (activity.category) {
        categoryCounts[activity.category] =
            (categoryCounts[activity.category] || 0) + 1;
    }
});

// Extract labels & data
const pieLabels = Object.keys(categoryCounts);
const pieData = Object.values(categoryCounts);

// Generate a distinct color for each category
function getRandomColor(index) {
    const colors = [
        '#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6',
        '#facc15', '#14b8a6', '#f472b6', '#a78bfa', '#22d3ee'
    ];
    // Rotate through colors if more categories than predefined colors
    return colors[index % colors.length];
}

const pieColors = pieLabels.map((_, i) => getRandomColor(i));

const donutCtx = document.getElementById('donutChart');

if (donutCtx) {
    new Chart(donutCtx, {
        type: 'doughnut',
        data: {
            labels: pieLabels,
            datasets: [{
                data: pieData,
                backgroundColor: pieColors,
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            cutout: '0%', // full circle (no empty space)
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}