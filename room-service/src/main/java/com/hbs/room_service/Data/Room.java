package com.hbs.room_service.Data;

import jakarta.persistence.*;

@Entity
@Table(name = "rooms")
public class Room {

    @Id
    @Column(name = "room_id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int roomId;

    @Column(name = "hotel_id")
    private int hotelId;

    @Column(name = "room_type_id")
    private int roomTypeId;

    @Column(name = "room_number")
    private String roomNumber;

    @Column(name = "status")
    private String status;

    public Room() {
    }

    public Room(int roomId, int hotel_id, int roomTypeId, String roomNumber, String status) {
        this.roomId = roomId;
        this.hotelId = hotel_id;
        this.roomTypeId = roomTypeId;
        this.roomNumber = roomNumber;
        this.status = status;
    }

    public int getRoomId() {
        return roomId;
    }

    public int getHotelId() {
        return hotelId;
    }

    public int getRoomTypeId() {
        return roomTypeId;
    }

    public String getRoomNumber() {
        return roomNumber;
    }

    public String getStatus() {
        return status;
    }

    public void setRoomId(int roomId) {
        this.roomId = roomId;
    }

    public void setHotelId(int hotelId) {
        this.hotelId = hotelId;
    }

    public void setRoomTypeId(int roomTypeId) {
        this.roomTypeId = roomTypeId;
    }

    public void setRoomNumber(String roomNumber) {
        this.roomNumber = roomNumber;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
