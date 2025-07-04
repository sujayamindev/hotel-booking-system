package com.hbs.api_gateway.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
public class CreateBookingController {

    @Autowired
    private RestTemplate restTemplate;

    @PostMapping(path = "/api/create-booking")
    public ResponseEntity<?> createBooking(@RequestBody Map<String, Object> bookingRequest) {
        // Extract booking data from request
        Map<String, Object> bookingData = new HashMap<>();
        // Convert userId to int if present and not null
        Object userIdObj = bookingRequest.get("userId");
        Integer userId = null;
        if (userIdObj instanceof Integer) {
            userId = (Integer) userIdObj;
        } else if (userIdObj instanceof String) {
            try {
                userId = Integer.parseInt((String) userIdObj);
            } catch (NumberFormatException e) {
                return ResponseEntity.badRequest().body("Invalid userId");
            }
        }
        if (userId == null || userId == 0) {
            return ResponseEntity.badRequest().body("Missing or invalid userId");
        }
        bookingData.put("userId", userId);
        bookingData.put("hotelId", bookingRequest.get("hotelId"));
        bookingData.put("roomTypeId", bookingRequest.get("roomTypeId"));
        bookingData.put("checkIn", bookingRequest.get("checkIn"));
        bookingData.put("checkOut", bookingRequest.get("checkOut"));
        bookingData.put("guests", bookingRequest.get("guests"));
        // Optionally add createdAt if needed
        // Add price if present
        if (bookingRequest.get("price") != null) {
            bookingData.put("price", bookingRequest.get("price"));
        }

        // Call booking-service to create booking
        String bookingServiceUrl = "http://localhost:8083/bookings";
        ResponseEntity<Map> bookingResponse = restTemplate.postForEntity(bookingServiceUrl, bookingData, Map.class);
        if (!bookingResponse.getStatusCode().is2xxSuccessful()) {
            return ResponseEntity.status(500).body("Failed to create booking");
        }
        Map booking = bookingResponse.getBody();
        int bookingId = (int) booking.get("bookingId");

        // Prepare payment data
        Map<String, Object> paymentData = new HashMap<>();
        paymentData.put("bookingId", bookingId);
        paymentData.put("userId", userId);
        paymentData.put("cardHolderName", bookingRequest.get("cardHolderName"));
        // Use actual price if present
        Object priceObj = bookingRequest.get("price");
        double amount = 0.0;
        if (priceObj instanceof Number) {
            amount = ((Number) priceObj).doubleValue();
        } else if (priceObj instanceof String) {
            try {
                amount = Double.parseDouble((String) priceObj);
            } catch (NumberFormatException ignored) {}
        }
        paymentData.put("amount", amount);

        // Call payment-service to process payment
        String paymentServiceUrl = "http://localhost:8084/payments";
        ResponseEntity<Map> paymentResponse = restTemplate.postForEntity(paymentServiceUrl, paymentData, Map.class);
        if (!paymentResponse.getStatusCode().is2xxSuccessful()) {
            return ResponseEntity.status(500).body("Failed to process payment");
        }
        Map payment = paymentResponse.getBody();

        // Get rooms by hotel id, room type id, and status
        String roomServiceUrl = "http://localhost:8082/rooms/search";
        roomServiceUrl += "?hotelId=" + bookingData.get("hotelId") +
                          "&roomTypeId=" + bookingData.get("roomTypeId") +
                          "&status=available";
        ResponseEntity<List> roomsResponse = restTemplate.getForEntity(roomServiceUrl, List.class);

        // Assign room to booking
        List<Map<String, Object>> rooms = roomsResponse.getBody();
        Map<String, Object> room = rooms.get(0); // Get the first available room
        // Safely parse roomId and roomNumber
        int roomId = 0;
        int roomNumber = 0;
        Object roomIdObj = room.get("roomId");
        if (roomIdObj instanceof Integer) {
            roomId = (Integer) roomIdObj;
        } else if (roomIdObj instanceof String) {
            try {
                roomId = Integer.parseInt((String) roomIdObj);
            } catch (NumberFormatException e) {
                return ResponseEntity.status(500).body("Invalid roomId returned from room service");
            }
        }
        Object roomNumberObj = room.get("roomNumber");
        if (roomNumberObj instanceof Integer) {
            roomNumber = (Integer) roomNumberObj;
        } else if (roomNumberObj instanceof String) {
            try {
                roomNumber = Integer.parseInt((String) roomNumberObj);
            } catch (NumberFormatException e) {
                return ResponseEntity.status(500).body("Invalid roomNumber returned from room service");
            }
        }

        // Update room availability
        String updateRoomUrl = "http://localhost:8082/rooms/updateStatus?roomId=" + roomId + "&status=booked";
        ResponseEntity<Map> updateRoomResponse = restTemplate.postForEntity(updateRoomUrl, null, Map.class);
        if (!updateRoomResponse.getStatusCode().is2xxSuccessful()) {
            return ResponseEntity.status(500).body("Failed to update room status");
        }
        Map updatedRoom = updateRoomResponse.getBody();

        // Return combined response
        Map<String, Object> result = new HashMap<>();
        result.put("booking", booking);
        result.put("payment", payment);
        result.put("room", updatedRoom);
        return ResponseEntity.ok(result);
    }

}
