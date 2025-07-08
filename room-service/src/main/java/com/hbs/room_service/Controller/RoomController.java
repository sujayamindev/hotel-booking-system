package com.hbs.room_service.Controller;

import com.hbs.room_service.Data.Room;
import com.hbs.room_service.Service.RoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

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

    // Get rooms by hotel id, room type id, and status
    @GetMapping(path = "/rooms/search", params = {"hotelId", "roomTypeId", "status"})
    public List<Room> getRoomsByHotelIdAndRoomTypeIdAndStatus(String hotelId, String roomTypeId, String status) {
        return roomService.getRoomsByHotelIdAndRoomTypeIdAndStatus(hotelId, roomTypeId, status);
    }

    // Update room status
    @PutMapping(path = "/rooms/updateStatus", params = {"roomId", "status"})
    public Room updateRoomStatus(int roomId, String status) {
        return roomService.updateRoomStatus(roomId, status);
    }


    // Add a new room
    @PostMapping(path = "/rooms")
    public Room addRoom(Room room) {
        return roomService.addRoom(room);
    }

    // Update an existing room
    @PutMapping(path = "/rooms/{id}")
    public Room updateRoom(int id, Room room) {
        return roomService.updateRoom(id, room);
    }

    // Delete a room by ID
    @DeleteMapping(path = "/rooms/{id}")
    public void deleteRoom(@PathVariable int id) {
        roomService.deleteRoom(id);
    }
}
