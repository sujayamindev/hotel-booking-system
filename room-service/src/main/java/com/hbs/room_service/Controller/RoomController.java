package com.hbs.room_service.Controller;

import com.hbs.room_service.Data.Room;
import com.hbs.room_service.Service.RoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class RoomController {

    @Autowired
    private RoomService roomService;

    // Get all rooms
    @GetMapping(path = "/rooms")
    public List<Room> getAllRooms() {
        return roomService.getAllRooms();
    }

    // Get room ids based on status
    @GetMapping(path = "/rooms/status", params = "status")
    public List<Room> getRoomIdsByStatus(String status) {
        return roomService.getRoomIdsByStatus(status);
    }
}
