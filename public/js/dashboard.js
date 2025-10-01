// Dashboard specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

function initializeDashboard() {
    loadDashboardData();
    initializeCharts();
    setupEventListeners();
}

function loadDashboardData() {
    // Load today's appointments
    loadTodayAppointments();
    
    // Load recent customers
    loadRecentCustomers();
    
    // Load staff performance
    loadStaffPerformance();
    
    // Load financial data
    loadFinancialData();
}

async function loadTodayAppointments() {
    try {
        const appointments = await API.Appointments.getAll();
        const today = new Date().toDateString();
        
        const todayAppointments = appointments.filter(apt => 
            new Date(apt.date).toDateString() === today
        );
        
        displayTodayAppointments(todayAppointments);
    } catch (error) {
        API.handleError(error, 'Randevular yüklenirken hata oluştu');
    }
}

function displayTodayAppointments(appointments) {
    const container = document.getElementById('todayAppointments');
    if (!container) return;
    
    if (appointments.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-calendar-check"></i>
                <p>Bugün için randevu bulunmuyor</p>
            </div>
        `;
        return;
    }
    
    const appointmentsHTML = appointments.map(apt => `
        <div class="appointment-item">
            <div class="appointment-time">
                <i class="fas fa-clock"></i>
                ${apt.time}
            </div>
            <div class="appointment-details">
                <div class="appointment-customer">${apt.customerName || 'Müşteri'}</div>
                <div class="appointment-service">${apt.service}</div>
            </div>
            <div class="appointment-status">
                <span class="status-badge status-${apt.status}">${getStatusText(apt.status)}</span>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = appointmentsHTML;
}

async function loadRecentCustomers() {
    try {
        const customers = await API.Customers.getAll();
        const recentCustomers = customers.slice(-5).reverse();
        
        displayRecentCustomers(recentCustomers);
    } catch (error) {
        API.handleError(error, 'Müşteriler yüklenirken hata oluştu');
    }
}

function displayRecentCustomers(customers) {
    const container = document.getElementById('recentCustomers');
    if (!container) return;
    
    if (customers.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-users"></i>
                <p>Henüz müşteri kaydı yok</p>
            </div>
        `;
        return;
    }
    
    const customersHTML = customers.map(customer => `
        <div class="customer-item">
            <div class="customer-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="customer-details">
                <div class="customer-name">${customer.name} ${customer.surname}</div>
                <div class="customer-contact">${customer.phone}</div>
            </div>
            <div class="customer-date">
                ${tyCenter.formatDate(customer.createdAt)}
            </div>
        </div>
    `).join('');
    
    container.innerHTML = customersHTML;
}

async function loadStaffPerformance() {
    try {
        const staff = await API.Staff.getAll();
        const appointments = await API.Appointments.getAll();
        
        // Calculate performance metrics
        const staffPerformance = staff.map(member => {
            const memberAppointments = appointments.filter(apt => apt.staffId === member.id);
            const completedAppointments = memberAppointments.filter(apt => apt.status === 'completed');
            
            return {
                ...member,
                totalAppointments: memberAppointments.length,
                completedAppointments: completedAppointments.length,
                completionRate: memberAppointments.length > 0 ? 
                    Math.round((completedAppointments.length / memberAppointments.length) * 100) : 0
            };
        });
        
        displayStaffPerformance(staffPerformance);
    } catch (error) {
        API.handleError(error, 'Personel performansı yüklenirken hata oluştu');
    }
}

function displayStaffPerformance(staff) {
    const container = document.getElementById('staffPerformance');
    if (!container) return;
    
    if (staff.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-chart-bar"></i>
                <p>Personel performans verisi yok</p>
            </div>
        `;
        return;
    }
    
    const staffHTML = staff.map(member => `
        <div class="staff-performance-item">
            <div class="staff-info">
                <div class="staff-name">${member.name} ${member.surname}</div>
                <div class="staff-position">${getPositionText(member.position)}</div>
            </div>
            <div class="staff-metrics">
                <div class="metric">
                    <span class="metric-value">${member.totalAppointments}</span>
                    <span class="metric-label">Toplam</span>
                </div>
                <div class="metric">
                    <span class="metric-value">${member.completionRate}%</span>
                    <span class="metric-label">Tamamlanma</span>
                </div>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = staffHTML;
}

async function loadFinancialData() {
    try {
        const finances = await API.Finances.getAll();
        
        // Calculate totals
        const income = finances.filter(f => f.type === 'income').reduce((sum, f) => sum + parseFloat(f.amount), 0);
        const expense = finances.filter(f => f.type === 'expense').reduce((sum, f) => sum + parseFloat(f.amount), 0);
        const profit = income - expense;
        
        // Update overview cards
        updateFinancialOverview(income, expense, profit);
        
        // Update charts
        updateRevenueChart(finances);
        updateExpenseCategoryChart(finances);
    } catch (error) {
        API.handleError(error, 'Finansal veriler yüklenirken hata oluştu');
    }
}

function updateFinancialOverview(income, expense, profit) {
    const totalIncomeEl = document.getElementById('totalIncome');
    const totalExpenseEl = document.getElementById('totalExpense');
    const netProfitEl = document.getElementById('netProfit');
    const currentBalanceEl = document.getElementById('currentBalance');
    
    if (totalIncomeEl) totalIncomeEl.textContent = tyCenter.formatCurrency(income);
    if (totalExpenseEl) totalExpenseEl.textContent = tyCenter.formatCurrency(expense);
    if (netProfitEl) netProfitEl.textContent = tyCenter.formatCurrency(profit);
    if (currentBalanceEl) currentBalanceEl.textContent = tyCenter.formatCurrency(profit);
}

function initializeCharts() {
    // Initialize revenue chart
    initializeRevenueChart();
    
    // Initialize expense category chart
    initializeExpenseCategoryChart();
}

function initializeRevenueChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;
    
    window.revenueChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Gelir',
                data: [],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4
            }, {
                label: 'Gider',
                data: [],
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return tyCenter.formatCurrency(value);
                        }
                    }
                }
            }
        }
    });
}

function initializeExpenseCategoryChart() {
    const ctx = document.getElementById('expenseCategoryChart');
    if (!ctx) return;
    
    window.expenseCategoryChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [],
            datasets: [{
                data: [],
                backgroundColor: [
                    '#3b82f6',
                    '#10b981',
                    '#f59e0b',
                    '#ef4444',
                    '#8b5cf6',
                    '#06b6d4',
                    '#84cc16',
                    '#f97316'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                }
            }
        }
    });
}

function updateRevenueChart(finances) {
    if (!window.revenueChart) return;
    
    const period = document.getElementById('chartPeriod')?.value || '30';
    const days = parseInt(period);
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - days);
    
    // Generate labels
    const labels = [];
    const incomeData = [];
    const expenseData = [];
    
    for (let i = 0; i < days; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);
        labels.push(date.toLocaleDateString('tr-TR', { month: 'short', day: 'numeric' }));
        
        const dayIncome = finances
            .filter(f => f.type === 'income' && new Date(f.date).toDateString() === date.toDateString())
            .reduce((sum, f) => sum + parseFloat(f.amount), 0);
        
        const dayExpense = finances
            .filter(f => f.type === 'expense' && new Date(f.date).toDateString() === date.toDateString())
            .reduce((sum, f) => sum + parseFloat(f.amount), 0);
        
        incomeData.push(dayIncome);
        expenseData.push(dayExpense);
    }
    
    window.revenueChart.data.labels = labels;
    window.revenueChart.data.datasets[0].data = incomeData;
    window.revenueChart.data.datasets[1].data = expenseData;
    window.revenueChart.update();
}

function updateExpenseCategoryChart(finances) {
    if (!window.expenseCategoryChart) return;
    
    const expenses = finances.filter(f => f.type === 'expense');
    const categoryTotals = {};
    
    expenses.forEach(expense => {
        const category = expense.category || 'Diğer';
        categoryTotals[category] = (categoryTotals[category] || 0) + parseFloat(expense.amount);
    });
    
    const labels = Object.keys(categoryTotals);
    const data = Object.values(categoryTotals);
    
    window.expenseCategoryChart.data.labels = labels;
    window.expenseCategoryChart.data.datasets[0].data = data;
    window.expenseCategoryChart.update();
}

function setupEventListeners() {
    // Chart period change
    const chartPeriodSelect = document.getElementById('chartPeriod');
    if (chartPeriodSelect) {
        chartPeriodSelect.addEventListener('change', function() {
            loadFinancialData();
        });
    }
    
    // Quick action buttons
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');
    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href) {
                window.location.href = href;
            }
        });
    });
}

// Helper functions
function getStatusText(status) {
    const statusMap = {
        'scheduled': 'Planlandı',
        'confirmed': 'Onaylandı',
        'completed': 'Tamamlandı',
        'cancelled': 'İptal'
    };
    return statusMap[status] || status;
}

function getPositionText(position) {
    const positionMap = {
        'manager': 'Müdür',
        'therapist': 'Terapist',
        'tician': 'Güzellik Uzmanı',
        'receptionist': 'Resepsiyonist',
        'cleaner': 'Temizlik'
    };
    return positionMap[position] || position;
}
