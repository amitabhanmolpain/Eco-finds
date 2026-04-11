// Use same-origin proxy path in Next.js to avoid browser CORS/host mismatches.
const API_URL = '/api/auth';
const TOKEN_KEY = 'token';
const isBrowser = typeof window !== 'undefined';

function emitToast(message, type = 'success') {
  if (!isBrowser) return;
  window.dispatchEvent(new CustomEvent('hc_toast', { detail: { message, type } }));
}

// Signup function - calls backend API
export async function signup({ email, display_name, password, confirm_password }) {
  try {
    // Basic validation
    if (password !== confirm_password) {
      emitToast('Passwords do not match', 'error');
      return { success: false, error: 'Passwords do not match' };
    }

    const response = await fetch(`${API_URL}/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, display_name, password }),
    });

    const data = await response.json();

    if (response.ok && data.success) {
      // Only store token, user data will be fetched from backend
      if (isBrowser) localStorage.setItem(TOKEN_KEY, data.token);
      emitToast('Account created successfully!', 'success');
      return { success: true };
    } else {
      emitToast(data.error || 'Signup failed', 'error');
      return { success: false, error: data.error || 'Signup failed' };
    }
  } catch (error) {
    console.error('Signup error:', error);
    emitToast('Connection error. Please check if the server is running.', 'error');
    return { success: false, error: 'Connection error. Please check if the server is running.' };
  }
}

// Login function - calls backend API
export async function login({ email, password }) {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok && data.success) {
      // Only store token, user data will be fetched from backend
      if (isBrowser) localStorage.setItem(TOKEN_KEY, data.token);
      emitToast('Welcome back!', 'success');
      return { success: true };
    } else {
      emitToast(data.error || 'Login failed', 'error');
      return { success: false, error: data.error || 'Login failed' };
    }
  } catch (error) {
    console.error('Login error:', error);
    emitToast('Connection error. Please check if the server is running.', 'error');
    return { success: false, error: 'Connection error. Please check if the server is running.' };
  }
}

export function logout() {
  if (isBrowser) localStorage.removeItem(TOKEN_KEY);
}

// Fetch current user from backend API (MongoDB)
export async function currentUser() {
  try {
    const token = isBrowser ? localStorage.getItem(TOKEN_KEY) : null;
    
    if (!token) return null;

    const response = await fetch(`${API_URL}/me`, {
      method: 'GET',
      headers: {
        'token': token,
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();
    
    if (response.ok && data.success) {
      return data.user;
    }
    
    // If token is invalid (401), clear it
    if (response.status === 401 || !data.success) {
      if (isBrowser) localStorage.removeItem(TOKEN_KEY);
    }
    
    return null;
  } catch (e) {
    console.error('Error fetching user:', e);
    return null;
  }
}

// Check if user is authenticated (token exists)
export function isAuthenticated() {
  return isBrowser ? !!localStorage.getItem(TOKEN_KEY) : false;
}
