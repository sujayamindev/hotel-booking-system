package com.hbs.room_service.Controller;

import com.hbs.room_service.Data.Room;
import com.hbs.room_service.Service.RoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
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

    // Get room by ID
    @GetMapping(path = "/rooms/{id}")
    public Room getRoomById(@PathVariable int id) {
        return roomService.getRoomById(id);
    }

    // Get rooms by hotel id
    @GetMapping(path = "/rooms/hotel/{hotelId}")
    public List<Room> getRoomsByHotelId(@PathVariable int hotelId) {
        return roomService.getRoomsByHotelId(hotelId);
    }

    // Get rooms by room type id
    @GetMapping(path = "/rooms/room-type/{roomTypeId}")
    public List<Room> getRoomsByRoomTypeId(@PathVariable int roomTypeId) {
        return roomService.getRoomsByRoomTypeId(roomTypeId);
    }

    // Get room ids by status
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
    public ResponseEntity<?> addRoom(@RequestBody Room room) {
        String validationError = validateRoomFields(room, false);
        if (validationError != null) {
            return ResponseEntity.badRequest().body(validationError);
        }
        return ResponseEntity.ok(roomService.addRoom(room));
    }

    // Update an existing room
    @PutMapping(path = "/rooms/{id}")
    public ResponseEntity<?> updateRoom(@PathVariable int id, @RequestBody Room room) {
        String validationError = validateRoomFields(room, true);
        if (validationError != null) {
            return ResponseEntity.badRequest().body(validationError);
        }
        return ResponseEntity.ok(roomService.updateRoom(id, room));
    }

    // Delete a room by ID
    @DeleteMapping(path = "/rooms/{id}")
    public void deleteRoom(@PathVariable int id) {
        roomService.deleteRoom(id);
    }

    // Utility method to validate room fields for add and update
    private String validateRoomFields(Room room, boolean isUpdate) {
        if (room.getHotelId() <= 0) return "Hotel ID is required and must be positive";
        if (room.getRoomTypeId() <= 0) return "Room Type ID is required and must be positive";
        if (room.getRoomNumber() <= 0) return "Room number is required and must be positive";
        if (room.getStatus() == null || room.getStatus().trim().isEmpty()) return "Status is required";
        return null;
    }
}
