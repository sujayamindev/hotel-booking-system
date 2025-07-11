package com.hbs.room_service.Service;

import com.hbs.room_service.Data.Room;
import com.hbs.room_service.Data.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoomService {

    @Autowired
    private RoomRepository roomRepository;

    // Get all rooms
    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    // Get room by ID
    public Room getRoomById(int id) {
        return roomRepository.findById(id).orElse(null);
    }

    // Get room ids based on hotel id
    public List<Room> getRoomsByHotelId(int hotelId) {
        return roomRepository.findByHotelId(hotelId);
    }

    // Get room ids based on room type id
    public List<Room> getRoomsByRoomTypeId(int roomTypeId) {
        return roomRepository.findByRoomTypeId(roomTypeId);
    }

    // Get room ids based on status
    public List<Room> getRoomIdsByStatus(String status) {
        return roomRepository.findByStatus(status);
    }

    // Get rooms by hotel id, room type id, and status
    public List<Room> getRoomsByHotelIdAndRoomTypeIdAndStatus(String hotelId, String roomTypeId, String status) {
        return roomRepository.findByHotelIdAndRoomTypeIdAndStatus(hotelId, roomTypeId, status);
    }

    // Update room status
    public Room updateRoomStatus(int roomId, String status) {
        Room room = roomRepository.findById(roomId).orElseThrow(() -> new RuntimeException("Room not found"));
        room.setStatus(status);
        return roomRepository.save(room);
    }

    // Add a new room
    public Room addRoom(Room room) {
        return roomRepository.save(room);
    }

    // Update an existing room
    public Room updateRoom(int id, Room room) {
        if (roomRepository.existsById(id)) {
            return roomRepository.save(room);
        } else {
            throw new RuntimeException("Room not found with ID: " + id);
        }
    }

    // Delete a room by ID
    public void deleteRoom(int id) {
        if (roomRepository.existsById(id)) {
            roomRepository.deleteById(id);
        } else {
            throw new RuntimeException("Room not found with ID: " + id);
        }
    }
}
