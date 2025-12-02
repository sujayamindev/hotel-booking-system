package com.hbs.api_gateway.Controller;

import com.hbs.api_gateway.config.ServiceUrlsConfig;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import java.util.*;

@RestController
public class RoomTypeManagementController {

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private ServiceUrlsConfig serviceUrls;

    // Add new room type and synchronize rooms
    @PostMapping("/api/room-types/manage")
    public ResponseEntity<?> addRoomTypeAndRooms(@RequestBody Map<String, Object> roomTypeRequest) {
        String roomTypeUrl = serviceUrls.getRoomServiceUrl() + "/room-types";
        ResponseEntity<Map> roomTypeResponse = restTemplate.postForEntity(roomTypeUrl, roomTypeRequest, Map.class);
        if (!roomTypeResponse.getStatusCode().is2xxSuccessful()) {
            return ResponseEntity.status(500).body("Failed to add room type");
        }
        Map roomType = roomTypeResponse.getBody();
        int roomTypeId = (int) (roomType.get("id") != null ? roomType.get("id") : roomType.get("roomTypeId"));
        int hotelId = (int) roomType.get("hotelId");
        int totalRooms = (int) roomType.get("totalRooms");
        // Get all rooms for this room type
        String getRoomsUrl = String.format("%s/rooms/search?hotelId=%d&roomTypeId=%d&status=%s", 
            serviceUrls.getRoomServiceUrl(), hotelId, roomTypeId, "available");
        List<Map<String, Object>> existingRooms = restTemplate.getForObject(getRoomsUrl, List.class);
        int currentCount = existingRooms != null ? existingRooms.size() : 0;
        // Add new rooms if needed
        String createRoomUrl = serviceUrls.getRoomServiceUrl() + "/rooms";
        for (int i = currentCount + 1; i <= totalRooms; i++) {
            Map<String, Object> newRoom = new HashMap<>();
            newRoom.put("hotelId", hotelId);
            newRoom.put("roomTypeId", roomTypeId);
            newRoom.put("roomNumber", String.valueOf(i));
            newRoom.put("status", "available");
            restTemplate.postForEntity(createRoomUrl, newRoom, Map.class);
        }
        return ResponseEntity.ok(roomType);
    }

    // Update existing room type and synchronize rooms
    @PutMapping("/api/room-types/manage/{id}")
    public ResponseEntity<?> updateRoomTypeAndRooms(@PathVariable int id, @RequestBody Map<String, Object> roomTypeRequest) {
        String roomTypeUrl = serviceUrls.getRoomServiceUrl() + "/room-types/" + id;
        ResponseEntity<Map> roomTypeResponse = restTemplate.exchange(roomTypeUrl, org.springframework.http.HttpMethod.PUT, new org.springframework.http.HttpEntity<>(roomTypeRequest), Map.class);
        if (!roomTypeResponse.getStatusCode().is2xxSuccessful()) {
            return ResponseEntity.status(500).body("Failed to update room type");
        }
        Map roomType = roomTypeResponse.getBody();
        int roomTypeId = (int) (roomType.get("id") != null ? roomType.get("id") : roomType.get("roomTypeId"));
        int hotelId = (int) roomType.get("hotelId");
        int totalRooms = (int) roomType.get("totalRooms");
        // Get all rooms for this room type
        String getRoomsUrl = String.format("%s/rooms/search?hotelId=%d&roomTypeId=%d&status=%s", 
            serviceUrls.getRoomServiceUrl(), hotelId, roomTypeId, "available");
        List<Map<String, Object>> existingRooms = restTemplate.getForObject(getRoomsUrl, List.class);
        int currentCount = existingRooms != null ? existingRooms.size() : 0;
        if (totalRooms > currentCount) {
            // Add new rooms
            String createRoomUrl = serviceUrls.getRoomServiceUrl() + "/rooms";
            for (int i = currentCount + 1; i <= totalRooms; i++) {
                Map<String, Object> newRoom = new HashMap<>();
                newRoom.put("hotelId", hotelId);
                newRoom.put("roomTypeId", roomTypeId);
                newRoom.put("roomNumber", String.valueOf(i));
                newRoom.put("status", "available");
                restTemplate.postForEntity(createRoomUrl, newRoom, Map.class);
            }
        } else if (totalRooms < currentCount) {
            // Remove only unbooked rooms
            for (Map<String, Object> room : existingRooms) {
                if (totalRooms >= currentCount) break;
                String status = (String) room.get("status");
                if ("available".equalsIgnoreCase(status)) {
                    int roomId = (int) room.get("roomId");
                    restTemplate.delete(serviceUrls.getRoomServiceUrl() + "/rooms/" + roomId);
                    currentCount--;
                }
            }
        }
        return ResponseEntity.ok(roomType);
    }
}
