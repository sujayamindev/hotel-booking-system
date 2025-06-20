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

    @Column(name = "description")
    private String description;

    @Column(name = "bed_type")
    private String bedType;

    @Column(name = "room_size_sqft")
    private int roomSizeSqft;

    @Column(name = "has_ac")
    private boolean hasAc;

    @Column(name = "has_wifi")
    private boolean hasWifi;

    @Column(name = "has_tv")
    private boolean hasTv;

    @Column(name = "has_minibar")
    private boolean hasMinibar;

    @Column(name = "has_balcony")
    private boolean hasBalcony;

    @Column(name = "has_kitchenette")
    private boolean hasKitchenette;

    @Column(name = "has_jacuzzi")
    private boolean hasJacuzzi;

    @Column(name = "has_safe")
    private boolean hasSafe;

    @Column(name = "amenities")
    private String amenities;

    @Column(name = "view_type")
    private String viewType;

    @Column(name = "image_url")
    private String imageUrl;

    public RoomType() {
    }

    public RoomType(int roomTypeId, int hotelId, String type, int capacity, double price, int totalRooms, String description, String bedType, int roomSizeSqft, boolean hasAc, boolean hasWifi, boolean hasTv, boolean hasMinibar, boolean hasBalcony, boolean hasKitchenette, boolean hasJacuzzi, boolean hasSafe, String amenities, String viewType, String imageUrl) {
        this.roomTypeId = roomTypeId;
        this.hotelId = hotelId;
        this.type = type;
        this.capacity = capacity;
        this.price = price;
        this.totalRooms = totalRooms;
        this.description = description;
        this.bedType = bedType;
        this.roomSizeSqft = roomSizeSqft;
        this.hasAc = hasAc;
        this.hasWifi = hasWifi;
        this.hasTv = hasTv;
        this.hasMinibar = hasMinibar;
        this.hasBalcony = hasBalcony;
        this.hasKitchenette = hasKitchenette;
        this.hasJacuzzi = hasJacuzzi;
        this.hasSafe = hasSafe;
        this.amenities = amenities;
        this.viewType = viewType;
        this.imageUrl = imageUrl;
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

    public String getDescription() {
        return description;
    }

    public String getBedType() {
        return bedType;
    }

    public int getRoomSizeSqft() {
        return roomSizeSqft;
    }

    public boolean isHasAc() {
        return hasAc;
    }

    public boolean isHasWifi() {
        return hasWifi;
    }

    public boolean isHasTv() {
        return hasTv;
    }

    public boolean isHasMinibar() {
        return hasMinibar;
    }

    public boolean isHasBalcony() {
        return hasBalcony;
    }

    public boolean isHasKitchenette() {
        return hasKitchenette;
    }

    public boolean isHasJacuzzi() {
        return hasJacuzzi;
    }

    public boolean isHasSafe() {
        return hasSafe;
    }

    public String getAmenities() {
        return amenities;
    }

    public String getViewType() {
        return viewType;
    }

    public String getImageUrl() {
        return imageUrl;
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

    public void setDescription(String description) {
        this.description = description;
    }

    public void setBedType(String bedType) {
        this.bedType = bedType;
    }

    public void setRoomSizeSqft(int roomSizeSqft) {
        this.roomSizeSqft = roomSizeSqft;
    }

    public void setHasAc(boolean hasAc) {
        this.hasAc = hasAc;
    }

    public void setHasWifi(boolean hasWifi) {
        this.hasWifi = hasWifi;
    }

    public void setHasTv(boolean hasTv) {
        this.hasTv = hasTv;
    }

    public void setHasMinibar(boolean hasMinibar) {
        this.hasMinibar = hasMinibar;
    }

    public void setHasBalcony(boolean hasBalcony) {
        this.hasBalcony = hasBalcony;
    }

    public void setHasKitchenette(boolean hasKitchenette) {
        this.hasKitchenette = hasKitchenette;
    }

    public void setHasJacuzzi(boolean hasJacuzzi) {
        this.hasJacuzzi = hasJacuzzi;
    }

    public void setHasSafe(boolean hasSafe) {
        this.hasSafe = hasSafe;
    }

    public void setAmenities(String amenities) {
        this.amenities = amenities;
    }

    public void setViewType(String viewType) {
        this.viewType = viewType;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }
}
