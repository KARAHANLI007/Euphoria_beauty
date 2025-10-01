// Settings page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeSettings();
});

function initializeSettings() {
    setupEventListeners();
    loadSettings();
}

function setupEventListeners() {
    // Tab switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            switchTab(this.dataset.tab);
        });
    });
    
    // Form submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit);
    });
    
    // Backup actions
    const createBackupBtn = document.getElementById('createBackup');
    if (createBackupBtn) {
        createBackupBtn.addEventListener('click', createBackup);
    }
    
    const restoreBackupBtn = document.getElementById('restoreBackup');
    if (restoreBackupBtn) {
        restoreBackupBtn.addEventListener('click', restoreBackup);
    }
}

function switchTab(tabName) {
    // Remove active class from all tabs and contents
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to selected tab and content
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

function loadSettings() {
    // Load general settings
    loadGeneralSettings();
    
    // Load business settings
    loadBusinessSettings();
    
    // Load notification settings
    loadNotificationSettings();
    
    // Load security settings
    loadSecuritySettings();
    
    // Load backup settings
    loadBackupSettings();
}

function loadGeneralSettings() {
    // Load from localStorage or API
    const settings = JSON.parse(localStorage.getItem('generalSettings') || '{}');
    
    document.getElementById('siteName').value = settings.siteName || 'BeautyCenter Admin';
    document.getElementById('timezone').value = settings.timezone || 'Europe/Istanbul';
    document.getElementById('dateFormat').value = settings.dateFormat || 'DD/MM/YYYY';
    document.getElementById('timeFormat').value = settings.timeFormat || '24';
    document.getElementById('language').value = settings.language || 'tr';
}

function loadBusinessSettings() {
    const settings = JSON.parse(localStorage.getItem('businessSettings') || '{}');
    
    document.getElementById('businessName').value = settings.businessName || 'BeautyCenter Güzellik Merkezi';
    document.getElementById('businessPhone').value = settings.businessPhone || '';
    document.getElementById('businessEmail').value = settings.businessEmail || '';
    document.getElementById('businessWebsite').value = settings.businessWebsite || '';
    document.getElementById('businessAddress').value = settings.businessAddress || '';
    document.getElementById('businessTaxNumber').value = settings.businessTaxNumber || '';
    document.getElementById('businessCurrency').value = settings.businessCurrency || 'TRY';
}

function loadNotificationSettings() {
    const settings = JSON.parse(localStorage.getItem('notificationSettings') || '{}');
    
    document.querySelector('input[name="emailAppointments"]').checked = settings.emailAppointments !== false;
    document.querySelector('input[name="emailReminders"]').checked = settings.emailReminders !== false;
    document.querySelector('input[name="emailReports"]').checked = settings.emailReports || false;
    document.querySelector('input[name="systemUpdates"]').checked = settings.systemUpdates !== false;
    document.querySelector('input[name="securityAlerts"]').checked = settings.securityAlerts !== false;
    document.querySelector('input[name="backupReminders"]').checked = settings.backupReminders || false;
}

function loadSecuritySettings() {
    const settings = JSON.parse(localStorage.getItem('securitySettings') || '{}');
    
    document.getElementById('sessionTimeout').value = settings.sessionTimeout || 60;
    document.querySelector('input[name="twoFactorAuth"]').checked = settings.twoFactorAuth || false;
    document.querySelector('input[name="loginNotifications"]').checked = settings.loginNotifications !== false;
}

function loadBackupSettings() {
    const settings = JSON.parse(localStorage.getItem('backupSettings') || '{}');
    
    document.getElementById('backupFrequency').value = settings.backupFrequency || 'weekly';
    document.getElementById('backupTime').value = settings.backupTime || '02:00';
    document.querySelector('input[name="autoBackup"]').checked = settings.autoBackup !== false;
    
    loadBackupHistory();
}

function loadBackupHistory() {
    const backupList = document.getElementById('backupList');
    const backups = JSON.parse(localStorage.getItem('backupHistory') || '[]');
    
    if (backups.length === 0) {
        backupList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-database"></i>
                <p>Henüz yedekleme yapılmamış</p>
            </div>
        `;
        return;
    }
    
    const backupHTML = backups.map(backup => `
        <div class="backup-item">
            <div class="backup-info">
                <div class="backup-name">Yedekleme ${backup.id}</div>
                <div class="backup-date">${BeautyCenter.formatDate(backup.date)}</div>
            </div>
            <div class="backup-actions">
                <button class="btn btn-sm btn-secondary" onclick="downloadBackup('${backup.id}')">
                    <i class="fas fa-download"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteBackup('${backup.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    backupList.innerHTML = backupHTML;
}

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const formId = e.target.id;
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    try {
        switch (formId) {
            case 'generalSettingsForm':
                await saveGeneralSettings(data);
                break;
            case 'businessSettingsForm':
                await saveBusinessSettings(data);
                break;
            case 'notificationSettingsForm':
                await saveNotificationSettings(data);
                break;
            case 'securitySettingsForm':
                await saveSecuritySettings(data);
                break;
            case 'backupScheduleForm':
                await saveBackupSettings(data);
                break;
        }
        
        API.handleSuccess('Ayarlar başarıyla kaydedildi');
    } catch (error) {
        API.handleError(error, 'Ayarlar kaydedilirken hata oluştu');
    }
}

async function saveGeneralSettings(data) {
    localStorage.setItem('generalSettings', JSON.stringify(data));
    // Here you would typically send to API
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
}

async function saveBusinessSettings(data) {
    localStorage.setItem('businessSettings', JSON.stringify(data));
    await new Promise(resolve => setTimeout(resolve, 500));
}

async function saveNotificationSettings(data) {
    localStorage.setItem('notificationSettings', JSON.stringify(data));
    await new Promise(resolve => setTimeout(resolve, 500));
}

async function saveSecuritySettings(data) {
    localStorage.setItem('securitySettings', JSON.stringify(data));
    await new Promise(resolve => setTimeout(resolve, 500));
}

async function saveBackupSettings(data) {
    localStorage.setItem('backupSettings', JSON.stringify(data));
    await new Promise(resolve => setTimeout(resolve, 500));
}

async function createBackup() {
    try {
        BeautyCenter.showLoading(document.getElementById('createBackup'));
        
        // Simulate backup creation
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const backup = {
            id: Date.now(),
            date: new Date().toISOString(),
            size: '2.5 MB',
            type: 'manual'
        };
        
        const backups = JSON.parse(localStorage.getItem('backupHistory') || '[]');
        backups.unshift(backup);
        localStorage.setItem('backupHistory', JSON.stringify(backups));
        
        loadBackupHistory();
        API.handleSuccess('Yedekleme başarıyla oluşturuldu');
    } catch (error) {
        API.handleError(error, 'Yedekleme oluşturulurken hata oluştu');
    } finally {
        BeautyCenter.hideLoading(document.getElementById('createBackup'), '<i class="fas fa-download"></i> Manuel Yedekleme Oluştur');
    }
}

async function restoreBackup() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = async function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        try {
            const text = await file.text();
            const backupData = JSON.parse(text);
            
            // Validate backup data
            if (!backupData.appointments || !backupData.customers) {
                throw new Error('Geçersiz yedekleme dosyası');
            }
            
            // Restore data (in a real app, this would be done via API)
            localStorage.setItem('appointments', JSON.stringify(backupData.appointments));
            localStorage.setItem('customers', JSON.stringify(backupData.customers));
            localStorage.setItem('staff', JSON.stringify(backupData.staff));
            localStorage.setItem('products', JSON.stringify(backupData.products));
            localStorage.setItem('finances', JSON.stringify(backupData.finances));
            
            API.handleSuccess('Yedekleme başarıyla geri yüklendi');
        } catch (error) {
            API.handleError(error, 'Yedekleme geri yüklenirken hata oluştu');
        }
    };
    
    input.click();
}

