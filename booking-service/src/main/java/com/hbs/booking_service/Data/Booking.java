package com.hbs.booking_service.Data;

import jakarta.persistence.*;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @Column(name = "booking_id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int bookingId;

    @Column(name = "user_id")
    private int userId;

    @Column(name = "hotel_id")
    private int hotelId;

    @Column(name = "room_type_id")
    private int roomTypeId;

    @Column(name = "check_in")
    private String checkIn;

    @Column(name = "check_out")
    private String checkOut;

    @Column(name = "guests")
    private int guests;

    @Column(name = "created_at")
    private String createdAt;

    public Booking() {
    }

    public Booking(int bookingId, int userId, int hotelId, int roomTypeId, String checkIn, String checkOut, int guests, String createdAt) {
        this.bookingId = bookingId;
        this.userId = userId;
        this.hotelId = hotelId;
        this.roomTypeId = roomTypeId;
        this.checkIn = checkIn;
        this.checkOut = checkOut;
        this.guests = guests;
        this.createdAt = createdAt;
    }

    public int getBookingId() {
        return bookingId;
    }

    public int getUserId() {
        return userId;
    }

    public int getHotelId() {
        return hotelId;
    }

    public int getRoomTypeId() {
        return roomTypeId;
    }

    public String getCheckIn() {
        return checkIn;
    }

    public String getCheckOut() {
        return checkOut;
    }

    public int getGuests() {
        return guests;
    }

    public String getCreatedAt() {
        return createdAt;
    }

    public void setBookingId(int bookingId) {
        this.bookingId = bookingId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public void setHotelId(int hotelId) {
        this.hotelId = hotelId;
    }

    public void setRoomTypeId(int roomTypeId) {
        this.roomTypeId = roomTypeId;
    }

    public void setCheckIn(String checkIn) {
        this.checkIn = checkIn;
    }

    public void setCheckOut(String checkOut) {
        this.checkOut = checkOut;
    }

    public void setGuests(int guests) {
        this.guests = guests;
    }

    public void setCreatedAt(String createdAt) {
        this.createdAt = createdAt;
    }
}
