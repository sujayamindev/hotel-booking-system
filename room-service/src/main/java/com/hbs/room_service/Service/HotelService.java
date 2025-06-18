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
}
