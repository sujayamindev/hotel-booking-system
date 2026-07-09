USE user_db;
INSERT INTO users (first_name, last_name, email, phone_number, address_line1, address_line2, city, state, postal_code, country, password_hash, user_type) VALUES 
('John', 'Doe', 'john.doe@example.com', '555-1001', '123 Main St', '', 'New York', 'NY', '10001', 'USA', '$2a$12$/aSkFjCgk5WDWcOhLy25IO6KRroi77NF88KIzu.Wl6L0dFUOlBrPO', 'CUSTOMER'),
('Jane', 'Smith', 'jane.smith@example.com', '555-1002', '456 Elm St', 'Apt 2B', 'San Francisco', 'CA', '94101', 'USA', '$2a$12$/aSkFjCgk5WDWcOhLy25IO6KRroi77NF88KIzu.Wl6L0dFUOlBrPO', 'CUSTOMER'),
('Admin', 'User', 'admin@example.com', '555-9000', '789 Admin Blvd', '', 'Chicago', 'IL', '60601', 'USA', '$2a$12$/aSkFjCgk5WDWcOhLy25IO6KRroi77NF88KIzu.Wl6L0dFUOlBrPO', 'ADMIN');

USE room_db;
INSERT INTO hotels (name, city, address, rating) VALUES 
('Grand Horizon Hotel', 'New York', '123 Horizon Way, NY 10001', 4.8),
('Oceanview Resort', 'Miami', '456 Beachfront Dr, FL 33101', 4.5),
('Mountain Retreat', 'Denver', '789 Alpine Rd, CO 80201', 4.9);

INSERT INTO room_types (hotel_id, type, capacity, price, total_rooms, description, bed_type, room_size_sqft, has_ac, has_wifi, has_tv, has_minibar, has_balcony, has_kitchenette, has_jacuzzi, has_safe, view_type, image_url) VALUES 
(1, 'Standard Room', 2, 150.00, 50, 'A comfortable standard room with modern amenities.', 'Queen', 300, 1, 1, 1, 0, 0, 0, 0, 1, 'City View', 'https://images.unsplash.com/photo-1611892440504-42a792e24d32'),
(1, 'Deluxe Suite', 4, 350.00, 10, 'Spacious suite with a living area and premium features.', 'King', 600, 1, 1, 1, 1, 1, 1, 0, 1, 'Skyline View', 'https://images.unsplash.com/photo-1590490360182-c33d57733427'),
(1, 'Penthouse', 6, 850.00, 2, 'Luxury penthouse with panoramic city views and premium services.', '2 Kings', 1200, 1, 1, 1, 1, 1, 1, 1, 1, 'Panoramic City', 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304'),
(2, 'Oceanfront Room', 2, 250.00, 20, 'Beautiful room directly facing the ocean.', 'King', 400, 1, 1, 1, 1, 1, 0, 0, 1, 'Ocean View', 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461'),
(2, 'Family Suite', 5, 400.00, 10, 'Spacious suite designed for family vacations with beach access.', '2 Queens, 1 Sofa', 750, 1, 1, 1, 1, 1, 1, 0, 1, 'Ocean View', 'https://images.unsplash.com/photo-1560067174-c5a3a8f37060'),
(3, 'Cabin Suite', 6, 450.00, 5, 'Rustic yet luxurious cabin-style suite perfect for families.', '2 Queens, 1 Sofa Bed', 800, 1, 1, 1, 0, 1, 1, 1, 1, 'Mountain View', 'https://images.unsplash.com/photo-1449844908441-8829872d2607'),
(3, 'Economy Room', 2, 95.00, 30, 'Compact room for budget travelers wanting basic comforts.', 'Double', 200, 1, 1, 1, 0, 0, 0, 0, 1, 'Forest View', 'https://images.unsplash.com/photo-1505691938895-1758d7feb511');

INSERT INTO rooms (hotel_id, room_type_id, room_number, status) VALUES 
(1, 1, 101, 'AVAILABLE'),
(1, 1, 102, 'AVAILABLE'),
(1, 1, 103, 'MAINTENANCE'),
(1, 2, 201, 'AVAILABLE'),
(1, 3, 301, 'AVAILABLE'),
(2, 4, 101, 'BOOKED'),
(2, 4, 102, 'AVAILABLE'),
(2, 5, 201, 'AVAILABLE'),
(3, 6, 1, 'AVAILABLE'),
(3, 7, 2, 'AVAILABLE');

USE booking_db;
INSERT INTO bookings (user_id, hotel_id, room_type_id, check_in, check_out, guests) VALUES 
(1, 2, 3, '2026-08-10', '2026-08-15', 2),
(2, 3, 4, '2026-12-20', '2026-12-25', 4);

USE payment_db;
INSERT INTO payments (booking_id, user_id, card_holder_name, payment_status, amount) VALUES 
(1, 1, 'John Doe', 'COMPLETED', 1250.00),
(2, 2, 'Jane Smith', 'PENDING', 2250.00);
