// Lightweight auth helper for HttpOnly-cookie + JWT backend
class AuthService {
    constructor() {
        this.API_BASE = 'https://localhost:7214/api';
        this.STORAGE_USER = 'auth_user'; // sessionStorage key for cached user
    }

    // Perform login: send credentials to backend. Backend sets HttpOnly cookie.
    // Returns { success, user?, message?, redirectUrl? }
    async login(tk, mk) {
        console.log('[AUTH] 🔐 Starting login process...');
        try {
            const url = `${this.API_BASE}/Users/users/login`;
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                credentials: 'include', // important to receive HttpOnly cookie
                body: JSON.stringify({ tk, mk })
            });

            console.log('[AUTH] Login response status:', res.status);

            if (!res.ok) {
                const txt = await res.text().catch(() => 'Đăng nhập thất bại');
                console.error('[AUTH] ❌ Login failed:', txt);
                return { success: false, message: txt || 'Đăng nhập thất bại' };
            }

            // Backend trả về token và user info
            const data = await res.json();
            console.log('[AUTH] Login response data:', data);
            const token = data.token;
            const user = data.user;

            if (!token || !user) {
                console.error('[AUTH] ❌ Missing token or user in response');
                return { success: false, message: 'Không thể lấy thông tin đăng nhập.' };
            }

            console.log('[AUTH] Token received:', token ? 'YES (length: ' + token.length + ')' : 'NO');
            console.log('[AUTH] User received:', user);

            // Lưu token vào sessionStorage
            this.setToken(token);
            console.log('[AUTH] ✅ Token saved to sessionStorage');
            
            // Lưu user info
            this.setUser(user);
            console.log('[AUTH] ✅ User info saved to sessionStorage');

            // Verify token was saved
            const savedToken = this.getToken();
            console.log('[AUTH] Verify token in storage:', savedToken ? 'EXISTS' : 'MISSING');

            // Normalize role and decide redirect
            const role = (user.role || '').toString().trim().toUpperCase();
            let redirectUrl = 'tenant/dashboard.html';
            if (role === 'ADMIN') redirectUrl = 'admin/dashboard.html';
            else redirectUrl = 'tenant/dashboard.html';

