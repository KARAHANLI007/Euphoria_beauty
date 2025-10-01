// Finances page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeFinances();
});

function initializeFinances() {
    loadFinances();
    setupEventListeners();
    initializeCharts();
}

let finances = [];

async function loadFinances() {
    try {
        finances = await API.Finances.getAll();
        displayTransactions(finances);
        updateTransactionCount();
        updateFinancialOverview();
        updateCharts();
    } catch (error) {
        API.handleError(error, 'Finansal veriler yüklenirken hata oluştu');
    }
}

function displayTransactions(transactionsToShow) {
    const tbody = document.getElementById('transactionsTableBody');
    if (!tbody) return;
    
    if (transactionsToShow.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-row">
                <td colspan="6">
                    <div class="empty-state">
                        <i class="fas fa-chart-line"></i>
                        <p>İşlem bulunmuyor</p>
                        <button class="btn btn-primary" id="addFirstTransaction">İlk İşlemi Ekle</button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    const transactionsHTML = transactionsToShow.map(transaction => `
        <tr>
            <td>${BeautyCenter.formatDate(transaction.date)}</td>
            <td>${transaction.description || '-'}</td>
            <td>
                <span class="category-badge category-${transaction.category}">
                    ${getCategoryText(transaction.category)}
                </span>
            </td>
            <td>
                <span class="type-badge type-${transaction.type}">
                    ${getTypeText(transaction.type)}
                </span>
            </td>
            <td class="amount ${transaction.type}">
                ${transaction.type === 'expense' ? '-' : '+'}${BeautyCenter.formatCurrency(transaction.amount)}
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit" onclick="editTransaction('${transaction.id}')" title="Düzenle">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteTransaction('${transaction.id}')" title="Sil">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    
    tbody.innerHTML = transactionsHTML;
}

function updateTransactionCount() {
    const countElement = document.getElementById('transactionCount');
    if (countElement) {
        countElement.textContent = `${finances.length} işlem`;
    }
}

function updateFinancialOverview() {
    const income = finances.filter(f => f.type === 'income').reduce((sum, f) => sum + parseFloat(f.amount), 0);
    const expense = finances.filter(f => f.type === 'expense').reduce((sum, f) => sum + parseFloat(f.amount), 0);
    const profit = income - expense;
    
    const totalIncomeEl = document.getElementById('totalIncome');
    const totalExpenseEl = document.getElementById('totalExpense');
    const netProfitEl = document.getElementById('netProfit');
    const currentBalanceEl = document.getElementById('currentBalance');
    
    if (totalIncomeEl) totalIncomeEl.textContent = BeautyCenter.formatCurrency(income);
    if (totalExpenseEl) totalExpenseEl.textContent = BeautyCenter.formatCurrency(expense);
    if (netProfitEl) netProfitEl.textContent = BeautyCenter.formatCurrency(profit);
    if (currentBalanceEl) currentBalanceEl.textContent = BeautyCenter.formatCurrency(profit);
}

function setupEventListeners() {
    // Add transaction button
    const addBtn = document.getElementById('addTransactionBtn');
    if (addBtn) {
        addBtn.addEventListener('click', () => openTransactionModal());
    }
    
    // Filter button
    const filterBtn = document.getElementById('filterBtn');
    if (filterBtn) {
        filterBtn.addEventListener('click', toggleFilters);
    }
    
    // Transaction form
    const transactionForm = document.getElementById('transactionForm');
    if (transactionForm) {
        transactionForm.addEventListener('submit', handleTransactionSubmit);
    }
    
    // Cancel transaction
    const cancelBtn = document.getElementById('cancelTransaction');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => closeTransactionModal());
    }
    
    // Refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadFinances);
    }
    
    // Export button
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportTransactions);
    }
    
    // Chart period change
    const chartPeriodSelect = document.getElementById('chartPeriod');
    if (chartPeriodSelect) {
        chartPeriodSelect.addEventListener('change', updateCharts);
    }
}

function toggleFilters() {
    const filtersSection = document.getElementById('filtersSection');
    if (filtersSection) {
        filtersSection.style.display = filtersSection.style.display === 'none' ? 'block' : 'none';
    }
}

function openTransactionModal(transactionId = null) {
    const modal = document.getElementById('transactionModal');
    const title = document.getElementById('transactionModalTitle');
    
    if (transactionId) {
        const transaction = finances.find(t => t.id === transactionId);
        if (transaction) {
            title.textContent = 'İşlem Düzenle';
            populateTransactionForm(transaction);
        }
    } else {
        title.textContent = 'Yeni İşlem';
        document.getElementById('transactionForm').reset();
    }
    
    BeautyCenter.openModal(modal);
}

function closeTransactionModal() {
    const modal = document.getElementById('transactionModal');
    BeautyCenter.closeModal(modal);
}

function populateTransactionForm(transaction) {
    document.getElementById('transactionType').value = transaction.type;
    document.getElementById('transactionCategory').value = transaction.category;
    document.getElementById('transactionAmount').value = transaction.amount;
    document.getElementById('transactionDate').value = transaction.date;
    document.getElementById('transactionDescription').value = transaction.description || '';
}

async function handleTransactionSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const transactionData = {
        type: formData.get('type'),
        category: formData.get('category'),
        amount: parseFloat(formData.get('amount')) || 0,
        date: formData.get('date'),
        description: formData.get('description')
    };
    
    try {
        const transactionId = document.getElementById('transactionModalTitle').textContent.includes('Düzenle') 
            ? getCurrentEditingTransactionId() 
            : null;
        
        if (transactionId) {
            await API.Finances.update(transactionId, transactionData);
            API.handleSuccess('İşlem başarıyla güncellendi');
        } else {
            await API.Finances.create(transactionData);
            API.handleSuccess('İşlem başarıyla oluşturuldu');
        }
        
        closeTransactionModal();
        loadFinances();
    } catch (error) {
        API.handleError(error, 'İşlem kaydedilirken hata oluştu');
    }
}

function getCurrentEditingTransactionId() {
    // This would need to be implemented based on how you track the current editing transaction
    // For now, we'll return null and handle it in the form submission
    return null;
}

function editTransaction(transactionId) {
    openTransactionModal(transactionId);
}

async function deleteTransaction(transactionId) {
    const transaction = finances.find(t => t.id === transactionId);
    
    BeautyCenter.showConfirmation(
        `"${transaction.description || 'Bu'}" işlemini silmek istediğinizden emin misiniz?`,
        async () => {
            try {
                await API.Finances.delete(transactionId);
                API.handleSuccess('İşlem başarıyla silindi');
                loadFinances();
            } catch (error) {
                API.handleError(error, 'İşlem silinirken hata oluştu');
            }
        }
    );
}

function exportTransactions() {
    // Simple CSV export
    const headers = ['Tarih', 'Açıklama', 'Kategori', 'Tür', 'Tutar'];
    const csvContent = [
        headers.join(','),
        ...finances.map(transaction => [
            transaction.date,
            `"${transaction.description || ''}"`,
            getCategoryText(transaction.category),
            getTypeText(transaction.type),
            transaction.amount
        ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `finans_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function initializeCharts() {
    // Initialize income-expense chart
    initializeIncomeExpenseChart();
    
    // Initialize expense category chart
    initializeExpenseCategoryChart();
}

function initializeIncomeExpenseChart() {
    const ctx = document.getElementById('incomeExpenseChart');
    if (!ctx) return;
    
    window.incomeExpenseChart = new Chart(ctx, {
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
                            return BeautyCenter.formatCurrency(value);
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

function updateCharts() {
    updateIncomeExpenseChart();
    updateExpenseCategoryChart();
}

function updateIncomeExpenseChart() {
    if (!window.incomeExpenseChart) return;
    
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
    
    window.incomeExpenseChart.data.labels = labels;
    window.incomeExpenseChart.data.datasets[0].data = incomeData;
    window.incomeExpenseChart.data.datasets[1].data = expenseData;
    window.incomeExpenseChart.update();
}

function updateExpenseCategoryChart() {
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

// Helper functions
function getCategoryText(category) {
    const categoryMap = {
        'appointments': 'Randevular',
        'products': 'Ürün Satışı',
        'rent': 'Kira',
        'utilities': 'Faturalar',
        'supplies': 'Sarf Malzemeleri',
        'salary': 'Maaşlar',
        'marketing': 'Pazarlama',
        'other': 'Diğer'
    };
    return categoryMap[category] || category;
}

function getTypeText(type) {
    const typeMap = {
        'income': 'Gelir',
        'expense': 'Gider'
    };
    return typeMap[type] || type;
}
