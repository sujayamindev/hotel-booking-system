/**
 * API Configuration
 * Centralized configuration for all API endpoints
 */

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

export default API_CONFIG;
