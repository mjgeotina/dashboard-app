// Weekly KPI Data
const kpiData = [
    {
        name: 'Revenue',
        current: 42000,
        target: 50000,
        unit: '$',
        format: 'currency'
    },
    {
        name: 'Gross Profit',
        current: 28,
        target: 35,
        unit: '%',
        format: 'percentage'
    },
    {
        name: 'Cash Balance',
        current: 18500,
        target: 25000,
        unit: '$',
        format: 'currency'
    },
    {
        name: 'Leads',
        current: 14,
        target: 20,
        unit: '',
        format: 'number'
    },
    {
        name: 'Jobs Sold',
        current: 3,
        target: 5,
        unit: '',
        format: 'number'
    }
];

// Function to format values
function formatValue(value, format, unit) {
    switch (format) {
        case 'currency':
            return `${unit}${value.toLocaleString()}`;
        case 'percentage':
            return `${value}${unit}`;
        default:
            return `${value}${unit}`;
    }
}

// Function to calculate status
function calculateStatus(current, target) {
    const percentage = (current / target) * 100;
    // On track if 90% or above, needs attention if below
    return percentage >= 90 ? 'on-track' : 'needs-attention';
}

// Function to calculate progress percentage
function calculateProgress(current, target) {
    return Math.min((current / target) * 100, 100);
}

// Function to create KPI card
function createKPICard(kpi) {
    const status = calculateStatus(kpi.current, kpi.target);
    const progress = calculateProgress(kpi.current, kpi.target);

    const card = document.createElement('div');
    card.className = `kpi-card ${status === 'needs-attention' ? 'needs-attention' : ''}`;

    card.innerHTML = `
        <div class="kpi-header">
            <h3 class="kpi-title">${kpi.name}</h3>
            <span class="status-badge ${status}">${status === 'on-track' ? 'On Track' : 'Needs Attention'}</span>
        </div>
        <div class="kpi-values">
            <div class="kpi-value">${formatValue(kpi.current, kpi.format, kpi.unit)}</div>
            <div class="kpi-target">Target: ${formatValue(kpi.target, kpi.format, kpi.unit)}</div>
        </div>
        <div class="progress-container">
            <div class="progress-bar" style="width: 0%;"></div>
        </div>
    `;

    // Animate progress bar after card is added to DOM
    setTimeout(() => {
        const progressBar = card.querySelector('.progress-bar');
        progressBar.style.width = `${progress}%`;
    }, 100);

    return card;
}

// Function to generate recommendations
function generateRecommendations() {
    const recommendations = [
        {
            text: 'Revenue is below target by $8,000. Focus on lead generation through targeted marketing campaigns and follow-up on existing leads.',
            priority: 'high'
        },
        {
            text: 'Gross profit is 7% below target. Review labor costs, material pricing, and estimate accuracy to improve margins.',
            priority: 'high'
        },
        {
            text: 'Cash balance is $6,500 below target. Consider accelerating receivables collection and managing expenses more tightly.',
            priority: 'medium'
        },
        {
            text: 'Lead generation is 30% below target. Implement referral programs and improve online presence to attract more potential clients.',
            priority: 'medium'
        },
        {
            text: 'Jobs sold are 40% below target. Work on closing techniques and proposal quality to convert more leads into contracts.',
            priority: 'low'
        }
    ];

    return recommendations;
}

// Function to render recommendations
function renderRecommendations() {
    const recommendationsList = document.querySelector('.recommendations-list');
    const recommendations = generateRecommendations();

    recommendations.forEach(rec => {
        const item = document.createElement('div');
        item.className = `recommendation-item ${rec.priority}-priority`;
        item.textContent = rec.text;
        recommendationsList.appendChild(item);
    });
}

// Initialize the dashboard
function initDashboard() {
    const kpiGrid = document.getElementById('kpi-grid');

    // Create and append KPI cards
    kpiData.forEach(kpi => {
        const card = createKPICard(kpi);
        kpiGrid.appendChild(card);
    });

    // Render recommendations
    renderRecommendations();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initDashboard);