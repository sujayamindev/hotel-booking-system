import axios from 'axios';
import { API_CONFIG, createAuthenticatedApi } from '../config/api';
import { setAuthData, clearAuthData, getToken } from '../utils/auth';

// Create authenticated API instance
const api = createAuthenticatedApi(API_CONFIG.USER_SERVICE);

// Create public API instance (no auth needed for login/signup)
const publicApi = axios.create({
  baseURL: API_CONFIG.USER_SERVICE,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

export const login = async (email, password) => {
  try {
    const response = await publicApi.post('/login', {
      email,
      password
    });
    
    // Store JWT token and user data
    const { token, ...userData } = response.data;
    if (token) {
      setAuthData(token, userData);
    }
    
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    }
    throw 'An error occurred during login';
  }
};

export const logout = async () => {
  try {
    // Call logout endpoint (optional, for logging purposes)
    await api.post('/logout');
  } catch (error) {
    // Ignore errors - we'll clear local data anyway
  } finally {
    // Clear local auth data
    clearAuthData();
  }
};

export const getCurrentUser = async () => {
  // Check if we have a token first
  const token = getToken();
  if (!token) {
    return null;
  }
  
  try {
    const response = await api.get('/me');
    return response.data;
  } catch (error) {
    // If token is invalid, clear auth data
    if (error.response?.status === 401) {
      clearAuthData();
    }
    return null;
  }
};

export const signup = async (user) => {
  try {
    const response = await publicApi.post('/signup', user);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw error.response.data.message || error.response.data;
    }
    throw 'Signup failed.';
  }
};

export const getAllUsers = async () => {
  try {
    const response = await api.get('/users');
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to fetch users.';
  }
};

// Admin dashboard: sends the admin's token so the chosen account type (admin/guest) is honoured
export const createUser = async (user) => {
  try {
    const response = await api.post('/signup', user);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw error.response.data.message || error.response.data;
    }
    throw 'User creation failed.';
  }
};

export const updateUser = async (id, user) => {
  try {
    const response = await api.put(`/users/${id}`, user);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to update user.';
  }
};

export const deleteUser = async (id) => {
  try {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to delete user.';
  }
};
