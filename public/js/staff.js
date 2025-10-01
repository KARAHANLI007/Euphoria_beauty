// Staff page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeStaff();
});

function initializeStaff() {
    loadStaff();
    setupEventListeners();
}

let staff = [];

async function loadStaff() {
    try {
        staff = await API.Staff.getAll();
        displayStaff(staff);
        updateStaffCount();
    } catch (error) {
        API.handleError(error, 'Personel yüklenirken hata oluştu');
    }
}

function displayStaff(staffToShow) {
    const tbody = document.getElementById('staffTableBody');
    if (!tbody) return;
    
    if (staffToShow.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-row">
                <td colspan="9">
                    <div class="empty-state">
                        <i class="fas fa-user-tie"></i>
                        <p>Personel bulunmuyor</p>
                        <button class="btn btn-primary" id="addFirstStaff">İlk Personeli Ekle</button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    const staffHTML = staffToShow.map(member => `
        <tr>
            <td>
                <input type="checkbox" class="row-checkbox" value="${member.id}">
            </td>
            <td>
                <div class="staff-info">
                    <div class="staff-avatar">
                        <i class="fas fa-user-tie"></i>
                    </div>
                    <div class="staff-details">
                        <div class="staff-name">${member.name} ${member.surname}</div>
                        <div class="staff-email">${member.email || ''}</div>
                    </div>
                </div>
            </td>
            <td>
                <span class="position-badge position-${member.position}">
                    ${getPositionText(member.position)}
                </span>
            </td>
            <td>${member.specialization || '-'}</td>
            <td>
                <div class="contact-info">
                    <div class="contact-phone">${member.phone}</div>
                    <div class="contact-email">${member.email || ''}</div>
                </div>
            </td>
            <td>${BeautyCenter.formatCurrency(member.salary)}</td>
            <td>${member.hireDate ? BeautyCenter.formatDate(member.hireDate) : '-'}</td>
            <td>
                <span class="status-badge status-${member.status}">
                    ${getStatusText(member.status)}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn view" onclick="viewStaff('${member.id}')" title="Görüntüle">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn edit" onclick="editStaff('${member.id}')" title="Düzenle">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteStaff('${member.id}')" title="Sil">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    
    tbody.innerHTML = staffHTML;
}

function updateStaffCount() {
    const countElement = document.getElementById('staffCount');
    if (countElement) {
        countElement.textContent = `${staff.length} personel`;
    }
}

function setupEventListeners() {
    // Add staff button
    const addBtn = document.getElementById('addStaffBtn');
    if (addBtn) {
        addBtn.addEventListener('click', () => openStaffModal());
    }
    
    // Filter button
    const filterBtn = document.getElementById('filterBtn');
    if (filterBtn) {
        filterBtn.addEventListener('click', toggleFilters);
    }
    
    // Apply filters
    const applyFiltersBtn = document.getElementById('applyFilters');
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', applyFilters);
    }
    
    // Clear filters
    const clearFiltersBtn = document.getElementById('clearFilters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearFilters);
    }
    
    // Staff form
    const staffForm = document.getElementById('staffForm');
    if (staffForm) {
        staffForm.addEventListener('submit', handleStaffSubmit);
    }
    
    // Cancel staff
    const cancelBtn = document.getElementById('cancelStaff');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => closeStaffModal());
    }
    
    // Select all checkbox
    const selectAllCheckbox = document.getElementById('selectAll');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', toggleSelectAll);
    }
    
    // Refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadStaff);
    }
    
    // Export button
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportStaff);
    }
}

function toggleFilters() {
    const filtersSection = document.getElementById('filtersSection');
    if (filtersSection) {
        filtersSection.style.display = filtersSection.style.display === 'none' ? 'block' : 'none';
    }
}

function applyFilters() {
    const positionFilter = document.getElementById('positionFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    
    let filteredStaff = [...staff];
    
    if (positionFilter) {
        filteredStaff = filteredStaff.filter(member => 
            member.position === positionFilter
        );
    }
    
    if (statusFilter) {
        filteredStaff = filteredStaff.filter(member => 
            member.status === statusFilter
        );
    }
    
    displayStaff(filteredStaff);
}

function clearFilters() {
    document.getElementById('positionFilter').value = '';
    document.getElementById('statusFilter').value = '';
    
    displayStaff(staff);
}

function openStaffModal(staffId = null) {
    const modal = document.getElementById('staffModal');
    const title = document.getElementById('staffModalTitle');
    
    if (staffId) {
        const member = staff.find(s => s.id === staffId);
        if (member) {
            title.textContent = 'Personel Düzenle';
            populateStaffForm(member);
        }
    } else {
        title.textContent = 'Yeni Personel';
        document.getElementById('staffForm').reset();
    }
    
    BeautyCenter.openModal(modal);
}

function closeStaffModal() {
    const modal = document.getElementById('staffModal');
    BeautyCenter.closeModal(modal);
}

function populateStaffForm(member) {
    document.getElementById('staffName').value = member.name;
    document.getElementById('staffSurname').value = member.surname;
    document.getElementById('staffPhone').value = member.phone;
    document.getElementById('staffEmail').value = member.email || '';
    document.getElementById('staffPosition').value = member.position;
    document.getElementById('staffSpecialization').value = member.specialization || '';
    document.getElementById('staffSalary').value = member.salary || '';
    document.getElementById('staffHireDate').value = member.hireDate || '';
    document.getElementById('staffStatus').value = member.status;
}

async function handleStaffSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const staffData = {
        name: formData.get('name'),
        surname: formData.get('surname'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        position: formData.get('position'),
        specialization: formData.get('specialization'),
        salary: parseFloat(formData.get('salary')) || 0,
        hireDate: formData.get('hireDate'),
        status: formData.get('status')
    };
    
    try {
        const staffId = document.getElementById('staffModalTitle').textContent.includes('Düzenle') 
            ? getCurrentEditingStaffId() 
            : null;
        
        if (staffId) {
            await API.Staff.update(staffId, staffData);
            API.handleSuccess('Personel başarıyla güncellendi');
        } else {
            await API.Staff.create(staffData);
            API.handleSuccess('Personel başarıyla oluşturuldu');
        }
        
        closeStaffModal();
        loadStaff();
    } catch (error) {
        API.handleError(error, 'Personel kaydedilirken hata oluştu');
    }
}

function getCurrentEditingStaffId() {
    // This would need to be implemented based on how you track the current editing staff
    // For now, we'll return null and handle it in the form submission
    return null;
}

function viewStaff(staffId) {
    const member = staff.find(s => s.id === staffId);
    if (member) {
        // Show staff details in a modal or navigate to staff detail page
        BeautyCenter.showNotification(`${member.name} ${member.surname} personel detayları görüntüleniyor`, 'info');
    }
}

function editStaff(staffId) {
    openStaffModal(staffId);
}

async function deleteStaff(staffId) {
    const member = staff.find(s => s.id === staffId);
    
    BeautyCenter.showConfirmation(
        `"${member.name} ${member.surname}" personelini silmek istediğinizden emin misiniz?`,
        async () => {
            try {
                await API.Staff.delete(staffId);
                API.handleSuccess('Personel başarıyla silindi');
                loadStaff();
            } catch (error) {
                API.handleError(error, 'Personel silinirken hata oluştu');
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

function exportStaff() {
    // Simple CSV export
    const headers = ['Ad', 'Soyad', 'Pozisyon', 'Uzmanlık', 'Telefon', 'Email', 'Maaş', 'İşe Giriş', 'Durum'];
    const csvContent = [
        headers.join(','),
        ...staff.map(member => [
            `"${member.name}"`,
            `"${member.surname}"`,
            getPositionText(member.position),
            `"${member.specialization || ''}"`,
            member.phone,
            member.email || '',
            member.salary,
            member.hireDate || '',
            getStatusText(member.status)
        ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `personel_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Helper functions
function getPositionText(position) {
    const positionMap = {
        'manager': 'Müdür',
        'therapist': 'Terapist',
        'beautician': 'Güzellik Uzmanı',
        'receptionist': 'Resepsiyonist',
        'cleaner': 'Temizlik'
    };
    return positionMap[position] || position;
}

function getStatusText(status) {
    const statusMap = {
        'active': 'Aktif',
        'inactive': 'Pasif'
    };
    return statusMap[status] || status;
}
