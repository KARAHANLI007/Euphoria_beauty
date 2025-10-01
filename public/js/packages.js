// Packages Page JavaScript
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
    const packageModal = document.getElementById('packageModal');
    const addPackageBtn = document.getElementById('addPackageBtn');
    const addFirstPackageBtn = document.getElementById('addFirstPackage');
    const modalClose = document.querySelector('#packageModal .modal-close');
    const cancelPackageBtn = document.getElementById('cancelPackage');
    const packageForm = document.getElementById('packageForm');
    
    // Open modal functions
    function openPackageModal() {
        if (packageModal) {
            packageModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    }
    
    // Close modal functions
    function closePackageModal() {
        if (packageModal) {
            packageModal.classList.remove('show');
            document.body.style.overflow = 'auto';
            packageForm.reset();
        }
    }
    
    // Event listeners
    if (addPackageBtn) {
        addPackageBtn.addEventListener('click', openPackageModal);
    }
    
    if (addFirstPackageBtn) {
        addFirstPackageBtn.addEventListener('click', openPackageModal);
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', closePackageModal);
    }
    
    if (cancelPackageBtn) {
        cancelPackageBtn.addEventListener('click', closePackageModal);
    }
    
    // Close modal when clicking outside
    if (packageModal) {
        packageModal.addEventListener('click', function(e) {
            if (e.target === packageModal) {
                closePackageModal();
            }
        });
    }
    
    // Form submission
    if (packageForm) {
        packageForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would handle the form submission
            console.log('Package form submitted');
            closePackageModal();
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
