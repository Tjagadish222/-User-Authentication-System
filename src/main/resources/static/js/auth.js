// Authentication utility functions
class AuthService {
    constructor() {
        this.baseURL = '/api';
        this.token = localStorage.getItem('jwt_token');
    }

    // Set authentication token
    setToken(token) {
        this.token = token;
        localStorage.setItem('jwt_token', token);
    }

    // Get authentication token
    getToken() {
        return this.token || localStorage.getItem('jwt_token');
    }

    // Remove authentication token
    removeToken() {
        this.token = null;
        localStorage.removeItem('jwt_token');
    }

    // Check if user is authenticated
    isAuthenticated() {
        const token = this.getToken();
        if (!token) return false;
        
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.exp > Date.now() / 1000;
        } catch (e) {
            return false;
        }
    }

    // Get user info from token
    getUserInfo() {
        const token = this.getToken();
        if (!token) return null;
        
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload;
        } catch (e) {
            return null;
        }
    }

    // Make authenticated request
    async makeRequest(url, options = {}) {
        const token = this.getToken();
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(this.baseURL + url, {
            ...options,
            headers
        });

        if (response.status === 401) {
            this.removeToken();
            window.location.href = '/login';
            return;
        }

        return response;
    }

    // Login user
    async login(username, password) {
        const response = await fetch(this.baseURL + '/auth/signin', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();
        
        if (response.ok) {
            this.setToken(data.accessToken);
            return { success: true, data };
        } else {
            return { success: false, message: data.message };
        }
    }

    // Register user
    async register(username, email, password) {
        const response = await fetch(this.baseURL + '/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, email, password })
        });

        const data = await response.json();
        return { success: response.ok, message: data.message };
    }

    // Verify email
    async verifyEmail(token) {
        const response = await fetch(this.baseURL + `/auth/verify-email?token=${token}`);
        const data = await response.json();
        return { success: response.ok, message: data.message };
    }

    // Get user profile
    async getProfile() {
        const response = await this.makeRequest('/user/profile');
        if (response && response.ok) {
            return await response.json();
        }
        return null;
    }

    // Get user dashboard
    async getDashboard() {
        const response = await this.makeRequest('/user/dashboard');
        if (response && response.ok) {
            return await response.json();
        }
        return null;
    }

    // Get admin dashboard
    async getAdminDashboard() {
        const response = await this.makeRequest('/admin/dashboard');
        if (response && response.ok) {
            return await response.json();
        }
        return null;
    }

    // Get all users (admin only)
    async getAllUsers() {
        const response = await this.makeRequest('/admin/users');
        if (response && response.ok) {
            return await response.json();
        }
        return null;
    }

    // Delete user (admin only)
    async deleteUser(userId) {
        const response = await this.makeRequest(`/admin/users/${userId}`, {
            method: 'DELETE'
        });
        if (response && response.ok) {
            return await response.json();
        }
        return null;
    }

    // Logout user
    logout() {
        this.removeToken();
        window.location.href = '/';
    }
}

// Global auth service instance
const authService = new AuthService();

// Utility functions
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    const container = document.querySelector('.container') || document.body;
    container.insertBefore(alertDiv, container.firstChild);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

function showLoading(button) {
    const originalText = button.textContent;
    button.disabled = true;
    button.innerHTML = '<span class="loading"></span> Loading...';
    
    return () => {
        button.disabled = false;
        button.textContent = originalText;
    };
}

function validateForm(formData) {
    const errors = {};
    
    if (formData.username && formData.username.length < 3) {
        errors.username = 'Username must be at least 3 characters';
    }
    
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = 'Please enter a valid email address';
    }
    
    if (formData.password && formData.password.length < 6) {
        errors.password = 'Password must be at least 6 characters';
    }
    
    return errors;
}

function displayFormErrors(errors) {
    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    document.querySelectorAll('.form-input').forEach(el => el.classList.remove('error'));
    
    // Display new errors
    Object.keys(errors).forEach(field => {
        const input = document.querySelector(`input[name="${field}"]`);
        if (input) {
            input.classList.add('error');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = errors[field];
            input.parentNode.appendChild(errorDiv);
        }
    });
}

// Navigation update based on auth status
function updateNavigation() {
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    
    const isAuth = authService.isAuthenticated();
    const userInfo = authService.getUserInfo();
    
    if (isAuth && userInfo) {
        const isAdmin = userInfo.roles && userInfo.roles.includes('ROLE_ADMIN');
        
        navLinks.innerHTML = `
            <li><a href="/dashboard">Dashboard</a></li>
            <li><a href="/profile">Profile</a></li>
            ${isAdmin ? '<li><a href="/admin">Admin</a></li>' : ''}
            <li><a href="#" onclick="authService.logout()">Logout</a></li>
        `;
    } else {
        navLinks.innerHTML = `
            <li><a href="/login">Login</a></li>
            <li><a href="/register">Register</a></li>
        `;
    }
}

// Protect routes
function protectRoute() {
    const protectedPages = ['/dashboard', '/profile', '/admin'];
    const currentPath = window.location.pathname;
    
    if (protectedPages.includes(currentPath) && !authService.isAuthenticated()) {
        window.location.href = '/login';
        return false;
    }
    
    if (currentPath === '/admin') {
        const userInfo = authService.getUserInfo();
        if (!userInfo || !userInfo.roles || !userInfo.roles.includes('ROLE_ADMIN')) {
            window.location.href = '/dashboard';
            return false;
        }
    }
    
    return true;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateNavigation();
    protectRoute();
    
    // Parse URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    
    // Handle email verification
    if (window.location.pathname === '/verify-email' && token) {
        handleEmailVerification(token);
    }
});

// Email verification handler
async function handleEmailVerification(token) {
    const result = await authService.verifyEmail(token);
    if (result.success) {
        showAlert(result.message, 'success');
        setTimeout(() => {
            window.location.href = '/login';
        }, 2000);
    } else {
        showAlert(result.message, 'error');
    }
}