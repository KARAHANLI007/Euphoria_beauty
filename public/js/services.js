// Services Page JavaScript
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
    const serviceModal = document.getElementById('serviceModal');
    const addServiceBtn = document.getElementById('addServiceBtn');
    const addFirstServiceBtn = document.getElementById('addFirstService');
    const modalClose = document.querySelector('#serviceModal .modal-close');
    const cancelServiceBtn = document.getElementById('cancelService');
    const serviceForm = document.getElementById('serviceForm');
    
    // Open modal functions
    function openServiceModal() {
        if (serviceModal) {
            serviceModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    }
    
    // Close modal functions
    function closeServiceModal() {
        if (serviceModal) {
            serviceModal.classList.remove('show');
            document.body.style.overflow = 'auto';
            serviceForm.reset();
        }
    }
    
    // Event listeners
    if (addServiceBtn) {
        addServiceBtn.addEventListener('click', openServiceModal);
    }
    
    if (addFirstServiceBtn) {
        addFirstServiceBtn.addEventListener('click', openServiceModal);
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', closeServiceModal);
    }
    
    if (cancelServiceBtn) {
        cancelServiceBtn.addEventListener('click', closeServiceModal);
    }
    
    // Close modal when clicking outside
    if (serviceModal) {
        serviceModal.addEventListener('click', function(e) {
            if (e.target === serviceModal) {
                closeServiceModal();
            }
        });
    }
    
    // Form submission
    if (serviceForm) {
        serviceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would handle the form submission
            console.log('Service form submitted');
            closeServiceModal();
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
