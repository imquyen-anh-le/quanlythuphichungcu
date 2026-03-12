// ========================================
// API SERVICE - DUC TRAN APARTMENT SYSTEM
// ========================================

class APIService {
    constructor() {
        this.BASE_URL = 'http://localhost:5000/api'; // Replace with actual API URL
        this.getAuthHeaders = this.getAuthHeaders.bind(this);
    }

    // Get authentication headers
    getAuthHeaders() {
        // Prefer authService if available, otherwise fallback to localStorage (support both 'accessToken' and 'token')
        let token = '';
        try {
            if (typeof authService !== 'undefined' && authService.getToken) {
                token = authService.getToken() || '';
            }
        } catch (e) {}
        if (!token) token = localStorage.getItem('accessToken') || localStorage.getItem('token') || '';
        return {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : ''
        };
    }

    // Generic API request
    async request(endpoint, options = {}) {
        const url = `${this.BASE_URL}${endpoint}`;
        const config = {
            ...options,
            headers: {
                ...this.getAuthHeaders(),
                ...options.headers
            }
        };

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'API request failed');
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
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

    // ====================
    // AUTHENTICATION APIs
    // ====================
    async login(username, password) {
        return this.post('/auth/login', { username, password });
    }

    async logout() {
        return this.post('/auth/logout', {});
    }

    async verifyToken() {
        return this.get('/auth/verify');
    }

    // ====================
    // TENANT APIs
    // ====================
    async getTenants(params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.get(`/tenants?${query}`);
    }

    async getTenantById(id) {
        return this.get(`/tenants/${id}`);
    }

    async createTenant(data) {
        return this.post('/tenants', data);
    }

    async updateTenant(id, data) {
        return this.put(`/tenants/${id}`, data);
    }

    async deleteTenant(id) {
        return this.delete(`/tenants/${id}`);
    }

    // ====================
    // APARTMENT APIs
    // ====================
    async getApartments(params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.get(`/apartments?${query}`);
    }

    async getApartmentById(id) {
        return this.get(`/apartments/${id}`);
    }

    async createApartment(data) {
        return this.post('/apartments', data);
    }

    async updateApartment(id, data) {
        return this.put(`/apartments/${id}`, data);
    }

    async deleteApartment(id) {
        return this.delete(`/apartments/${id}`);
    }

    // ====================
    // BILL APIs
    // ====================
    async getBills(params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.get(`/bills?${query}`);
    }

    async getBillById(id) {
        return this.get(`/bills/${id}`);
    }

    async createBill(data) {
        return this.post('/bills', data);
    }

    async updateBill(id, data) {
        return this.put(`/bills/${id}`, data);
    }

    async deleteBill(id) {
        return this.delete(`/bills/${id}`);
    }

    async generateMonthlyBills(month, year) {
        return this.post('/bills/generate', { month, year });
    }

    // ====================
    // PAYMENT APIs
    // ====================
    async getPayments(params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.get(`/payments?${query}`);
    }

    async getPaymentById(id) {
        return this.get(`/payments/${id}`);
    }

    async createPayment(data) {
        return this.post('/payments', data);
    }

    async updatePayment(id, data) {
        return this.put(`/payments/${id}`, data);
    }

    async deletePayment(id) {
        return this.delete(`/payments/${id}`);
    }

    // ====================
    // PRICING APIs
    // ====================
    async getPricing() {
        return this.get('/pricing');
    }

    async updatePricing(data) {
        return this.put('/pricing', data);
    }

    // ====================
    // REPORT APIs
    // ====================
    async getRevenueReport(startDate, endDate) {
        return this.get(`/reports/revenue?startDate=${startDate}&endDate=${endDate}`);
    }

    async getDebtReport() {
        return this.get('/reports/debts');
    }

    async getOccupancyReport() {
        return this.get('/reports/occupancy');
    }

    // ====================
    // DASHBOARD APIs
    // ====================
    async getDashboardStats() {
        return this.get('/dashboard/stats');
    }

    async getRecentActivities(limit = 10) {
        return this.get(`/dashboard/activities?limit=${limit}`);
    }
}

// Export singleton instance
const apiService = new APIService();

// For backward compatibility, assign to global api
window.api = apiService;

// Demo data for development (remove in production)
const mockData = {
    async login(username, password) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        if (username === 'admin' && password === 'admin123') {
            return {
                success: true,
                token: 'demo-jwt-token-admin',
                user: { id: 'U001', username: 'admin', role: 'ADMIN', fullName: 'Administrator' }
            };
        } else if (username === 'tenant' && password === 'tenant123') {
            return {
                success: true,
                token: 'demo-jwt-token-tenant',
                user: { id: 'T001', username: 'tenant', role: 'TENANT', fullName: 'Nguyễn Văn An' }
            };
        } else {
            throw new Error('Invalid credentials');
        }
    },

    async getTenants() {
        await new Promise(resolve => setTimeout(resolve, 500));
        return {
            success: true,
            data: [
                { id: 'T001', name: 'Nguyễn Văn An', apartment: 'A101', phone: '0901234567', email: 'nguyenvanan@email.com', status: 'ACTIVE' },
                { id: 'T002', name: 'Trần Thị Bình', apartment: 'A102', phone: '0902345678', email: 'tranthib@email.com', status: 'ACTIVE' },
                { id: 'T003', name: 'Lê Văn Cường', apartment: 'B201', phone: '0903456789', email: 'levanc@email.com', status: 'INACTIVE' }
            ]
        };
    },

    async getApartments() {
        await new Promise(resolve => setTimeout(resolve, 500));
        return {
            success: true,
            data: [
                { DepartID: 1, Floor: 1, Status: 'Available', CreatedAt: '2026-01-01T00:00:00Z' },
                { DepartID: 2, Floor: 1, Status: 'Occupied', CreatedAt: '2026-01-02T00:00:00Z' },
                { DepartID: 3, Floor: 2, Status: 'Maintenance', CreatedAt: '2026-01-03T00:00:00Z' },
                { DepartID: 4, Floor: 2, Status: 'Available', CreatedAt: '2026-01-04T00:00:00Z' }
            ]
        };
    },

    async createApartment(data) {
        await new Promise(resolve => setTimeout(resolve, 500));
        return {
            success: true,
            data: { ...data, DepartID: Date.now(), CreatedAt: new Date().toISOString() }
        };
    },

    async updateApartment(id, data) {
        await new Promise(resolve => setTimeout(resolve, 500));
        return {
            success: true,
            data: { ...data, DepartID: id, CreatedAt: new Date().toISOString() }
        };
    },

    async deleteApartment(id) {
        await new Promise(resolve => setTimeout(resolve, 500));
        return { success: true };
    },
};
