import axios from 'axios';
import { API_CONFIG, createAuthenticatedApi } from '../config/api';
import { getToken } from '../utils/auth';

// Create authenticated API instance for booking operations
const api = createAuthenticatedApi(API_CONFIG.BOOKING_SERVICE);

// Helper to get auth headers for axios calls
const getAuthHeaders = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getBookingCount = async (roomTypeId, checkIn, checkOut) => {
  try {
    const response = await axios.get(`${API_CONFIG.BOOKING_SERVICE}/bookings/availability`, {
      params: {
        roomTypeId,
        checkIn,
        checkOut
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching room types:', error);
    throw error;
  }
};

export const createBooking = async (userId, hotelId, roomTypeId, checkIn, checkOut, guests, cardHolderName, price) => {
  try {
    const response = await axios.post(API_CONFIG.GATEWAY.CREATE_BOOKING, {
      userId,
      hotelId,
      roomTypeId,
      checkIn,
      checkOut,
      guests,
      cardHolderName,
      price // Pass price to backend
    }, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    }
    throw 'An error occurred during saving the booking'
  } 
}

export const deleteBooking = async (id) => {
  try {
    const response = await api.delete(`/bookings/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to delete booking.';
  }
};

export const getAllBookings = async () => {
  try {
    const response = await api.get('/bookings');
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to fetch bookings.';
  }
};

export const updateBooking = async (id, booking) => {
  try {
    const response = await api.put(`/bookings/${id}`, booking);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to update booking.';
  }
};

export const getBookingsByUser = async (userId) => {
  try {
    const response = await api.get(`/bookings/user/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to fetch user bookings.';
  }
};