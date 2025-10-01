// Products page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeProducts();
});

function initializeProducts() {
    loadProducts();
    setupEventListeners();
}

let products = [];

async function loadProducts() {
    try {
        products = await API.Products.getAll();
        displayProducts(products);
        updateProductCount();
    } catch (error) {
        API.handleError(error, 'Ürünler yüklenirken hata oluştu');
    }
}

function displayProducts(productsToShow) {
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;
    
    if (productsToShow.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-row">
                <td colspan="9">
                    <div class="empty-state">
                        <i class="fas fa-box"></i>
                        <p>Ürün bulunmuyor</p>
                        <button class="btn btn-primary" id="addFirstProduct">İlk Ürünü Ekle</button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    const productsHTML = productsToShow.map(product => `
        <tr>
            <td>
                <input type="checkbox" class="row-checkbox" value="${product.id}">
            </td>
            <td>
                <div class="product-info">
                    <div class="product-avatar">
                        <i class="fas fa-box"></i>
                    </div>
                    <div class="product-details">
                        <div class="product-name">${product.name}</div>
                        <div class="product-brand">${product.brand || ''}</div>
                    </div>
                </div>
            </td>
            <td>
                <span class="category-badge category-${product.category}">
                    ${getCategoryText(product.category)}
                </span>
            </td>
            <td>${product.brand || '-'}</td>
            <td>${BeautyCenter.formatCurrency(product.price)}</td>
            <td>${BeautyCenter.formatCurrency(product.cost)}</td>
            <td>
                <span class="stock-badge stock-${getStockStatus(product.stock)}">
                    ${product.stock}
                </span>
            </td>
            <td>
                <span class="status-badge status-${product.status}">
                    ${getStatusText(product.status)}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn view" onclick="viewProduct('${product.id}')" title="Görüntüle">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn edit" onclick="editProduct('${product.id}')" title="Düzenle">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteProduct('${product.id}')" title="Sil">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    
    tbody.innerHTML = productsHTML;
}

function updateProductCount() {
    const countElement = document.getElementById('productCount');
    if (countElement) {
        countElement.textContent = `${products.length} ürün`;
    }
}

function setupEventListeners() {
    // Add product button
    const addBtn = document.getElementById('addProductBtn');
    if (addBtn) {
        addBtn.addEventListener('click', () => openProductModal());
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
    
    // Product form
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }
    
    // Cancel product
    const cancelBtn = document.getElementById('cancelProduct');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => closeProductModal());
    }
    
    // Select all checkbox
    const selectAllCheckbox = document.getElementById('selectAll');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', toggleSelectAll);
    }
    
    // Refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadProducts);
    }
    
    // Export button
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportProducts);
    }
}

function toggleFilters() {
    const filtersSection = document.getElementById('filtersSection');
    if (filtersSection) {
        filtersSection.style.display = filtersSection.style.display === 'none' ? 'block' : 'none';
    }
}

function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    const stockFilter = document.getElementById('stockFilter').value;
    
    let filteredProducts = [...products];
    
    if (categoryFilter) {
        filteredProducts = filteredProducts.filter(product => 
            product.category === categoryFilter
        );
    }
    
    if (statusFilter) {
        filteredProducts = filteredProducts.filter(product => 
            product.status === statusFilter
        );
    }
    
    if (stockFilter) {
        filteredProducts = filteredProducts.filter(product => {
            const stock = parseInt(product.stock);
            switch (stockFilter) {
                case 'in-stock':
                    return stock > 10;
                case 'low-stock':
                    return stock > 0 && stock <= 10;
                case 'out-of-stock':
                    return stock === 0;
                default:
                    return true;
            }
        });
    }
    
    displayProducts(filteredProducts);
}

function clearFilters() {
    document.getElementById('categoryFilter').value = '';
    document.getElementById('statusFilter').value = '';
    document.getElementById('stockFilter').value = '';
    
    displayProducts(products);
}

function openProductModal(productId = null) {
    const modal = document.getElementById('productModal');
    const title = document.getElementById('productModalTitle');
    
    if (productId) {
        const product = products.find(p => p.id === productId);
        if (product) {
            title.textContent = 'Ürün Düzenle';
            populateProductForm(product);
        }
    } else {
        title.textContent = 'Yeni Ürün';
        document.getElementById('productForm').reset();
    }
    
    BeautyCenter.openModal(modal);
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    BeautyCenter.closeModal(modal);
}

function populateProductForm(product) {
    document.getElementById('productName').value = product.name;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productBrand').value = product.brand || '';
    document.getElementById('productBarcode').value = product.barcode || '';
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productCost').value = product.cost;
    document.getElementById('productStock').value = product.stock;
    document.getElementById('productStatus').value = product.status;
    document.getElementById('productDescription').value = product.description || '';
}

async function handleProductSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const productData = {
        name: formData.get('name'),
        category: formData.get('category'),
        brand: formData.get('brand'),
        barcode: formData.get('barcode'),
        price: parseFloat(formData.get('price')) || 0,
        cost: parseFloat(formData.get('cost')) || 0,
        stock: parseInt(formData.get('stock')) || 0,
        status: formData.get('status'),
        description: formData.get('description')
    };
    
    try {
        const productId = document.getElementById('productModalTitle').textContent.includes('Düzenle') 
            ? getCurrentEditingProductId() 
            : null;
        
        if (productId) {
            await API.Products.update(productId, productData);
            API.handleSuccess('Ürün başarıyla güncellendi');
        } else {
            await API.Products.create(productData);
            API.handleSuccess('Ürün başarıyla oluşturuldu');
        }
        
        closeProductModal();
        loadProducts();
    } catch (error) {
        API.handleError(error, 'Ürün kaydedilirken hata oluştu');
    }
}

function getCurrentEditingProductId() {
    // This would need to be implemented based on how you track the current editing product
    // For now, we'll return null and handle it in the form submission
    return null;
}

function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Show product details in a modal or navigate to product detail page
        BeautyCenter.showNotification(`${product.name} ürün detayları görüntüleniyor`, 'info');
    }
}

function editProduct(productId) {
    openProductModal(productId);
}

async function deleteProduct(productId) {
    const product = products.find(p => p.id === productId);
    
    BeautyCenter.showConfirmation(
        `"${product.name}" ürününü silmek istediğinizden emin misiniz?`,
        async () => {
            try {
                await API.Products.delete(productId);
                API.handleSuccess('Ürün başarıyla silindi');
                loadProducts();
            } catch (error) {
                API.handleError(error, 'Ürün silinirken hata oluştu');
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

function exportProducts() {
    // Simple CSV export
    const headers = ['Ad', 'Kategori', 'Marka', 'Barkod', 'Fiyat', 'Maliyet', 'Stok', 'Durum', 'Açıklama'];
    const csvContent = [
        headers.join(','),
        ...products.map(product => [
            `"${product.name}"`,
            getCategoryText(product.category),
            `"${product.brand || ''}"`,
            product.barcode || '',
            product.price,
            product.cost,
            product.stock,
            getStatusText(product.status),
            `"${product.description || ''}"`
        ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `urunler_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Helper functions
function getCategoryText(category) {
    const categoryMap = {
        'skincare': 'Cilt Bakımı',
        'haircare': 'Saç Bakımı',
        'makeup': 'Makyaj',
        'tools': 'Araçlar',
        'supplies': 'Sarf Malzemeleri'
    };
    return categoryMap[category] || category;
}

function getStatusText(status) {
    const statusMap = {
        'active': 'Aktif',
        'inactive': 'Pasif'
    };
    return statusMap[status] || status;
}

function getStockStatus(stock) {
    const stockNum = parseInt(stock);
    if (stockNum === 0) return 'out';
    if (stockNum <= 10) return 'low';
    return 'in';
}
