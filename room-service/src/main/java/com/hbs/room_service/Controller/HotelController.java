package com.hbs.room_service.Controller;

import com.hbs.room_service.Data.Hotel;
import com.hbs.room_service.Service.HotelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class HotelController {

    @Autowired
    private HotelService hotelService;

    // Get all hotels
    @GetMapping(path = "/hotels")
    public List<Hotel> getAllHotels() {
        return hotelService.getAllHotels();}

    // Get hotel by ID
    @GetMapping(path = "/hotels/{id}")
    public Hotel getHotelById(@PathVariable int id) {
        return hotelService.getHotelById(id);
    }

    // Add a new hotel
    @PostMapping(path = "/hotels")
    public Hotel addHotel(@RequestBody Hotel hotel) {
        return hotelService.addHotel(hotel);
    }

    // Edit an existing hotel
    @PutMapping(path = "/hotels/{id}")
    public Hotel editHotel(@PathVariable int id, @RequestBody Hotel hotel) {
        return hotelService.editHotel(id, hotel);
    }

    // Delete a hotel by ID
    @DeleteMapping(path = "/hotels/{id}")
    public void deleteHotel(@PathVariable int id) {
        hotelService.deleteHotel(id);
    }

}
