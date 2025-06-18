package com.hbs.room_service.Data;

import jakarta.persistence.*;

@Entity
@Table(name = "room_type")
public class RoomType {

    @Id
    @Column(name = "room_type_id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int roomTypeId;

    @Column(name = "hotel_id")
    private int hotelId;

    @Column(name = "type")
    private String type;

    @Column(name = "capacity")
    private int capacity;

    @Column(name = "price")
    private double price;

    @Column(name = "total_rooms")
    private int totalRooms;

    public RoomType() {
    }

    public RoomType(int roomTypeId, int hotelId, String type, int capacity, double price, int totalRooms) {
        this.roomTypeId = roomTypeId;
        this.hotelId = hotelId;
        this.type = type;
        this.capacity = capacity;
        this.price = price;
        this.totalRooms = totalRooms;
    }

    public int getRoomTypeId() {
        return roomTypeId;
    }

    public int getHotelId() {
        return hotelId;
    }

    public String getType() {
        return type;
    }

    public int getCapacity() {
        return capacity;
    }

    public double getPrice() {
        return price;
    }

    public int getTotalRooms() {
        return totalRooms;
    }

    public void setRoomTypeId(int roomTypeId) {
        this.roomTypeId = roomTypeId;
    }

    public void setHotelId(int hotelId) {
        this.hotelId = hotelId;
    }

    public void setType(String type) {
        this.type = type;
    }

    public void setCapacity(int capacity) {
        this.capacity = capacity;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public void setTotalRooms(int totalRooms) {
        this.totalRooms = totalRooms;
    }
}
