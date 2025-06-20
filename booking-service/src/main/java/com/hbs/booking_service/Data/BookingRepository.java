package com.hbs.booking_service.Data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Integer> {

    // Method to count bookings for a specific room type within a date range
    @Query(value = "SELECT COUNT(b) FROM Booking b WHERE b.roomTypeId = ?1 AND b.checkIn < ?2 AND b.checkOut > ?3")
    int countByRoomTypeIdAndCheckInLessThanEqualAndCheckOutGreaterThanEqual(int roomTypeId, String checkOut, String checkIn);
}
