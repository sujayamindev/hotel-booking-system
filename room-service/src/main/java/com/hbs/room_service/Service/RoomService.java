package com.hbs.room_service.Service;

import com.hbs.room_service.Data.Room;
import com.hbs.room_service.Data.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoomService {

    @Autowired
    private RoomRepository roomRepository;

    /**
     * Retrieves all rooms from the database
     * 
     * @return List of all rooms
     */
    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    /**
     * Retrieves a room by its unique ID
     * 
     * @param id The room's unique identifier
     * @return Room object if found, null otherwise
     */
    public Room getRoomById(int id) {
        return roomRepository.findById(id).orElse(null);
    }

    /**
     * Retrieves all rooms for a specific hotel
     * 
     * @param hotelId The hotel's unique identifier
     * @return List of rooms belonging to the hotel
     */
    public List<Room> getRoomsByHotelId(int hotelId) {
        return roomRepository.findByHotelId(hotelId);
    }

    /**
     * Retrieves all rooms of a specific room type
     * 
     * @param roomTypeId The room type's unique identifier
     * @return List of rooms matching the room type
     */
    public List<Room> getRoomsByRoomTypeId(int roomTypeId) {
        return roomRepository.findByRoomTypeId(roomTypeId);
    }

    /**
     * Retrieves all rooms with a specific status
     * 
     * @param status The room status (e.g., 'available', 'booked')
     * @return List of rooms with the given status
     */
    public List<Room> getRoomIdsByStatus(String status) {
        return roomRepository.findByStatus(status);
    }

    /**
     * Retrieves rooms filtered by hotel ID, room type ID, and status
     * 
     * @param hotelId The hotel's unique identifier
     * @param roomTypeId The room type's unique identifier
     * @param status The room status
     * @return List of rooms matching all criteria
     */
    public List<Room> getRoomsByHotelIdAndRoomTypeIdAndStatus(String hotelId, String roomTypeId, String status) {
        return roomRepository.findByHotelIdAndRoomTypeIdAndStatus(hotelId, roomTypeId, status);
    }

    /**
     * Updates the status of a room
     * 
     * @param roomId The room's unique identifier
     * @param status New status to set
     * @return Updated room object
     * @throws RuntimeException if room not found
     */
    public Room updateRoomStatus(int roomId, String status) {
        Room room = roomRepository.findById(roomId).orElseThrow(() -> new RuntimeException("Room not found"));
        room.setStatus(status);
        return roomRepository.save(room);
    }

    /**
     * Adds a new room to the system
     * 
     * @param room Room object to add
     * @return Saved room object with generated ID
     */
    public Room addRoom(Room room) {
        return roomRepository.save(room);
    }

    /**
     * Updates an existing room's information
     * 
     * @param id ID of the room to update
     * @param room Room object with updated information
     * @return Updated room object
     * @throws RuntimeException if room not found
     */
    public Room updateRoom(int id, Room room) {
        if (roomRepository.existsById(id)) {
            return roomRepository.save(room);
        } else {
            throw new RuntimeException("Room not found with ID: " + id);
        }
    }

    /**
     * Deletes a room from the system
     * 
     * @param id ID of the room to delete
     * @throws RuntimeException if room not found
     */
    public void deleteRoom(int id) {
        if (roomRepository.existsById(id)) {
            roomRepository.deleteById(id);
        } else {
            throw new RuntimeException("Room not found with ID: " + id);
        }
    }

    /**
     * Deletes all rooms associated with a specific room type
     * 
     * @param roomTypeId The room type's unique identifier
     */
    public void deleteRoomsByRoomTypeId(int roomTypeId) {
        roomRepository.deleteByRoomTypeId(roomTypeId);
    }
}
