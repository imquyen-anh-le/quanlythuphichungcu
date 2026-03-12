// ========================================
// UTILITY FUNCTIONS - DUC TRAN APARTMENT SYSTEM
// ========================================

// Format currency to VND
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(amount);
}

// Format date
function formatDate(dateString, format = 'DD/MM/YYYY') {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    switch (format) {
        case 'DD/MM/YYYY':
            return `${day}/${month}/${year}`;
        case 'MM/YYYY':
            return `${month}/${year}`;
        case 'DD/MM/YYYY HH:mm':
            return `${day}/${month}/${year} ${hours}:${minutes}`;
        default:
            return date.toLocaleDateString('vi-VN');
    }
}

// Parse VND currency string to number
function parseCurrency(currencyString) {
    return Number(currencyString.replace(/[^0-9-]+/g, ''));
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validate phone number (Vietnam)
function validatePhone(phone) {
    const re = /^(0|\+84)(3|5|7|8|9)[0-9]{8}$/;
    return re.test(phone);
}

// Show toast notification
function showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toastContainer-tenant') || 
                     document.getElementById('toastContainerAdmin') || 
                     createToastContainer();

    const toast = document.createElement('div');
    toast.className = `toast-global toast-${type}-global`;

    const icons = {
        success: '✓',
        error: '⚠️',
        warning: '⚡',
        info: 'ℹ️'
    };

    toast.innerHTML = `
        <span class="toast-icon-global">${icons[type]}</span>
        <span>${message}</span>
        <span class="toast-close-global" onclick="this.parentElement.remove()">×</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, duration);
}

// Create toast container if not exists
function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toastContainer-global';
    container.className = 'toast-container-global';
    document.body.appendChild(container);
    return container;
}

// Show loading overlay
function showLoading(show = true) {
    let overlay = document.getElementById('loadingOverlay-global');
    
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'loadingOverlay-global';
        overlay.className = 'loading-overlay-login';
        overlay.innerHTML = `
            <div class="loading-spinner-content">
                <div class="spinner-global"></div>
                <div class="loading-text-login">Đang xử lý...</div>
            </div>
        `;
        document.body.appendChild(overlay);
    }

    if (show) {
        overlay.classList.add('active-overlay');
    } else {
        overlay.classList.remove('active-overlay');
    }
}

// Confirm dialog
function confirmDialog(message, onConfirm, onCancel) {
    if (confirm(message)) {
        if (onConfirm) onConfirm();
    } else {
        if (onCancel) onCancel();
    }
}

// Deep clone object
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

// Get URL parameters
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Set URL parameter
function setUrlParameter(name, value) {
    const url = new URL(window.location);
    url.searchParams.set(name, value);
    window.history.pushState({}, '', url);
}

// Generate unique ID
function generateId(prefix = 'ID') {
    return `${prefix}${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
}

// Sort array of objects
function sortBy(array, key, order = 'asc') {
    return array.sort((a, b) => {
        const aVal = a[key];
        const bVal = b[key];

        if (aVal < bVal) return order === 'asc' ? -1 : 1;
        if (aVal > bVal) return order === 'asc' ? 1 : -1;
        return 0;
    });
}

// Filter array of objects
function filterBy(array, filters) {
    return array.filter(item => {
        return Object.keys(filters).every(key => {
            if (!filters[key]) return true;
            return String(item[key]).toLowerCase().includes(String(filters[key]).toLowerCase());
        });
    });
}

// Export to CSV
function exportToCSV(data, filename = 'export.csv') {
    if (!data || data.length === 0) {
        showToast('Không có dữ liệu để xuất', 'warning');
        return;
    }

    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => row[header]).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
}

// Local storage helpers
const storage = {
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error('Storage set error:', error);
        }
    },

    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Storage get error:', error);
            return defaultValue;
        }
    },

    remove(key) {
        localStorage.removeItem(key);
    },

    clear() {
        localStorage.clear();
    }
};

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Scroll to element
function scrollToElement(element, offset = 0) {
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

// Copy to clipboard
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showToast('Đã sao chép vào clipboard', 'success');
    } catch (error) {
        console.error('Copy error:', error);
        showToast('Không thể sao chép', 'error');
    }
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Capitalize first letter
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Truncate text
function truncate(str, length = 50, suffix = '...') {
    if (str.length <= length) return str;
    return str.substring(0, length) + suffix;
}
