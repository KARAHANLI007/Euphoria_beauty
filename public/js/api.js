// API utility functions for BeautyCenter Admin
class API {
    constructor() {
        this.baseURL = '';
        this.defaultHeaders = {
            'Content-Type': 'application/json',
        };
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            method: 'GET',
            headers: { ...this.defaultHeaders, ...options.headers },
            ...options
        };

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    // GET request
    async get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }

    // POST request
    async post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    // PUT request
    async put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    // DELETE request
    async delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }
}

// Create API instance
const api = new API();

// Appointments API
const AppointmentsAPI = {
    async getAll() {
        return api.get('/api/appointments');
    },

    async getById(id) {
        return api.get(`/api/appointments/${id}`);
    },

    async create(data) {
        return api.post('/api/appointments', data);
    },

    async update(id, data) {
        return api.put(`/api/appointments/${id}`, data);
    },

    async delete(id) {
        return api.delete(`/api/appointments/${id}`);
    }
};

// Customers API
const CustomersAPI = {
    async getAll() {
        return api.get('/api/customers');
    },

    async getById(id) {
        return api.get(`/api/customers/${id}`);
    },

    async create(data) {
        return api.post('/api/customers', data);
    },

    async update(id, data) {
        return api.put(`/api/customers/${id}`, data);
    },

    async delete(id) {
        return api.delete(`/api/customers/${id}`);
    }
};

// Staff API
const StaffAPI = {
    async getAll() {
        return api.get('/api/staff');
    },

    async getById(id) {
        return api.get(`/api/staff/${id}`);
    },

    async create(data) {
        return api.post('/api/staff', data);
    },

    async update(id, data) {
        return api.put(`/api/staff/${id}`, data);
    },

    async delete(id) {
        return api.delete(`/api/staff/${id}`);
    }
};

// Products API
const ProductsAPI = {
    async getAll() {
        return api.get('/api/products');
    },

    async getById(id) {
        return api.get(`/api/products/${id}`);
    },

    async create(data) {
        return api.post('/api/products', data);
    },

    async update(id, data) {
        return api.put(`/api/products/${id}`, data);
    },

    async delete(id) {
        return api.delete(`/api/products/${id}`);
    }
};

// Finances API
const FinancesAPI = {
    async getAll() {
        return api.get('/api/finances');
    },

    async create(data) {
        return api.post('/api/finances', data);
    },

    async update(id, data) {
        return api.put(`/api/finances/${id}`, data);
    },

    async delete(id) {
        return api.delete(`/api/finances/${id}`);
    }
};

// Error handling wrapper
function handleAPIError(error, defaultMessage = 'Bir hata oluştu') {
    console.error('API Error:', error);
    
    let message = defaultMessage;
    
    if (error.message.includes('404')) {
        message = 'Kayıt bulunamadı';
    } else if (error.message.includes('400')) {
        message = 'Geçersiz veri gönderildi';
    } else if (error.message.includes('500')) {
        message = 'Sunucu hatası oluştu';
    } else if (error.message.includes('NetworkError') || error.message.includes('Failed to fetch')) {
        message = 'Bağlantı hatası oluştu';
    }
    
    BeautyCenter.showNotification(message, 'error');
    throw error;
}

// Success wrapper
function handleAPISuccess(message = 'İşlem başarıyla tamamlandı') {
    BeautyCenter.showNotification(message, 'success');
}

// Export APIs
window.API = {
    Appointments: AppointmentsAPI,
    Customers: CustomersAPI,
    Staff: StaffAPI,
    Products: ProductsAPI,
    Finances: FinancesAPI,
    handleError: handleAPIError,
    handleSuccess: handleAPISuccess
};
