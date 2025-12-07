package com.hbs.room_service.Data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Integer> {

    // Get rooms by hotel id
    @Query(value = "SELECT r FROM Room r WHERE r.hotelId = ?1")
    List<Room> findByHotelId(int hotelId);

    // Get rooms by room type id
    @Query(value = "SELECT r FROM Room r WHERE r.roomTypeId = ?1")
    List<Room> findByRoomTypeId(int roomTypeId);

    // Get rooms by status
    @Query(value = "SELECT r FROM Room r WHERE r.status = ?1")
    List<Room> findByStatus(String status);

    // Get rooms by hotel id, room type id, and status
    @Query(value = "SELECT r FROM Room r WHERE r.hotelId = ?1 AND r.roomTypeId = ?2 AND r.status = ?3")
    List<Room> findByHotelIdAndRoomTypeIdAndStatus(String hotelId, String roomTypeId, String status);

    // Delete all rooms by room type id
    void deleteByRoomTypeId(int roomTypeId);

}