function downloadBackup(backupId) {
    const backups = JSON.parse(localStorage.getItem('backupHistory') || '[]');
    const backup = backups.find(b => b.id == backupId);
    
    if (!backup) {
        API.handleError(new Error('Yedekleme bulunamadı'), 'Yedekleme indirilemedi');
        return;
    }
    
    // Create backup data
    const backupData = {
        appointments: JSON.parse(localStorage.getItem('appointments') || '[]'),
        customers: JSON.parse(localStorage.getItem('customers') || '[]'),
        staff: JSON.parse(localStorage.getItem('staff') || '[]'),
        products: JSON.parse(localStorage.getItem('products') || '[]'),
        finances: JSON.parse(localStorage.getItem('finances') || '[]'),
        settings: {
            general: JSON.parse(localStorage.getItem('generalSettings') || '{}'),
            business: JSON.parse(localStorage.getItem('businessSettings') || '{}'),
            notifications: JSON.parse(localStorage.getItem('notificationSettings') || '{}'),
            security: JSON.parse(localStorage.getItem('securitySettings') || '{}'),
            backup: JSON.parse(localStorage.getItem('backupSettings') || '{}')
        },
        metadata: {
            created: backup.date,
            version: '1.0.0'
        }
    };
    
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `beautycenter_backup_${backupId}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

function deleteBackup(backupId) {
    BeautyCenter.showConfirmation(
        'Bu yedeklemeyi silmek istediğinizden emin misiniz?',
        () => {
            const backups = JSON.parse(localStorage.getItem('backupHistory') || '[]');
            const filteredBackups = backups.filter(b => b.id != backupId);
            localStorage.setItem('backupHistory', JSON.stringify(filteredBackups));
            loadBackupHistory();
            API.handleSuccess('Yedekleme silindi');
        }
    );
}
