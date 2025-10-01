// Inventory Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Get current page from URL to determine active tab
    const currentPath = window.location.pathname;
    
    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Add active class to current tab based on URL
    let activeTab = null;
    
    if (currentPath.includes('/products')) {
        activeTab = document.querySelector('[data-tab="products"]');
    } else if (currentPath.includes('/services')) {
        activeTab = document.querySelector('[data-tab="services"]');
    } else if (currentPath.includes('/treatments')) {
        activeTab = document.querySelector('[data-tab="treatments"]');
    } else if (currentPath.includes('/packages')) {
        activeTab = document.querySelector('[data-tab="packages"]');
    } else if (currentPath.includes('/inventory')) {
        activeTab = document.querySelector('[data-tab="inventory"]');
    } else if (currentPath.includes('/promotions')) {
        activeTab = document.querySelector('[data-tab="promotions"]');
    }
    
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    // Modal functionality
    const inventoryModal = document.getElementById('inventoryModal');
    const addInventoryBtn = document.getElementById('addInventoryBtn');
    const addFirstInventoryBtn = document.getElementById('addFirstInventory');
    const modalClose = document.querySelector('#inventoryModal .modal-close');
    const cancelInventoryBtn = document.getElementById('cancelInventory');
    const inventoryForm = document.getElementById('inventoryForm');
    
    // Open modal functions
    function openInventoryModal() {
        if (inventoryModal) {
            inventoryModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    }
    
    // Close modal functions
    function closeInventoryModal() {
        if (inventoryModal) {
            inventoryModal.classList.remove('show');
            document.body.style.overflow = 'auto';
            inventoryForm.reset();
        }
    }
    
    // Event listeners
    if (addInventoryBtn) {
        addInventoryBtn.addEventListener('click', openInventoryModal);
    }
    
    if (addFirstInventoryBtn) {
        addFirstInventoryBtn.addEventListener('click', openInventoryModal);
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', closeInventoryModal);
    }
    
    if (cancelInventoryBtn) {
        cancelInventoryBtn.addEventListener('click', closeInventoryModal);
    }
    
    // Close modal when clicking outside
    if (inventoryModal) {
        inventoryModal.addEventListener('click', function(e) {
            if (e.target === inventoryModal) {
                closeInventoryModal();
            }
        });
    }
    
    // Form submission
    if (inventoryForm) {
        inventoryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would handle the form submission
            console.log('Inventory form submitted');
            closeInventoryModal();
        });
    }
    
    // Filter functionality
    const filterBtn = document.getElementById('filterBtn');
    const filtersSection = document.getElementById('filtersSection');
    
    if (filterBtn && filtersSection) {
        filterBtn.addEventListener('click', function() {
            if (filtersSection.style.display === 'none') {
                filtersSection.style.display = 'block';
            } else {
                filtersSection.style.display = 'none';
            }
        });
    }
});
