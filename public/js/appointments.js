// Appointments page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeAppointments();
});

function initializeAppointments() {
    loadAppointments();
    setupEventListeners();
    loadCustomersAndStaff();
}

let appointments = [];
let customers = [];
let staff = [];

async function loadAppointments() {
    try {
        appointments = await API.Appointments.getAll();
        displayAppointments(appointments);
        updateAppointmentCount();
    } catch (error) {
        API.handleError(error, 'Randevular yüklenirken hata oluştu');
    }
}

async function loadCustomersAndStaff() {
    try {
        const [customersData, staffData] = await Promise.all([
            API.Customers.getAll(),
            API.Staff.getAll()
        ]);
        
        customers = customersData;
        staff = staffData;
        
        populateSelects();
    } catch (error) {
        API.handleError(error, 'Veriler yüklenirken hata oluştu');
    }
}

function populateSelects() {
    // Populate customer select
    const customerSelect = document.getElementById('appointmentCustomer');
    if (customerSelect) {
        customerSelect.innerHTML = '<option value="">Müşteri seçin</option>' +
            customers.map(customer => 
                `<option value="${customer.id}">${customer.name} ${customer.surname}</option>`
            ).join('');
    }
    
    // Populate staff select
    const staffSelect = document.getElementById('appointmentStaff');
    if (staffSelect) {
        staffSelect.innerHTML = '<option value="">Personel seçin</option>' +
            staff.map(member => 
                `<option value="${member.id}">${member.name} ${member.surname}</option>`
            ).join('');
    }
    
    // Populate staff filter
    const staffFilter = document.getElementById('staffFilter');
    if (staffFilter) {
        staffFilter.innerHTML = '<option value="">Tümü</option>' +
            staff.map(member => 
                `<option value="${member.id}">${member.name} ${member.surname}</option>`
            ).join('');
    }
}

