import axios from 'axios';

const API_URL = 'http://localhost:8082/api/room-service';

export const getHotels = async () => {
  try {
    const response = await axios.get(`${API_URL}/hotels`);
    return response.data;
  } catch (error) {
    console.error('Error fetching hotels:', error);
    throw error;
  }
};

export const getHotelById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/hotels/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching hotel:', error);
    throw error;
  }
};

export const getRoomTypesByIdAndCapacity = async (hotelId, capacity) => {
  try {
    const response = await axios.get(`${API_URL}/room-types/search`, {
      params: {
        hotelId,
        capacity
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching room types:', error);
    throw error;
  }
};

export const getTotalRoomCountByRoomTypeId = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/room-types/${id}/total-rooms`);
    return response.data;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
};