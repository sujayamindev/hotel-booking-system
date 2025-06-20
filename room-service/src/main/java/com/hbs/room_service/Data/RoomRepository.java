package com.hbs.room_service.Data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Integer> {

    // Get rooms by status
    @Query(value = "SELECT r FROM Room r WHERE r.status = ?1")
    List<Room> findByStatus(String status);

}
