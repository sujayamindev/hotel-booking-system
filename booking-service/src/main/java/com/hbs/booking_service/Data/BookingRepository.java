package com.hbs.booking_service.Data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Integer> {

    // Method to find bookings by booking ID
    @Query(value = "SELECT b FROM Booking b WHERE b.bookingId = ?1")
    List<Booking> findByBookingId(int bookingId);

    // Method to find bookings by user ID
    @Query(value = "SELECT b FROM Booking b WHERE b.userId = ?1")
    List<Booking> findByUserId(int userId);

    // Method to find bookings by hotel ID
    @Query(value = "SELECT b FROM Booking b WHERE b.hotelId = ?1")
    List<Booking> findByHotelId(int hotelId);

    // Method to count bookings for a specific room type within a date range
    @Query(value = "SELECT COUNT(b) FROM Booking b WHERE b.roomTypeId = ?1 AND b.checkIn < ?2 AND b.checkOut > ?3")
    int countByRoomTypeIdAndCheckInLessThanEqualAndCheckOutGreaterThanEqual(int roomTypeId, String checkOut, String checkIn);
}
