package com.hbs.api_gateway.Controller;

import com.hbs.api_gateway.config.ServiceUrlsConfig;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.Map;

/**
 * Creates a booking and its payment in one call.
 *
 * The server decides everything that matters: the room type must belong to the hotel and fit the guests,
 * a room of that type must be free for every night of the stay, and the amount is the room type's
 * nightly price times the number of nights. A price sent by the client is ignored.
 * Rooms are booked per room type and date range; no individual room is assigned.
 */
@RestController
public class CreateBookingController {

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private ServiceUrlsConfig serviceUrls;

    @PostMapping(path = "/api/create-booking")
    public ResponseEntity<?> createBooking(@RequestBody Map<String, Object> bookingRequest, HttpServletRequest request) {

        Integer userId = toInt(bookingRequest.get("userId"));
        if (userId == null || userId <= 0) {
            return ResponseEntity.badRequest().body("Missing or invalid userId");
        }
        // Users book for themselves; only an admin may book on someone else's behalf
        Object callerId = request.getAttribute("userId");
        boolean callerIsAdmin = "admin".equalsIgnoreCase(String.valueOf(request.getAttribute("userType")));
        if (!callerIsAdmin && (callerId == null || !userId.equals(callerId))) {
            return ResponseEntity.status(403).body("You can only book for your own account");
        }

        Integer hotelId = toInt(bookingRequest.get("hotelId"));
        Integer roomTypeId = toInt(bookingRequest.get("roomTypeId"));
        Integer guests = toInt(bookingRequest.get("guests"));
        if (hotelId == null || hotelId <= 0) {
            return ResponseEntity.badRequest().body("Missing or invalid hotelId");
        }
        if (roomTypeId == null || roomTypeId <= 0) {
            return ResponseEntity.badRequest().body("Missing or invalid roomTypeId");
        }
        if (guests == null || guests <= 0) {
            return ResponseEntity.badRequest().body("Missing or invalid guests");
        }

        LocalDate checkIn;
        LocalDate checkOut;
        try {
            checkIn = LocalDate.parse(String.valueOf(bookingRequest.get("checkIn")));
            checkOut = LocalDate.parse(String.valueOf(bookingRequest.get("checkOut")));
        } catch (DateTimeParseException e) {
            return ResponseEntity.badRequest().body("checkIn and checkOut must be dates like 2027-01-31");
        }
        if (checkIn.isBefore(LocalDate.now())) {
            return ResponseEntity.badRequest().body("Check-in cannot be in the past");
        }
        long nights = ChronoUnit.DAYS.between(checkIn, checkOut);
        if (nights <= 0) {
            return ResponseEntity.badRequest().body("Check-out must be after check-in");
        }

        // --- Room type: must exist, belong to the hotel and fit the guests ---
        String roomServiceUrl = serviceUrls.getRoomServiceUrl();
        Map<?, ?> roomType = restTemplate.getForObject(roomServiceUrl + "/room-types/" + roomTypeId, Map.class);
        if (roomType == null) {
            return ResponseEntity.status(404).body("Room type not found");
        }
        if (!hotelId.equals(toInt(roomType.get("hotelId")))) {
            return ResponseEntity.badRequest().body("Room type does not belong to this hotel");
        }
        Integer capacity = toInt(roomType.get("capacity"));
        if (capacity == null || guests > capacity) {
            return ResponseEntity.badRequest().body("Too many guests for this room type");
        }
        Object nightlyPrice = roomType.get("price");
        if (!(nightlyPrice instanceof Number)) {
            return ResponseEntity.status(500).body("Room type has no price");
        }
        double amount = ((Number) nightlyPrice).doubleValue() * nights;

        // --- Availability for these dates, checked before anything is saved ---
        Integer totalRooms = toInt(roomType.get("totalRooms"));
        Integer bookedRooms = restTemplate.getForObject(
                serviceUrls.getBookingServiceUrl() + "/bookings/availability?roomTypeId=" + roomTypeId
                        + "&checkIn=" + checkIn + "&checkOut=" + checkOut, Integer.class);
        if (totalRooms == null || bookedRooms == null || bookedRooms >= totalRooms) {
            return ResponseEntity.status(409).body("No rooms of this type are free for those dates");
        }

        // --- Create the booking ---
        Map<String, Object> bookingData = new HashMap<>();
        bookingData.put("userId", userId);
        bookingData.put("hotelId", hotelId);
        bookingData.put("roomTypeId", roomTypeId);
        bookingData.put("checkIn", checkIn.toString());
        bookingData.put("checkOut", checkOut.toString());
        bookingData.put("guests", guests);
        String bookingsUrl = serviceUrls.getBookingServiceUrl() + "/bookings";
        Map<?, ?> booking = restTemplate.postForObject(bookingsUrl, bookingData, Map.class);
        Integer bookingId = booking == null ? null : toInt(booking.get("bookingId"));
        if (bookingId == null) {
            return ResponseEntity.status(500).body("Failed to create booking");
        }

        // --- Take the payment; undo the booking if it fails ---
        Map<String, Object> paymentData = new HashMap<>();
        paymentData.put("bookingId", bookingId);
        paymentData.put("userId", userId);
        paymentData.put("cardHolderName", bookingRequest.get("cardHolderName"));
        paymentData.put("amount", amount);
        Map<?, ?> payment;
        try {
            payment = restTemplate.postForObject(serviceUrls.getPaymentServiceUrl() + "/payments", paymentData, Map.class);
        } catch (RestClientException e) {
            payment = null;
        }
        if (payment == null) {
            try {
                restTemplate.delete(bookingsUrl + "/" + bookingId);
            } catch (RestClientException ignored) {
                // The booking stays; an admin can remove it from the dashboard
            }
            return ResponseEntity.status(502).body("Payment failed, booking cancelled");
        }

        Map<String, Object> result = new HashMap<>();
        result.put("booking", booking);
        result.put("payment", payment);
        result.put("nights", nights);
        result.put("amount", amount);
        return ResponseEntity.ok(result);
    }

    /** Accepts JSON numbers and numeric strings; anything else is null. */
    private static Integer toInt(Object value) {
        if (value instanceof Integer) {
            return (Integer) value;
        }
        if (value instanceof Number) {
            double d = ((Number) value).doubleValue();
            return d == Math.rint(d) && Math.abs(d) <= Integer.MAX_VALUE ? (int) d : null;
        }
        if (value instanceof String) {
            try {
                return Integer.parseInt(((String) value).trim());
            } catch (NumberFormatException e) {
                return null;
            }
        }
        return null;
    }
}
