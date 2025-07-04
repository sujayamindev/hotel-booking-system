package com.hbs.booking_service.Service;

import com.hbs.booking_service.Data.Booking;
import com.hbs.booking_service.Data.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    // Get all bookings
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // Get no of bookings for a specific room type within a date range
    public int getBookingsForRoomTypeInDateRange(int roomTypeId, String checkIn, String checkOut) {
        return bookingRepository.countByRoomTypeIdAndCheckInLessThanEqualAndCheckOutGreaterThanEqual(roomTypeId, checkOut, checkIn);
    }

    // Save a new booking
    public Booking saveBooking(Booking booking) {
        return bookingRepository.save(booking);
    }
}
