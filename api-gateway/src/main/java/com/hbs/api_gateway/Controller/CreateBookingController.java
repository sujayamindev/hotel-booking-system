package com.hbs.api_gateway.Controller;

import com.hbs.api_gateway.config.ServiceUrlsConfig;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.ResponseEntity;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
public class CreateBookingController {

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private ServiceUrlsConfig serviceUrls;

    @PostMapping(path = "/api/create-booking")
    public ResponseEntity<?> createBooking(@RequestBody Map<String, Object> bookingRequest, HttpServletRequest request) {

        // Parse userId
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
        // Users book for themselves; only an admin may book on someone else's behalf
        Object callerId = request.getAttribute("userId");
        boolean callerIsAdmin = "admin".equalsIgnoreCase(String.valueOf(request.getAttribute("userType")));
        if (!callerIsAdmin && (callerId == null || !userId.equals(callerId))) {
            return ResponseEntity.status(403).body("You can only book for your own account");
        }

        // Parse hotelId
        Object hotelId = bookingRequest.get("hotelId");
        if (hotelId == null) {
            return ResponseEntity.badRequest().body("Missing hotelId");
        }

        // Parse roomTypeId
        Object roomTypeId = bookingRequest.get("roomTypeId");
        if (roomTypeId == null) {
            return ResponseEntity.badRequest().body("Missing roomTypeId");
        }

        // Parse checkIn
        Object checkIn = bookingRequest.get("checkIn");
        if (checkIn == null) {
            return ResponseEntity.badRequest().body("Missing checkIn");
        }

        // Parse checkOut
        Object checkOut = bookingRequest.get("checkOut");
        if (checkOut == null) {
            return ResponseEntity.badRequest().body("Missing checkOut");
        }

        // Parse guests
        Object guests = bookingRequest.get("guests");
        if (guests == null) {
            return ResponseEntity.badRequest().body("Missing guests");
        }

        // Parse price (optional)
        Object priceObj = bookingRequest.get("price");
        Double price = null;
        if (priceObj != null) {
            if (priceObj instanceof Number) {
                price = ((Number) priceObj).doubleValue();
            } else if (priceObj instanceof String) {
                try {
                    price = Double.parseDouble((String) priceObj);
                } catch (NumberFormatException e) {
                    return ResponseEntity.badRequest().body("Invalid price");
                }
            }
        }

        // Parse cardHolderName (optional for payment)
        Object cardHolderName = bookingRequest.get("cardHolderName");

        // --- Prepare booking data map ---
        Map<String, Object> bookingData = new HashMap<>();
        bookingData.put("userId", userId);
        bookingData.put("hotelId", hotelId);
        bookingData.put("roomTypeId", roomTypeId);
        bookingData.put("checkIn", checkIn);
        bookingData.put("checkOut", checkOut);
        bookingData.put("guests", guests);
        if (price != null) {
            bookingData.put("price", price);
        }

        // --- Call booking-service to create booking ---
        String bookingServiceUrl = serviceUrls.getBookingServiceUrl() + "/bookings";
        ResponseEntity<Map> bookingResponse = restTemplate.postForEntity(bookingServiceUrl, bookingData, Map.class);
        if (!bookingResponse.getStatusCode().is2xxSuccessful()) {
            return ResponseEntity.status(500).body("Failed to create booking");
        }
        Map booking = bookingResponse.getBody();
        int bookingId = (int) booking.get("bookingId");

        // --- Prepare payment data ---
        Map<String, Object> paymentData = new HashMap<>();
        paymentData.put("bookingId", bookingId);
        paymentData.put("userId", userId);
        paymentData.put("cardHolderName", cardHolderName);
        paymentData.put("amount", price != null ? price : 0.0);

        // --- Call payment-service to process payment ---
        String paymentServiceUrl = serviceUrls.getPaymentServiceUrl() + "/payments";
        ResponseEntity<Map> paymentResponse = restTemplate.postForEntity(paymentServiceUrl, paymentData, Map.class);
        if (!paymentResponse.getStatusCode().is2xxSuccessful()) {
            return ResponseEntity.status(500).body("Failed to process payment");
        }
        Map payment = paymentResponse.getBody();

        // --- Get rooms by hotel id, room type id, and status ---
        String roomServiceUrl = serviceUrls.getRoomServiceUrl() + "/rooms/search";
        roomServiceUrl += "?hotelId=" + hotelId +
                          "&roomTypeId=" + roomTypeId +
                          "&status=available";
        ResponseEntity<List> roomsResponse = restTemplate.getForEntity(roomServiceUrl, List.class);

        // --- Assign room to booking (parse after service call) ---
        List<Map<String, Object>> rooms = roomsResponse.getBody();
        if (rooms == null || rooms.isEmpty()) {
            return ResponseEntity.status(404).body("No available rooms found");
        }
        Map<String, Object> room = rooms.get(0); // Get the first available room

        // Parse roomId
        int roomId = 0;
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

        // Parse roomNumber
        int roomNumber = 0;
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

        // --- Update room availability ---
        String updateRoomUrl = serviceUrls.getRoomServiceUrl() + "/rooms/updateStatus?roomId=" + roomId + "&status=booked";
        ResponseEntity<Map> updateRoomResponse = restTemplate.exchange(updateRoomUrl, org.springframework.http.HttpMethod.PUT, null, Map.class);
        if (!updateRoomResponse.getStatusCode().is2xxSuccessful()) {
            return ResponseEntity.status(500).body("Failed to update room status");
        }
        Map updatedRoom = updateRoomResponse.getBody();

        // --- Return combined response ---
        Map<String, Object> result = new HashMap<>();
        result.put("booking", booking);
        result.put("payment", payment);
        result.put("room", updatedRoom);
        return ResponseEntity.ok(result);
    }

}
