package com.hbs.api_gateway.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;
import java.util.*;

@RestController
public class RoomAvailabilityController {

    @Autowired
    private RestTemplate restTemplate;

    @GetMapping("/api/room-availability")
    public ResponseEntity<?> getRoomAvailability(
        @RequestParam String hotelId,
        @RequestParam int guests,
        @RequestParam String checkIn,
        @RequestParam String checkOut) {

        // Correct endpoint for room-service: /room-types/search?hotelId=...&capacity=...
        String roomTypesUrl = String.format("http://localhost:8082/room-types/search?hotelId=%s&capacity=%d", hotelId, guests);
        List<Map<String, Object>> roomTypes = restTemplate.getForObject(roomTypesUrl, List.class);
        List<Map<String, Object>> result = new ArrayList<>();
        for (Map<String, Object> room : roomTypes) {
            Object roomTypeId = room.get("id") != null ? room.get("id") : room.get("roomTypeId");

            // 2. Get total rooms for this type
            String totalRoomsUrl = String.format("http://localhost:8082/room-types/%s/total-rooms", roomTypeId);
            Integer totalRooms = 0;
            try {
                totalRooms = restTemplate.getForObject(totalRoomsUrl, Integer.class);
            } catch (Exception e) {
                totalRooms = 0;
            }

            // 3. Get booked rooms for this type in date range
            String bookedRoomsUrl = String.format("http://localhost:8083/bookings/availability?roomTypeId=%s&checkIn=%s&checkOut=%s", roomTypeId, checkIn, checkOut);
            Integer bookedRooms = 0;
            try {
                bookedRooms = restTemplate.getForObject(bookedRoomsUrl, Integer.class);
            } catch (Exception e) {
                bookedRooms = 0;
            }
            Map<String, Object> roomWithAvailability = new HashMap<>(room);
            roomWithAvailability.put("totalRooms", totalRooms);
            roomWithAvailability.put("bookedRooms", bookedRooms);
            roomWithAvailability.put("availableRooms", totalRooms - bookedRooms);
            result.add(roomWithAvailability);
        }
        return ResponseEntity.ok(result);
    }
}
