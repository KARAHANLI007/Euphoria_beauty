// Customers page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeCustomers();
});

function initializeCustomers() {
    loadCustomers();
    setupEventListeners();
}

let customers = [];

async function loadCustomers() {
    try {
        customers = await API.Customers.getAll();
        displayCustomers(customers);
        updateCustomerCount();
    } catch (error) {
        API.handleError(error, 'Müşteriler yüklenirken hata oluştu');
    }
}

function displayCustomers(customersToShow) {
    const tbody = document.getElementById('customersTableBody');
    if (!tbody) return;
    
    if (customersToShow.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-row">
                <td colspan="8">
                    <div class="empty-state">
                        <i class="fas fa-users"></i>
                        <p>Müşteri bulunmuyor</p>
                        <button class="btn btn-primary" id="addFirstCustomer">İlk Müşteriyi Ekle</button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    const customersHTML = customersToShow.map(customer => `
        <tr>
            <td>
                <input type="checkbox" class="row-checkbox" value="${customer.id}">
            </td>
            <td>
                <div class="customer-info">
                    <div class="customer-avatar">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="customer-details">
                        <div class="customer-name">${customer.name} ${customer.surname}</div>
                        <div class="customer-email">${customer.email || ''}</div>
                    </div>
                </div>
            </td>
            <td>
                <div class="contact-info">
                    <div class="contact-phone">${customer.phone}</div>
                    <div class="contact-email">${customer.email || ''}</div>
                </div>
            </td>
            <td>${customer.birthDate ? BeautyCenter.formatDate(customer.birthDate) : '-'}</td>
            <td>
                <span class="gender-badge gender-${customer.gender || 'unknown'}">
                    ${getGenderText(customer.gender)}
                </span>
            </td>
            <td>
                <span class="appointment-count">0</span>
            </td>
            <td>${BeautyCenter.formatDate(customer.createdAt)}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn view" onclick="viewCustomer('${customer.id}')" title="Görüntüle">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn edit" onclick="editCustomer('${customer.id}')" title="Düzenle">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteCustomer('${customer.id}')" title="Sil">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    
    tbody.innerHTML = customersHTML;
}

function updateCustomerCount() {
    const countElement = document.getElementById('customerCount');
    if (countElement) {
        countElement.textContent = `${customers.length} müşteri`;
    }
}

function setupEventListeners() {
    // Add customer button
    const addBtn = document.getElementById('addCustomerBtn');
    if (addBtn) {
        addBtn.addEventListener('click', () => openCustomerModal());
    }
    
    // Search button
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', toggleSearch);
    }
    
    // Apply search
    const applySearchBtn = document.getElementById('applySearch');
    if (applySearchBtn) {
        applySearchBtn.addEventListener('click', applySearch);
    }
    
    // Clear search
    const clearSearchBtn = document.getElementById('clearSearch');
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', clearSearch);
    }
    
    // Customer form
    const customerForm = document.getElementById('customerForm');
    if (customerForm) {
        customerForm.addEventListener('submit', handleCustomerSubmit);
    }
    
    // Cancel customer
    const cancelBtn = document.getElementById('cancelCustomer');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => closeCustomerModal());
    }
    
    // Select all checkbox
    const selectAllCheckbox = document.getElementById('selectAll');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', toggleSelectAll);
    }
    
    // Refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadCustomers);
    }
    
    // Export button
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportCustomers);
    }
    
    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', BeautyCenter.debounce(applySearch, 300));
    }
}

function toggleSearch() {
    const searchSection = document.getElementById('searchSection');
    if (searchSection) {
        searchSection.style.display = searchSection.style.display === 'none' ? 'block' : 'none';
    }
}

function applySearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const genderFilter = document.getElementById('genderFilter').value;
    
    let filteredCustomers = [...customers];
    
    if (searchTerm) {
        filteredCustomers = filteredCustomers.filter(customer => 
            customer.name.toLowerCase().includes(searchTerm) ||
            customer.surname.toLowerCase().includes(searchTerm) ||
            customer.phone.includes(searchTerm) ||
            (customer.email && customer.email.toLowerCase().includes(searchTerm))
        );
    }
    
    if (genderFilter) {
        filteredCustomers = filteredCustomers.filter(customer => 
            customer.gender === genderFilter
        );
    }
    
    displayCustomers(filteredCustomers);
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    document.getElementById('genderFilter').value = '';
    
    displayCustomers(customers);
}

function openCustomerModal(customerId = null) {
    const modal = document.getElementById('customerModal');
    const title = document.getElementById('customerModalTitle');
    
    if (customerId) {
        const customer = customers.find(c => c.id === customerId);
        if (customer) {
            title.textContent = 'Müşteri Düzenle';
            populateCustomerForm(customer);
        }
    } else {
        title.textContent = 'Yeni Müşteri';
        document.getElementById('customerForm').reset();
    }
    
    BeautyCenter.openModal(modal);
}

function closeCustomerModal() {
    const modal = document.getElementById('customerModal');
    BeautyCenter.closeModal(modal);
}

function populateCustomerForm(customer) {
    document.getElementById('customerName').value = customer.name;
    document.getElementById('customerSurname').value = customer.surname;
    document.getElementById('customerPhone').value = customer.phone;
    document.getElementById('customerEmail').value = customer.email || '';
    document.getElementById('customerBirthDate').value = customer.birthDate || '';
    document.getElementById('customerGender').value = customer.gender || '';
    document.getElementById('customerAddress').value = customer.address || '';
    document.getElementById('customerNotes').value = customer.notes || '';
}

async function handleCustomerSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const customerData = {
        name: formData.get('name'),
        surname: formData.get('surname'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        birthDate: formData.get('birthDate'),
        gender: formData.get('gender'),
        address: formData.get('address'),
        notes: formData.get('notes')
    };
    
    try {
        const customerId = document.getElementById('customerModalTitle').textContent.includes('Düzenle') 
            ? getCurrentEditingCustomerId() 
            : null;
        
        if (customerId) {
            await API.Customers.update(customerId, customerData);
            API.handleSuccess('Müşteri başarıyla güncellendi');
        } else {
            await API.Customers.create(customerData);
            API.handleSuccess('Müşteri başarıyla oluşturuldu');
        }
        
        closeCustomerModal();
        loadCustomers();
    } catch (error) {
        API.handleError(error, 'Müşteri kaydedilirken hata oluştu');
    }
}

function getCurrentEditingCustomerId() {
    // This would need to be implemented based on how you track the current editing customer
    // For now, we'll return null and handle it in the form submission
    return null;
}

function viewCustomer(customerId) {
    const customer = customers.find(c => c.id === customerId);
    if (customer) {
        // Show customer details in a modal or navigate to customer detail page
        BeautyCenter.showNotification(`${customer.name} ${customer.surname} müşteri detayları görüntüleniyor`, 'info');
    }
}

function editCustomer(customerId) {
    openCustomerModal(customerId);
}

async function deleteCustomer(customerId) {
    const customer = customers.find(c => c.id === customerId);
    
    BeautyCenter.showConfirmation(
        `"${customer.name} ${customer.surname}" müşterisini silmek istediğinizden emin misiniz?`,
        async () => {
            try {
                await API.Customers.delete(customerId);
                API.handleSuccess('Müşteri başarıyla silindi');
                loadCustomers();
            } catch (error) {
                API.handleError(error, 'Müşteri silinirken hata oluştu');
            }
        }
    );
}

function toggleSelectAll() {
    const selectAllCheckbox = document.getElementById('selectAll');
    const rowCheckboxes = document.querySelectorAll('.row-checkbox');
    
    rowCheckboxes.forEach(checkbox => {
        checkbox.checked = selectAllCheckbox.checked;
    });
}

function exportCustomers() {
    // Simple CSV export
    const headers = ['Ad', 'Soyad', 'Telefon', 'Email', 'Doğum Tarihi', 'Cinsiyet', 'Adres', 'Kayıt Tarihi'];
    const csvContent = [
        headers.join(','),
        ...customers.map(customer => [
            `"${customer.name}"`,
            `"${customer.surname}"`,
            customer.phone,
            customer.email || '',
            customer.birthDate || '',
            getGenderText(customer.gender),
            `"${customer.address || ''}"`,
            BeautyCenter.formatDate(customer.createdAt)
        ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `musteriler_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Helper functions
function getGenderText(gender) {
    const genderMap = {
        'male': 'Erkek',
        'female': 'Kadın',
        'unknown': 'Belirtilmemiş'
    };
    return genderMap[gender] || 'Belirtilmemiş';
}
