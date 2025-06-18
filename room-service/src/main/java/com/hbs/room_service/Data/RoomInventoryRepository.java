package com.hbs.room_service.Data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomInventoryRepository extends JpaRepository<RoomInventory, Integer> {

    @Query("SELECT r FROM RoomInventory r WHERE r.roomTypeId = ?1")
    List<RoomInventory> findByRoomTypeId(int roomTypeId);

}
