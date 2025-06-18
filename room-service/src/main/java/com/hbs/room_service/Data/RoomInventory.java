package com.hbs.room_service.Data;

import jakarta.persistence.*;
import org.springframework.stereotype.Repository;

@Entity
@Table(name = "room_inventory")
public class RoomInventory {

    @Id
    @Column(name = "inventory_id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int inventoryId;

    @Column(name = "room_type_id")
    private int roomTypeId;

    @Column(name = "total_rooms")
    private int totalRooms;

    public RoomInventory() {
    }

    public RoomInventory(int inventoryId, int roomTypeId, int totalRooms) {
        this.inventoryId = inventoryId;
        this.roomTypeId = roomTypeId;
        this.totalRooms = totalRooms;
    }

    public int getInventoryId() {
        return inventoryId;
    }

    public int getRoomTypeId() {
        return roomTypeId;
    }

    public int getTotalRooms() {
        return totalRooms;
    }


    public void setInventoryId(int inventoryId) {
        this.inventoryId = inventoryId;
    }

    public void setRoomTypeId(int roomTypeId) {
        this.roomTypeId = roomTypeId;
    }

    public void setTotalRooms(int totalRooms) {
        this.totalRooms = totalRooms;
    }
}
