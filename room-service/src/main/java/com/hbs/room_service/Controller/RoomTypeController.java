package com.hbs.room_service.Controller;

import com.hbs.room_service.Data.RoomType;
import com.hbs.room_service.Service.RoomTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
public class RoomTypeController {

    @Autowired
    private RoomTypeService roomTypeService;

    // Get all room types
    @GetMapping(path = "/room-types")
    public List<RoomType> getAllRoomTypes() {
        return roomTypeService.getAllRoomTypes();
    }

    // Get the amenity flags of every room type (homepage Amenities section)
    @GetMapping(path = "/room-types/amenities")
    public List<Map<String, Boolean>> getAvailableAmenities() {
        return roomTypeService.getAllRoomTypes().stream().map(rt -> {
            Map<String, Boolean> amenities = new LinkedHashMap<>();
            amenities.put("hasAc", rt.isHasAc());
            amenities.put("hasWifi", rt.isHasWifi());
            amenities.put("hasTv", rt.isHasTv());
            amenities.put("hasMinibar", rt.isHasMinibar());
            amenities.put("hasBalcony", rt.isHasBalcony());
            amenities.put("hasKitchenette", rt.isHasKitchenette());
            amenities.put("hasJacuzzi", rt.isHasJacuzzi());
            amenities.put("hasSafe", rt.isHasSafe());
            return amenities;
        }).toList();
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
    public Object addRoomType(@RequestBody RoomType roomType) {
        String validationError = validateRoomTypeFields(roomType, false);
        if (validationError != null) {
            return org.springframework.http.ResponseEntity.badRequest().body(validationError);
        }
        if (roomTypeService.roomTypeNameExists(roomType.getHotelId(), roomType.getType())) {
            return org.springframework.http.ResponseEntity.badRequest().body("Room type name already exists for this hotel");
        }
        return roomTypeService.addRoomType(roomType);
    }

    // Update an existing room type
    @PutMapping(path = "/room-types/{id}")
    public Object updateRoomType(@PathVariable int id, @RequestBody RoomType roomType) {
        String validationError = validateRoomTypeFields(roomType, true);
        if (validationError != null) {
            return org.springframework.http.ResponseEntity.badRequest().body(validationError);
        }
        RoomType existingRoomType = roomTypeService.getRoomTypeById(id);
        if (existingRoomType != null && roomType.getType() != null && !roomType.getType().equals(existingRoomType.getType())) {
            if (roomTypeService.roomTypeNameExists(roomType.getHotelId(), roomType.getType())) {
                return org.springframework.http.ResponseEntity.badRequest().body("Room type name already exists for this hotel");
            }
        }
        return roomTypeService.updateRoomType(id, roomType);
    }

    // Delete a room type by ID
    @DeleteMapping(path = "/room-types/{id}")
    public org.springframework.http.ResponseEntity<?> deleteRoomType(@PathVariable int id) {
        try {
            roomTypeService.deleteRoomType(id);
            return org.springframework.http.ResponseEntity.ok().body("Room type and associated rooms deleted successfully");
        } catch (RuntimeException e) {
            return org.springframework.http.ResponseEntity.status(404).body(e.getMessage());
        } catch (Exception e) {
            return org.springframework.http.ResponseEntity.status(500).body("Failed to delete room type: " + e.getMessage());
        }
    }

    // Utility method to validate room type fields for add and update
    private String validateRoomTypeFields(RoomType roomType, boolean isUpdate) {
        if (roomType.getHotelId() <= 0) return "Hotel ID is required and must be positive";
        if (roomType.getType() == null || roomType.getType().trim().isEmpty()) return "Room type is required";
        if (roomType.getCapacity() <= 0) return "Capacity must be positive";
        if (roomType.getPrice() < 0) return "Price must be non-negative";
        if (roomType.getTotalRooms() < 0) return "Total rooms must be non-negative";
        return null;
    }
}
