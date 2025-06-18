package com.hbs.room_service.Controller;

import com.hbs.room_service.Data.RoomInventory;
import com.hbs.room_service.Service.RoomInventoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class RoomInventoryController {

    @Autowired
    private RoomInventoryService roomInventoryService;

    // Get all room inventories
    @GetMapping(path = "/room-inventory")
    public List<RoomInventory> getAllRoomInventories() {
        return roomInventoryService.getAllRoomInventories();
    }

    // Get room inventory by ID
    @GetMapping(path = "/room-inventory/{id}")
    public RoomInventory getRoomInventoryById(@PathVariable int id) {
        return roomInventoryService.getRoomInventoryById(id);
    }

    // Get room inventories by room type ID
    @GetMapping(path = "/room-inventory/room-type/{roomTypeId}")
    public List<RoomInventory> getRoomInventoriesByRoomTypeId(@PathVariable int roomTypeId) {
        return roomInventoryService.getRoomInventoriesByRoomTypeId(roomTypeId);
    }
}
