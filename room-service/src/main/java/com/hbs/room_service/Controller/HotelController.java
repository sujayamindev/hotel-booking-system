package com.hbs.room_service.Controller;

import com.hbs.room_service.Data.Hotel;
import com.hbs.room_service.Service.HotelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class HotelController {

    @Autowired
    private HotelService hotelService;

    //  Get all hotels
    @GetMapping(path = "/hotels")
    public List<Hotel> getAllHotels() {
        return hotelService.getAllHotels();}

    // Get hotel by ID
    @GetMapping(path = "/hotels/{id}")
    public Hotel getHotelById(@PathVariable int id) {
        return hotelService.getHotelById(id);
    }

}
