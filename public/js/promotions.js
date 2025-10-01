// Promotions Page JavaScript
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
    const promotionModal = document.getElementById('promotionModal');
    const addPromotionBtn = document.getElementById('addPromotionBtn');
    const addFirstPromotionBtn = document.getElementById('addFirstPromotion');
    const modalClose = document.querySelector('#promotionModal .modal-close');
    const cancelPromotionBtn = document.getElementById('cancelPromotion');
    const promotionForm = document.getElementById('promotionForm');
    
    // Open modal functions
    function openPromotionModal() {
        if (promotionModal) {
            promotionModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    }
    
    // Close modal functions
    function closePromotionModal() {
        if (promotionModal) {
            promotionModal.classList.remove('show');
            document.body.style.overflow = 'auto';
            promotionForm.reset();
        }
    }
    
    // Event listeners
    if (addPromotionBtn) {
        addPromotionBtn.addEventListener('click', openPromotionModal);
    }
    
    if (addFirstPromotionBtn) {
        addFirstPromotionBtn.addEventListener('click', openPromotionModal);
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', closePromotionModal);
    }
    
    if (cancelPromotionBtn) {
        cancelPromotionBtn.addEventListener('click', closePromotionModal);
    }
    
    // Close modal when clicking outside
    if (promotionModal) {
        promotionModal.addEventListener('click', function(e) {
            if (e.target === promotionModal) {
                closePromotionModal();
            }
        });
    }
    
    // Form submission
    if (promotionForm) {
        promotionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would handle the form submission
            console.log('Promotion form submitted');
            closePromotionModal();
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
