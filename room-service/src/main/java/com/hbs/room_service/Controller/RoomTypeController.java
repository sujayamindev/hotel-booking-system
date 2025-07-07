package com.hbs.room_service.Controller;

import com.hbs.room_service.Data.RoomType;
import com.hbs.room_service.Service.RoomTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class RoomTypeController {

    @Autowired
    private RoomTypeService roomTypeService;

    // Get all room types
    @GetMapping(path = "/room-types")
    public List<RoomType> getAllRoomTypes() {
        return roomTypeService.getAllRoomTypes();
    }

    // Get room type by ID
    @GetMapping(path = "/room-types/{id}")
    public RoomType getRoomTypeById(@PathVariable int id) {
        return roomTypeService.getRoomTypeById(id);
    }

    // Get room types by hotel ID
    @GetMapping(path = "/room-types/hotel/{hotelId}")
    public List<RoomType> getRoomTypesByHotelId(@PathVariable int hotelId) {
        return roomTypeService.getRoomTypesByHotelId(hotelId);
    }

    // Search room types by hotel ID and capacity
    @GetMapping(path = "/room-types/search", params = {"hotelId", "capacity"})
    public List<RoomType> searchRoomTypesByHotelIdAndCapacity(@RequestParam int hotelId, @RequestParam int capacity) {
        return roomTypeService.searchRoomTypesByHotelIdAndCapacity(hotelId, capacity);
    }

    // Get total number of rooms for a specific room type
    @GetMapping(path = "/room-types/{id}/total-rooms")
    public int getTotalRoomsByRoomTypeId(@PathVariable int id) {
        return roomTypeService.getTotalRoomsByRoomTypeId(id);
    }

    // Add a new room type
    @PostMapping(path = "/room-types")
    public RoomType addRoomType(@RequestBody RoomType roomType) {
        return roomTypeService.addRoomType(roomType);
    }

    // Update an existing room type
    @PutMapping(path = "/room-types/{id}")
    public RoomType updateRoomType(@PathVariable int id, @RequestBody RoomType roomType) {
        return roomTypeService.updateRoomType(id, roomType);
    }

    // Delete a room type by ID
    @DeleteMapping(path = "/room-types/{id}")
    public void deleteRoomType(@PathVariable int id) {
        roomTypeService.deleteRoomType(id);
    }
}
