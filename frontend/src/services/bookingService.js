import axios from 'axios';
import { API_CONFIG } from '../config/api';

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
    const response = await axios.delete(`${API_CONFIG.BOOKING_SERVICE}/bookings/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to delete booking.';
  }
};

export const getAllBookings = async () => {
  try {
    const response = await axios.get(`${API_CONFIG.BOOKING_SERVICE}/bookings`);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to fetch bookings.';
  }
};

export const updateBooking = async (id, booking) => {
  try {
    const response = await axios.put(`${API_CONFIG.BOOKING_SERVICE}/bookings/${id}`, booking);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to update booking.';
  }
};

export const getBookingsByUser = async (userId) => {
  try {
    const response = await axios.get(`${API_CONFIG.BOOKING_SERVICE}/bookings/user/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to fetch user bookings.';
  }
};