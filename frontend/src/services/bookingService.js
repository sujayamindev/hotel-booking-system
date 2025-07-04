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

export const saveBooking = async ()