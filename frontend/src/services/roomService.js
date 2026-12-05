import axios from 'axios';
import { API_CONFIG, createAuthenticatedApi } from '../config/api';
import { getToken } from '../utils/auth';

// Create authenticated API instance for admin room operations
const authApi = createAuthenticatedApi(API_CONFIG.ROOM_SERVICE);

// Helper to get auth headers
const getAuthHeaders = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Public endpoints (no auth needed)
export const getHotels = async () => {
  try {
    const response = await axios.get(`${API_CONFIG.ROOM_SERVICE}/hotels`);
    return response.data;
  } catch (error) {
    console.error('Error fetching hotels:', error);
    throw error;
  }
};

export const getHotelById = async (id) => {
  try {
    const response = await axios.get(`${API_CONFIG.ROOM_SERVICE}/hotels/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching hotel:', error);
    throw error;
  }
};

export const getRoomTypesByIdAndCapacity = async (hotelId, capacity) => {
  try {
    const response = await axios.get(`${API_CONFIG.ROOM_SERVICE}/room-types/search`, {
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
    const response = await axios.get(`${API_CONFIG.ROOM_SERVICE}/room-types/${id}/total-rooms`);
    return response.data;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
};

export const getRoomAvailability = async (hotelId, guests, checkIn, checkOut) => {
  try {
    const response = await axios.get(API_CONFIG.GATEWAY.ROOM_AVAILABILITY, {
      params: { hotelId, guests, checkIn, checkOut }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching room availability:', error);
    throw error;
  }
};

// Amenity flags of every room type (used by the homepage Amenities section)
export const getAvailableAmenities = async () => {
  try {
    const response = await axios.get(`${API_CONFIG.ROOM_SERVICE}/room-types/amenities`);
    return response.data;
  } catch (error) {
    console.error('Error fetching amenities:', error);
    throw error;
  }
};

export const getRoomTypes = async () => {
  try {
    const response = await axios.get(`${API_CONFIG.ROOM_SERVICE}/room-types`);
    return response.data;
  } catch (error) {
    console.error('Error fetching room types:', error);
    throw error;
  }
};

export const getRoomTypeById = async (id) => {
  try {
    const response = await axios.get(`${API_CONFIG.ROOM_SERVICE}/room-types/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching room type:', error);
    throw error;
  }
};

export const getRooms = async () => {
  try {
    const response = await axios.get(`${API_CONFIG.ROOM_SERVICE}/rooms`);
    return response.data;
  } catch (error) {
    console.error('Error fetching rooms:', error);
    throw error;
  }
};

// Admin endpoints (auth required)
export const createHotel = async (hotelData) => {
  try {
    const response = await authApi.post('/hotels', hotelData);
    return response.data;
  } catch (error) {
    console.error('Error creating hotel:', error);
    throw error;
  }
};

export const updateHotel = async (id, hotelData) => {
  try {
    const response = await authApi.put(`/hotels/${id}`, hotelData);
    return response.data;
  } catch (error) {
    console.error('Error updating hotel:', error);
    throw error;
  }
};

export const deleteHotel = async (id) => {
  try {
    const response = await authApi.delete(`/hotels/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting hotel:', error);
    throw error;
  }
};

export const createRoomType = async (roomTypeData) => {
  try {
    // Use API gateway endpoint for adding room type and synchronizing rooms
    const response = await axios.post(API_CONFIG.GATEWAY.ROOM_TYPE_MANAGE, roomTypeData, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    console.error('Error creating room type:', error);
    throw error;
  }
};

export const updateRoomType = async (id, roomTypeData) => {
  try {
    // Use API gateway endpoint for updating room type and synchronizing rooms
    const response = await axios.put(`${API_CONFIG.GATEWAY.ROOM_TYPE_MANAGE}/${id}`, roomTypeData, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    console.error('Error updating room type:', error);
    throw error;
  }
};

export const deleteRoomType = async (id) => {
  try {
    const response = await authApi.delete(`/room-types/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting room type:', error);
    throw error;
  }
};

export const createRoom = async (roomData) => {
  try {
    const response = await authApi.post('/rooms', roomData);
    return response.data;
  } catch (error) {
    console.error('Error creating room:', error);
    throw error;
  }
};

export const updateRoom = async (id, roomData) => {
  try {
    const response = await authApi.put(`/rooms/${id}`, roomData);
    return response.data;
  } catch (error) {
    console.error('Error updating room:', error);
    throw error;
  }
};

export const deleteRoom = async (id) => {
  try {
    const response = await authApi.delete(`/rooms/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting room:', error);
    throw error;
  }
};

