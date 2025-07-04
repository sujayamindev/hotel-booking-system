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
}
