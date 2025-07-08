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

    // Get no of bookings for a specific room type within a date range
    @GetMapping(path = "/bookings/availability", params = {"roomTypeId", "checkIn", "checkOut"})
    public int getBookingsForRoomTypeInDateRange(int roomTypeId, String checkIn, String checkOut) {
        return bookingService.getBookingsForRoomTypeInDateRange(roomTypeId, checkIn, checkOut);
    }

    // Create a new booking
    @PostMapping(path = "/bookings")
    public ResponseEntity<Booking> createBooking(@RequestBody Booking booking) {
        Booking savedBooking = bookingService.saveBooking(booking);
        return ResponseEntity.ok(savedBooking);
    }

    // Edit an existing booking
    @PutMapping(path = "/bookings/{id}")
    public ResponseEntity<Booking> updateBooking(@PathVariable int id, @RequestBody Booking booking) {
        Booking updatedBooking = bookingService.updateBooking(id, booking);
        return ResponseEntity.ok(updatedBooking);
    }

    // Delete a booking by ID
    @DeleteMapping(path = "/bookings/{id}")
    public ResponseEntity<Void> deleteBooking(@PathVariable int id) {
        bookingService.deleteBooking(id);
        return ResponseEntity.noContent().build();
    }
}
