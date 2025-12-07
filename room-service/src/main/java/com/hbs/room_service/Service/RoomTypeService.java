package com.hbs.room_service.Service;

import com.hbs.room_service.Data.RoomType;
import com.hbs.room_service.Data.RoomTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class RoomTypeService {

    @Autowired
    private RoomTypeRepository roomTypeRepository;

    @Autowired
    private RoomService roomService;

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

    // Add a new room type
    public RoomType addRoomType(RoomType roomType) {
        return roomTypeRepository.save(roomType);
    }

    // Update an existing room type
    public RoomType updateRoomType(int id, RoomType roomType) {
        if (roomTypeRepository.existsById(id)) {
            return roomTypeRepository.save(roomType);
        } else {
            throw new RuntimeException("Room type not found with ID: " + id);
        }
    }

    // Delete a room type by ID (also deletes associated rooms)
    @Transactional
    public void deleteRoomType(int id) {
        if (roomTypeRepository.existsById(id)) {
            // First delete all rooms associated with this room type
            roomService.deleteRoomsByRoomTypeId(id);
            // Then delete the room type itself
            roomTypeRepository.deleteById(id);
        } else {
            throw new RuntimeException("Room type not found with ID: " + id);
        }
    }   

    // Check if a room type name exists within a hotel
    public boolean roomTypeNameExists(int hotelId, String type) {
        return roomTypeRepository.existsByHotelIdAndType(hotelId, type);
    }
}
