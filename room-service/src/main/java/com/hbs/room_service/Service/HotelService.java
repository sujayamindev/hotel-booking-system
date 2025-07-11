package com.hbs.room_service.Service;

import com.hbs.room_service.Data.Hotel;
import com.hbs.room_service.Data.HotelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HotelService {

    @Autowired
    private HotelRepository hotelRepository;

    // Get all hotels
    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    // Get hotel by ID
    public Hotel getHotelById(int id) {
        return hotelRepository.findById(id).orElse(null);
    }

    // Add a new hotel
    public Hotel addHotel(Hotel hotel) {
        return hotelRepository.save(hotel);
    }

    // Edit an existing hotel
    public Hotel editHotel(int id, Hotel hotel) {
        if (hotelRepository.existsById(id)) {
            return hotelRepository.save(hotel);
        } else {
            throw new RuntimeException("Hotel not found with ID: " + id);
        }
    }

    // Delete a hotel by ID
    public void deleteHotel(int id) {
        if (hotelRepository.existsById(id)) {
            hotelRepository.deleteById(id);
        } else {
            throw new RuntimeException("Hotel not found with ID: " + id);
        }
    }

    // Check if a hotel name exists
    public boolean hotelNameExists(String name) {
        return hotelRepository.existsByName(name);
    }
}