            console.log('[AUTH] ✅ Login successful! Redirect to:', redirectUrl);
            return { success: true, user, redirectUrl };
        } catch (err) {
            console.error('[AUTH] ❌ Login error:', err);
            return { success: false, message: 'Lỗi mạng, vui lòng thử lại.' };
        }
    }

    // Call /me to get current user. Stores user in sessionStorage on success.
    async getMe() {
        console.log('[AUTH] 👤 Getting current user from /me endpoint...');
        try {
            const url = `${this.API_BASE}/Users/me`;
            // Use getFetchConfig to include both cookie and Authorization header
            const config = this.getFetchConfig({ method: 'GET' });
            console.log('[AUTH] Request config:', {
                url,
                hasAuthHeader: !!config.headers['Authorization'],
                authHeader: config.headers['Authorization'] ? config.headers['Authorization'].substring(0, 20) + '...' : 'NONE',
                credentials: config.credentials
            });
            
            const res = await fetch(url, config);
            console.log('[AUTH] /me response status:', res.status);

            if (res.status === 401) {
                console.warn('[AUTH] ⚠️ Unauthorized (401) - clearing user and returning null');
                const responseText = await res.text().catch(() => '');
                console.log('[AUTH] 401 Response body:', responseText);
                this.clearUser();
                return null;
            }

            if (!res.ok) {
                console.error('[AUTH] ❌ Response not OK:', res.status, res.statusText);
                const responseText = await res.text().catch(() => '');
                console.log('[AUTH] Error response body:', responseText);
                this.clearUser();
                return null;
            }

            const data = await res.json();
            console.log('[AUTH] /me response data:', data);
            
            if (data) {
                // Map response từ backend (userId, username, email, phone, role)
                const user = {
                    userId: data.userId,
                    username: data.username,
                    email: data.email,
                    phone: data.phone,
                    role: data.role
                };
                console.log('[AUTH] ✅ User data mapped:', user);
                this.setUser(user);
                console.log('[AUTH] ✅ User saved to sessionStorage');
                return user;
            }
            console.warn('[AUTH] ⚠️ No data in response, clearing user');
            this.clearUser();
            return null;
        } catch (err) {
            console.error('[AUTH] ❌ getMe error:', err);
            this.clearUser();
            return null;
        }
    }

    // Require authenticated user; redirects to /login.html when not authenticated.
    // Returns the user object when authenticated.
    async requireAuth() {
        console.log('[AUTH] 🔒 Checking authentication...');
        console.log('[AUTH] Current token in storage:', this.getToken() ? 'EXISTS' : 'MISSING');
        console.log('[AUTH] Current user in storage:', this.getCurrentUser());
        
        const user = await this.getMe();
        console.log('[AUTH] getMe() returned:', user);
        
        if (!user) {
            console.warn('[AUTH] ⚠️ No user found, redirecting to login...');
            // Redirect to root login page
            window.location.href = '../login.html';
            return null;
        }
        
        console.log('[AUTH] ✅ Authentication successful! User:', user);
        return user;
    }

    // Logout: call backend logout endpoint then clear cached user and redirect to login
    async logout() {
        try {
            const url = `${this.API_BASE}/Users/users/logout`;
            await fetch(url, { method: 'POST', credentials: 'include' }).catch(() => {});
        } catch (e) {
            console.warn('logout request failed', e);
        } finally {
            this.clearUser();
            // Determine correct path to login.html based on current location
            const isInSubfolder = window.location.pathname.includes('/tenant/') || window.location.pathname.includes('/admin/');
            window.location.href = isInSubfolder ? '../login.html' : 'login.html';
        }
    }

    // sessionStorage helpers
    setUser(user) { 
        console.log('[AUTH] 💾 Saving user to sessionStorage:', user);
        sessionStorage.setItem(this.STORAGE_USER, JSON.stringify(user));
        // Also save to localStorage for persistence
        if (user.userId) localStorage.setItem('userId', user.userId);
        if (user.username) localStorage.setItem('username', user.username);
        if (user.email) localStorage.setItem('userEmail', user.email);
        if (user.phone) localStorage.setItem('userPhone', user.phone);
        if (user.role) {
            sessionStorage.setItem('userRole', user.role);
            localStorage.setItem('userRole', user.role);
        }
        console.log('[AUTH] ✅ User saved successfully');
    }
    
    // Lấy user từ localStorage nếu có, nếu không thì lấy từ sessionStorage
    getCurrentUser() {
        // Ưu tiên lấy từ localStorage nếu đã lưu
        const userId = localStorage.getItem('userId');
        const username = localStorage.getItem('username');
        const email = localStorage.getItem('userEmail');
        const phone = localStorage.getItem('userPhone');
        const role = sessionStorage.getItem('userRole') || localStorage.getItem('userRole');
        if (userId && username && role) {
            return {
                userId,
                username,
                email,
                phone,
                role
            };
        }
        // Nếu không có thì lấy từ sessionStorage (auth_user)
        const s = sessionStorage.getItem(this.STORAGE_USER);
        return s ? JSON.parse(s) : null;
    }
    
    clearUser() {
        sessionStorage.removeItem(this.STORAGE_USER);
        sessionStorage.removeItem('isLoggedIn');
        sessionStorage.removeItem('username');
        sessionStorage.removeItem('userRole');
        sessionStorage.removeItem('userId');
        sessionStorage.removeItem('accessToken'); // Clear token
        localStorage.removeItem('userId');
        localStorage.removeItem('username');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userPhone');
        localStorage.removeItem('userRole');
        localStorage.removeItem('rememberMe');
    }

    // Lưu JWT token vào sessionStorage
    setToken(token) {
        if (token) {
            console.log('[AUTH] 💾 Saving token to sessionStorage (length:', token.length, ')');
            sessionStorage.setItem('accessToken', token);
            console.log('[AUTH] ✅ Token saved');
        } else {
            console.error('[AUTH] ❌ Attempted to save null/undefined token');
        }
    }

    // Lấy JWT token từ sessionStorage
    getToken() {
        const token = sessionStorage.getItem('accessToken');
        // Only log if called from specific contexts, not on every call
        // console.log('[AUTH] 🔑 Getting token from storage:', token ? 'EXISTS (length: ' + token.length + ')' : 'MISSING');
        return token;
    }
    
    // Tạo fetch config với token trong header Authorization
    getFetchConfig(options = {}) {
        const token = this.getToken();
        const config = {
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };
        
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        
        return config;
    }
    
    getUserRole() {
        const role = sessionStorage.getItem('userRole') || localStorage.getItem('userRole');
        if (role) return role.toString().toUpperCase();
        const u = this.getCurrentUser();
        return u && u.role ? u.role.toString().toUpperCase() : null;
    }

    getUserId() {
        const userId = sessionStorage.getItem('userId') || localStorage.getItem('userId');
        if (userId) return userId;
        const u = this.getCurrentUser();
        return u && u.id ? u.id : null;
    }

    getUserName() {
        const userName = sessionStorage.getItem('userName') || localStorage.getItem('userName');
        if (userName) return userName;
        const u = this.getCurrentUser();
        return u && u.name ? u.name : (u && u.fullName ? u.fullName : null);
    }
}

const authService = new AuthService();

// Expose for pages
window.authService = authService;
