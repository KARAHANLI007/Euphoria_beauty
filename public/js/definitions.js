// Definitions Page JavaScript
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
    
    // If we're on the definitions page itself, make the first tab active
    if (currentPath === '/definitions' && !activeTab) {
        activeTab = document.querySelector('[data-tab="products"]');
    }
    
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    // Add click event listeners for tab switching
    document.querySelectorAll('.tab-btn').forEach(tab => {
        tab.addEventListener('click', function(e) {
            // Remove active class from all tabs
            document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Store the active tab in localStorage for persistence
            localStorage.setItem('activeDefinitionTab', this.getAttribute('data-tab'));
        });
    });
    
    // Restore active tab from localStorage if available
    const savedActiveTab = localStorage.getItem('activeDefinitionTab');
    if (savedActiveTab && currentPath === '/definitions') {
        const tabToActivate = document.querySelector(`[data-tab="${savedActiveTab}"]`);
        if (tabToActivate) {
            document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
            tabToActivate.classList.add('active');
        }
    }
});
