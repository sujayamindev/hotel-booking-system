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
}
