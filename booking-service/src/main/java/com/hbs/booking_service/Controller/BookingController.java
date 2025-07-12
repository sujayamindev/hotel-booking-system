package com.hbs.booking_service.Controller;

import com.hbs.booking_service.Data.Booking;
import com.hbs.booking_service.Service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
public class BookingController {

    @Autowired
    private BookingService bookingService;

    // Get all bookings
    @GetMapping(path = "/bookings")
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }

    // Get bookings by booking ID
    @GetMapping(path = "/bookings/{id}")
    public List<Booking> getBookingsById(@PathVariable int id) {
        return bookingService.getBookingsById(id);
    }

    // Get bookings by user ID
    @GetMapping(path = "/bookings/user/{userId}")
    public List<Booking> getBookingsByUserId(@PathVariable int userId) {
        return bookingService.getBookingsByUserId(userId);
    }

    // Get bookings by hotel ID
    @GetMapping(path = "/bookings/hotel/{hotelId}")
    public List<Booking> getBookingsByHotelId(@PathVariable int hotelId) {
        return bookingService.getBookingsByHotelId(hotelId);
    }

    // Get no of bookings for a specific room type within a date range
    @GetMapping(path = "/bookings/availability", params = {"roomTypeId", "checkIn", "checkOut"})
    public int getBookingsForRoomTypeInDateRange(int roomTypeId, String checkIn, String checkOut) {
        return bookingService.getBookingsForRoomTypeInDateRange(roomTypeId, checkIn, checkOut);
    }

    // Create a new booking
    @PostMapping(path = "/bookings")
    public ResponseEntity<?> createBooking(@RequestBody Booking booking) {
        String validationError = validateBookingFields(booking, false);
        if (validationError != null) {
            return ResponseEntity.badRequest().body(validationError);
        }
        Booking savedBooking = bookingService.saveBooking(booking);
        return ResponseEntity.ok(savedBooking);
    }

    // Edit an existing booking
    @PutMapping(path = "/bookings/{id}")
    public ResponseEntity<?> updateBooking(@PathVariable int id, @RequestBody Booking booking) {
        String validationError = validateBookingFields(booking, true);
        if (validationError != null) {
            return ResponseEntity.badRequest().body(validationError);
        }
        Booking updatedBooking = bookingService.updateBooking(id, booking);
        return ResponseEntity.ok(updatedBooking);
    }

    // Delete a booking by ID
    @DeleteMapping(path = "/bookings/{id}")
    public ResponseEntity<Void> deleteBooking(@PathVariable int id) {
        bookingService.deleteBooking(id);
        return ResponseEntity.noContent().build();
    }

    // Utility method to validate booking fields for create and update
    private String validateBookingFields(Booking booking, boolean isUpdate) {
        if (booking.getUserId() <= 0) return "User ID is required and must be positive";
        if (booking.getHotelId() <= 0) return "Hotel ID is required and must be positive";
        if (booking.getRoomTypeId() <= 0) return "Room Type ID is required and must be positive";
        if (booking.getCheckIn() == null || booking.getCheckIn().trim().isEmpty()) return "Check-in date is required";
        if (booking.getCheckOut() == null || booking.getCheckOut().trim().isEmpty()) return "Check-out date is required";
        if (booking.getGuests() <= 0) return "Number of guests must be positive";
        return null;
    }
}
