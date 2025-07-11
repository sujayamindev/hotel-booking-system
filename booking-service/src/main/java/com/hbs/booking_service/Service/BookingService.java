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

    // Get bookings by booking ID
    public List<Booking> getBookingsById(int id) {
        return bookingRepository.findByBookingId(id);
    }

    // Get bookings by user ID
    public List<Booking> getBookingsByUserId(int userId) {
        return bookingRepository.findByUserId(userId);
    }

    // Get bookings by hotel ID
    public List<Booking> getBookingsByHotelId(int hotelId) {
        return bookingRepository.findByHotelId(hotelId);
    }

    // Get no of bookings for a specific room type within a date range
    public int getBookingsForRoomTypeInDateRange(int roomTypeId, String checkIn, String checkOut) {
        return bookingRepository.countByRoomTypeIdAndCheckInLessThanEqualAndCheckOutGreaterThanEqual(roomTypeId, checkOut, checkIn);
    }

    // Save a new booking
    public Booking saveBooking(Booking booking) {
        return bookingRepository.save(booking);
    }

    // Update an existing booking
    public Booking updateBooking(int id, Booking booking) {
        if (bookingRepository.existsById(id)) {
            return bookingRepository.save(booking);
        } else {
            throw new RuntimeException("Booking not found with ID: " + id);
        }
    }

    // Delete a booking by ID
    public void deleteBooking(int id) {
        if (bookingRepository.existsById(id)) {
            bookingRepository.deleteById(id);
        } else {
            throw new RuntimeException("Booking not found with ID: " + id);
        }
    }
}
