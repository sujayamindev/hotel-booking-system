package com.hbs.booking_service.Controller;

import com.hbs.booking_service.Data.Booking;
import com.hbs.booking_service.Service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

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
}
