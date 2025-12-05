/**
 * API Configuration
 * Centralized configuration for all API endpoints
 */

import axios from 'axios';
import { getToken, clearAuthData } from '../utils/auth';

// Base URL from environment variable (Vite uses import.meta.env)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

// Service endpoints
export const API_CONFIG = {
  BASE_URL: API_BASE_URL,
  USER_SERVICE: `${API_BASE_URL}/api/user-service`,
  ROOM_SERVICE: `${API_BASE_URL}/api/room-service`,
  BOOKING_SERVICE: `${API_BASE_URL}/api/booking-service`,
  PAYMENT_SERVICE: `${API_BASE_URL}/api/payment-service`,
  
  // API Gateway orchestration endpoints
  GATEWAY: {
    CREATE_BOOKING: `${API_BASE_URL}/api/create-booking`,
    ROOM_AVAILABILITY: `${API_BASE_URL}/api/room-availability`,
    ROOM_TYPE_MANAGE: `${API_BASE_URL}/api/room-types/manage`,
  }
};

/**
 * Create an axios instance with JWT authentication interceptor
 */
export const createAuthenticatedApi = (baseURL) => {
  const api = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  });

  // Request interceptor - add JWT token to requests
  api.interceptors.request.use(
    (config) => {
      const token = getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor - handle 401 errors
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        // Token expired or invalid - clear auth data
        clearAuthData();
        // Optionally redirect to login
        // window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );

  return api;
};

export default API_CONFIG;