function displayAppointments(appointmentsToShow) {
    const tbody = document.getElementById('appointmentsTableBody');
    if (!tbody) return;
    
    if (appointmentsToShow.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-row">
                <td colspan="9">
                    <div class="empty-state">
                        <i class="fas fa-calendar-alt"></i>
                        <p>Randevu bulunmuyor</p>
                        <button class="btn btn-primary" id="addFirstAppointment">İlk Randevuyu Ekle</button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    const appointmentsHTML = appointmentsToShow.map(appointment => {
        const customer = customers.find(c => c.id === appointment.customerId);
        const staffMember = staff.find(s => s.id === appointment.staffId);
        
        return `
            <tr>
                <td>
                    <input type="checkbox" class="row-checkbox" value="${appointment.id}">
                </td>
                <td>
                    <div class="customer-info">
                        <div class="customer-name">${customer ? customer.name + ' ' + customer.surname : 'Bilinmeyen'}</div>
                        <div class="customer-phone">${customer ? customer.phone : ''}</div>
                    </div>
                </td>
                <td>
                    <div class="staff-info">
                        <div class="staff-name">${staffMember ? staffMember.name + ' ' + staffMember.surname : 'Bilinmeyen'}</div>
                        <div class="staff-position">${staffMember ? getPositionText(staffMember.position) : ''}</div>
                    </div>
                </td>
                <td>${BeautyCenter.formatDate(appointment.date)}</td>
                <td>${appointment.time}</td>
                <td>${appointment.service}</td>
                <td>
                    <span class="status-badge status-${appointment.status}">${getStatusText(appointment.status)}</span>
                </td>
                <td>${BeautyCenter.formatCurrency(appointment.price)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="editAppointment('${appointment.id}')" title="Düzenle">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="deleteAppointment('${appointment.id}')" title="Sil">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
    
    tbody.innerHTML = appointmentsHTML;
}

function updateAppointmentCount() {
    const countElement = document.getElementById('appointmentCount');
    if (countElement) {
        countElement.textContent = `${appointments.length} randevu`;
    }
}

function setupEventListeners() {
    // Add appointment button
    const addBtn = document.getElementById('addAppointmentBtn');
    if (addBtn) {
        addBtn.addEventListener('click', () => openAppointmentModal());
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
    
    // Appointment form
    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', handleAppointmentSubmit);
    }
    
    // Cancel appointment
    const cancelBtn = document.getElementById('cancelAppointment');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => closeAppointmentModal());
    }
    
    // Select all checkbox
    const selectAllCheckbox = document.getElementById('selectAll');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', toggleSelectAll);
    }
    
    // Refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadAppointments);
    }
    
    // Export button
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportAppointments);
    }
}

function toggleFilters() {
    const filtersSection = document.getElementById('filtersSection');
    if (filtersSection) {
        filtersSection.style.display = filtersSection.style.display === 'none' ? 'block' : 'none';
    }
}

function applyFilters() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const statusFilter = document.getElementById('statusFilter').value;
    const staffFilter = document.getElementById('staffFilter').value;
    
    let filteredAppointments = [...appointments];
    
    if (startDate) {
        filteredAppointments = filteredAppointments.filter(apt => 
            new Date(apt.date) >= new Date(startDate)
        );
    }
    
    if (endDate) {
        filteredAppointments = filteredAppointments.filter(apt => 
            new Date(apt.date) <= new Date(endDate)
        );
    }
    
    if (statusFilter) {
        filteredAppointments = filteredAppointments.filter(apt => 
            apt.status === statusFilter
        );
    }
    
    if (staffFilter) {
        filteredAppointments = filteredAppointments.filter(apt => 
            apt.staffId === staffFilter
        );
    }
    
    displayAppointments(filteredAppointments);
}

function clearFilters() {
    document.getElementById('startDate').value = '';
    document.getElementById('endDate').value = '';
    document.getElementById('statusFilter').value = '';
    document.getElementById('staffFilter').value = '';
    
    displayAppointments(appointments);
}

function openAppointmentModal(appointmentId = null) {
    const modal = document.getElementById('appointmentModal');
    const title = document.getElementById('appointmentModalTitle');
    
    if (appointmentId) {
        const appointment = appointments.find(apt => apt.id === appointmentId);
        if (appointment) {
            title.textContent = 'Randevu Düzenle';
            populateAppointmentForm(appointment);
        }
    } else {
        title.textContent = 'Yeni Randevu';
        document.getElementById('appointmentForm').reset();
    }
    
    BeautyCenter.openModal(modal);
}

function closeAppointmentModal() {
    const modal = document.getElementById('appointmentModal');
    BeautyCenter.closeModal(modal);
}

function populateAppointmentForm(appointment) {
    document.getElementById('appointmentCustomer').value = appointment.customerId;
    document.getElementById('appointmentStaff').value = appointment.staffId;
    document.getElementById('appointmentDate').value = appointment.date;
    document.getElementById('appointmentTime').value = appointment.time;
    document.getElementById('appointmentDuration').value = appointment.duration;
    document.getElementById('appointmentService').value = appointment.service;
    document.getElementById('appointmentPrice').value = appointment.price;
    document.getElementById('appointmentStatus').value = appointment.status;
    document.getElementById('appointmentNotes').value = appointment.notes;
}

async function handleAppointmentSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const appointmentData = {
        customerId: formData.get('customerId'),
        staffId: formData.get('staffId'),
        date: formData.get('date'),
        time: formData.get('time'),
        duration: formData.get('duration'),
        service: formData.get('service'),
        price: formData.get('price'),
        status: formData.get('status'),
        notes: formData.get('notes')
    };
    
    try {
        const appointmentId = document.getElementById('appointmentModalTitle').textContent.includes('Düzenle') 
            ? getCurrentEditingAppointmentId() 
            : null;
        
        if (appointmentId) {
            await API.Appointments.update(appointmentId, appointmentData);
            API.handleSuccess('Randevu başarıyla güncellendi');
        } else {
            await API.Appointments.create(appointmentData);
            API.handleSuccess('Randevu başarıyla oluşturuldu');
        }
        
        closeAppointmentModal();
        loadAppointments();
    } catch (error) {
        API.handleError(error, 'Randevu kaydedilirken hata oluştu');
    }
}

function getCurrentEditingAppointmentId() {
    // This would need to be implemented based on how you track the current editing appointment
    // For now, we'll return null and handle it in the form submission
    return null;
}

function editAppointment(appointmentId) {
    openAppointmentModal(appointmentId);
}

async function deleteAppointment(appointmentId) {
    const appointment = appointments.find(apt => apt.id === appointmentId);
    const customer = customers.find(c => c.id === appointment?.customerId);
    
    BeautyCenter.showConfirmation(
        `"${customer ? customer.name + ' ' + customer.surname : 'Bu'}" müşterisinin randevusunu silmek istediğinizden emin misiniz?`,
        async () => {
            try {
                await API.Appointments.delete(appointmentId);
                API.handleSuccess('Randevu başarıyla silindi');
                loadAppointments();
            } catch (error) {
                API.handleError(error, 'Randevu silinirken hata oluştu');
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

function exportAppointments() {
    // Simple CSV export
    const headers = ['Müşteri', 'Personel', 'Tarih', 'Saat', 'Hizmet', 'Durum', 'Fiyat'];
    const csvContent = [
        headers.join(','),
        ...appointments.map(apt => {
            const customer = customers.find(c => c.id === apt.customerId);
            const staffMember = staff.find(s => s.id === apt.staffId);
            
            return [
                customer ? `"${customer.name} ${customer.surname}"` : '',
                staffMember ? `"${staffMember.name} ${staffMember.surname}"` : '',
                apt.date,
                apt.time,
                `"${apt.service}"`,
                getStatusText(apt.status),
                apt.price
            ].join(',');
        })
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `randevular_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
        'beautician': 'Güzellik Uzmanı',
        'receptionist': 'Resepsiyonist',
        'cleaner': 'Temizlik'
    };
    return positionMap[position] || position;
}
