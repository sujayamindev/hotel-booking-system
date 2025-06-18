package com.hbs.room_service.Service;

import com.hbs.room_service.Data.RoomType;
import com.hbs.room_service.Data.RoomTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoomTypeService {

    @Autowired
    private RoomTypeRepository roomTypeRepository;

    // Get all room types
    public List<RoomType> getAllRoomTypes() {
        return roomTypeRepository.findAll();
    }

    // Get room type by ID
    public RoomType getRoomTypeById(int id) {
        return roomTypeRepository.findById(id).orElse(null);
    }

    // Get room types by hotel ID
    public List<RoomType> getRoomTypesByHotelId(int hotelId) {
        return roomTypeRepository.findByHotelId(hotelId);
    }

    // Search room types by hotel ID and capacity
    public List<RoomType> searchRoomTypesByHotelIdAndCapacity(int hotelId, int capacity) {
        return roomTypeRepository.findByHotelIdAndCapacity(hotelId, capacity);
    }

    // Get total number of rooms for a specific room type
    public int getTotalRoomsByRoomTypeId(int id) {
        return roomTypeRepository.getTotalRooms(id);
    }

}
