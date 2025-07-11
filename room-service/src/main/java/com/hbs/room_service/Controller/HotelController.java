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
    public Object addHotel(@RequestBody Hotel hotel) {
        String validationError = validateHotelFields(hotel, false);
        if (validationError != null) {
            return org.springframework.http.ResponseEntity.badRequest().body(validationError);
        }
        if (hotelService.hotelNameExists(hotel.getName())) {
            return org.springframework.http.ResponseEntity.badRequest().body("Hotel name already exists");
        }
        return hotelService.addHotel(hotel);
    }

    // Edit an existing hotel
    @PutMapping(path = "/hotels/{id}")
    public Object editHotel(@PathVariable int id, @RequestBody Hotel hotel) {
        String validationError = validateHotelFields(hotel, true);
        if (validationError != null) {
            return org.springframework.http.ResponseEntity.badRequest().body(validationError);
        }
        // Check for unique name if changed
        Hotel existingHotel = hotelService.getHotelById(id);
        if (existingHotel != null && hotel.getName() != null && !hotel.getName().equals(existingHotel.getName())) {
            if (hotelService.hotelNameExists(hotel.getName())) {
                return org.springframework.http.ResponseEntity.badRequest().body("Hotel name already exists");
            }
        }
        return hotelService.editHotel(id, hotel);
    }

    // Delete a hotel by ID
    @DeleteMapping(path = "/hotels/{id}")
    public void deleteHotel(@PathVariable int id) {
        hotelService.deleteHotel(id);
    }

    // Utility method to validate hotel fields for add and update
    private String validateHotelFields(Hotel hotel, boolean isUpdate) {
        if (hotel.getName() == null || hotel.getName().trim().isEmpty()) return "Hotel name is required";
        if (hotel.getCity() == null || hotel.getCity().trim().isEmpty()) return "City is required";
        if (hotel.getAddress() == null || hotel.getAddress().trim().isEmpty()) return "Address is required";
        if (hotel.getRating() < 0 || hotel.getRating() > 5) return "Rating must be between 0 and 5";
        return null;
    }

}
