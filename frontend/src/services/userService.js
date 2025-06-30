import axios from 'axios';

const API_URL = 'http://localhost:8080/api/user-service';

// Create an axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Important for CORS and cookies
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
    // The backend should set an httpOnly cookie here
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    }
    throw 'An error occurred during login';
  }
};

export const logout = async () => {
  // Optionally call a logout endpoint to clear the cookie on the server
  await api.post('/logout');
};

export const getCurrentUser = async () => {
  // Fetch user info from the backend using the httpOnly cookie
  try {
    const response = await api.get('/me'); // or '/profile' depending on your backend
    return response.data;
  } catch (error) {
    return null;
  }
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
