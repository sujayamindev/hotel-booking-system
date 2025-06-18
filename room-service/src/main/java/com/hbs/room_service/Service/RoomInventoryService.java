package com.hbs.room_service.Service;

import com.hbs.room_service.Data.RoomInventory;
import com.hbs.room_service.Data.RoomInventoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoomInventoryService {

    @Autowired
    private RoomInventoryRepository roomInventoryRepository;

    // Get all room inventories
    public List<RoomInventory> getAllRoomInventories() {
        return roomInventoryRepository.findAll();
    }

    // Get room inventory by ID
    public RoomInventory getRoomInventoryById(int id) {
        return roomInventoryRepository.findById(id).orElse(null);
    }

    // Get room inventories by room type ID
    public List<RoomInventory> getRoomInventoriesByRoomTypeId(int roomTypeId) {
        return roomInventoryRepository.findByRoomTypeId(roomTypeId);
    }
}
