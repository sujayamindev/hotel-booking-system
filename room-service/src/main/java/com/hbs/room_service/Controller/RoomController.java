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

    /**
     * Retrieves all rooms
     * 
     * @return List of all rooms
     */
    @GetMapping(path = "/rooms")
    public List<Room> getAllRooms() {
        return roomService.getAllRooms();
    }

    /**
     * Retrieves a room by its unique ID
     * 
     * @param id The room's unique identifier
     * @return Room object
     */
    @GetMapping(path = "/rooms/{id}")
    public Room getRoomById(@PathVariable int id) {
        return roomService.getRoomById(id);
    }

    /**
     * Retrieves all rooms for a specific hotel
     * 
     * @param hotelId The hotel's unique identifier
     * @return List of rooms belonging to the hotel
     */
    @GetMapping(path = "/rooms/hotel/{hotelId}")
    public List<Room> getRoomsByHotelId(@PathVariable int hotelId) {
        return roomService.getRoomsByHotelId(hotelId);
    }

    /**
     * Retrieves all rooms of a specific room type
     * 
     * @param roomTypeId The room type's unique identifier
     * @return List of rooms matching the room type
     */
    @GetMapping(path = "/rooms/room-type/{roomTypeId}")
    public List<Room> getRoomsByRoomTypeId(@PathVariable int roomTypeId) {
        return roomService.getRoomsByRoomTypeId(roomTypeId);
    }

    /**
     * Retrieves all rooms with a specific status
     * 
     * @param status The room status
     * @return List of rooms with the given status
     */
    @GetMapping(path = "/rooms/status", params = "status")
    public List<Room> getRoomIdsByStatus(String status) {
        return roomService.getRoomIdsByStatus(status);
    }

    /**
     * Searches for rooms by hotel ID, room type ID, and status
     * 
     * @param hotelId The hotel's unique identifier
     * @param roomTypeId The room type's unique identifier
     * @param status The room status
     * @return List of rooms matching all criteria
     */
    @GetMapping(path = "/rooms/search", params = {"hotelId", "roomTypeId", "status"})
    public List<Room> getRoomsByHotelIdAndRoomTypeIdAndStatus(String hotelId, String roomTypeId, String status) {
        return roomService.getRoomsByHotelIdAndRoomTypeIdAndStatus(hotelId, roomTypeId, status);
    }

    /**
     * Updates the status of a room
     * 
     * @param roomId The room's unique identifier
     * @param status New status to set
     * @return Updated room object
     */
    @PutMapping(path = "/rooms/updateStatus", params = {"roomId", "status"})
    public Room updateRoomStatus(int roomId, String status) {
        return roomService.updateRoomStatus(roomId, status);
    }

    /**
     * Adds a new room to the system
     * 
     * @param room Room object to add
     * @return ResponseEntity with created room if successful, validation error otherwise
     */
    @PostMapping(path = "/rooms")
    public ResponseEntity<?> addRoom(@RequestBody Room room) {
        String validationError = validateRoomFields(room, false);
        if (validationError != null) {
            return ResponseEntity.badRequest().body(validationError);
        }
        return ResponseEntity.ok(roomService.addRoom(room));
    }

    /**
     * Updates an existing room's information
     * 
     * @param id ID of the room to update
     * @param room Room object with updated information
     * @return ResponseEntity with updated room if successful, validation error otherwise
     */
    @PutMapping(path = "/rooms/{id}")
    public ResponseEntity<?> updateRoom(@PathVariable int id, @RequestBody Room room) {
        String validationError = validateRoomFields(room, true);
        if (validationError != null) {
            return ResponseEntity.badRequest().body(validationError);
        }
        return ResponseEntity.ok(roomService.updateRoom(id, room));
    }

    /**
     * Deletes a room from the system
     * 
     * @param id ID of the room to delete
     */
    @DeleteMapping(path = "/rooms/{id}")
    public void deleteRoom(@PathVariable int id) {
        roomService.deleteRoom(id);
    }

    /**
     * Validates room field requirements for add and update operations
     * 
     * @param room Room object to validate
     * @param isUpdate true if validating for update operation, false for add
     * @return Validation error message if validation fails, null if all validations pass
     */
    private String validateRoomFields(Room room, boolean isUpdate) {
        if (room.getHotelId() <= 0) return "Hotel ID is required and must be positive";
        if (room.getRoomTypeId() <= 0) return "Room Type ID is required and must be positive";
        if (room.getRoomNumber() <= 0) return "Room number is required and must be positive";
        if (room.getStatus() == null || room.getStatus().trim().isEmpty()) return "Status is required";
        return null;
    }
}
