package com.hbs.room_service.Data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomTypeRepository extends JpaRepository<RoomType, Integer> {

    @Query("SELECT r FROM RoomType r WHERE r.hotelId = ?1")
    List<RoomType> findByHotelId(int hotelId);
}
