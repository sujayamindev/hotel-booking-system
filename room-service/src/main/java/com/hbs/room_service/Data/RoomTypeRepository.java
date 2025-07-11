package com.hbs.room_service.Data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomTypeRepository extends JpaRepository<RoomType, Integer> {

    // Get all room types
    @Query("SELECT r FROM RoomType r WHERE r.hotelId = ?1")
    List<RoomType> findByHotelId(int hotelId);

    // Search room types by hotel ID and capacity
    @Query("SELECT r FROM RoomType r WHERE r.hotelId = ?1 AND r.capacity >= ?2")
    List<RoomType> findByHotelIdAndCapacity(int hotelId, int capacity);

    // Get total number of rooms for a specific room type
    @Query("SELECT r.totalRooms FROM RoomType r WHERE r.roomTypeId = ?1")
    int getTotalRooms(int roomTypeId);

    // Check if a room type with the given name exists for the specified hotel
    boolean existsByHotelIdAndType(int hotelId, String type);
}
