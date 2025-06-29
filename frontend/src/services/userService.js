import axios from 'axios';

const API_URL = 'http://localhost:8080/api/user-service';

// Create an axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Important for CORS
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

export const login = async (email, password) => {
  try {
    const response = await api.post('/login', {
      email,
      password
    });
    
    // Store user data in localStorage
    if (response.data) {
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    }
    throw 'An error occurred during login';
  }
};

export const logout = () => {
  localStorage.removeItem('user');
};

export const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  if (userStr) return JSON.parse(userStr);
  return null;
};

export const signup = async (user) => {
  try {
    const response = await api.post('/signup', user);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw error.response.data.message || error.response.data;
    }
    throw 'Signup failed.';
  }
};
