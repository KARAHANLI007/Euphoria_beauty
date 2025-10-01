// Treatments Page JavaScript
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
    const treatmentModal = document.getElementById('treatmentModal');
    const addTreatmentBtn = document.getElementById('addTreatmentBtn');
    const addFirstTreatmentBtn = document.getElementById('addFirstTreatment');
    const modalClose = document.querySelector('#treatmentModal .modal-close');
    const cancelTreatmentBtn = document.getElementById('cancelTreatment');
    const treatmentForm = document.getElementById('treatmentForm');
    
    // Open modal functions
    function openTreatmentModal() {
        if (treatmentModal) {
            treatmentModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    }
    
    // Close modal functions
    function closeTreatmentModal() {
        if (treatmentModal) {
            treatmentModal.classList.remove('show');
            document.body.style.overflow = 'auto';
            treatmentForm.reset();
        }
    }
    
    // Event listeners
    if (addTreatmentBtn) {
        addTreatmentBtn.addEventListener('click', openTreatmentModal);
    }
    
    if (addFirstTreatmentBtn) {
        addFirstTreatmentBtn.addEventListener('click', openTreatmentModal);
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', closeTreatmentModal);
    }
    
    if (cancelTreatmentBtn) {
        cancelTreatmentBtn.addEventListener('click', closeTreatmentModal);
    }
    
    // Close modal when clicking outside
    if (treatmentModal) {
        treatmentModal.addEventListener('click', function(e) {
            if (e.target === treatmentModal) {
                closeTreatmentModal();
            }
        });
    }
    
    // Form submission
    if (treatmentForm) {
        treatmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would handle the form submission
            console.log('Treatment form submitted');
            closeTreatmentModal();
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
