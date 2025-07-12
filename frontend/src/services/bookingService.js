import axios from 'axios';

const API_URL = 'http://localhost:8080/api/booking-service';

export const getBookingCount = async (roomTypeId, checkIn, checkOut) => {
  try {
    const response = await axios.get(`${API_URL}/bookings/availability`, {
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
    const response = await axios.post('http://localhost:8080/api/create-booking', {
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
    const response = await axios.delete(`${API_URL}/bookings/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to delete booking.';
  }
};

export const getAllBookings = async () => {
  try {
    const response = await axios.get(`${API_URL}/bookings`);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to fetch bookings.';
  }
};

export const updateBooking = async (id, booking) => {
  try {
    const response = await axios.put(`${API_URL}/bookings/${id}`, booking);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to update booking.';
  }
};

export const getBookingsByUser = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}/bookings/user/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to fetch user bookings.';
  }
};