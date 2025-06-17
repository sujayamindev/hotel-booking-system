// Map hotel IDs to their respective image paths or URLs
const hotelImages = {
    1: 'https://images.unsplash.com/photo-1579989197111-928f586796a3?auto=format&fit=crop&w=2000&h=800',  // Ocean Breeze Resort
    2: 'https://images.unsplash.com/photo-1596371570325-95602c930e6e?auto=format&fit=crop&w=2000&h=800',  // Hilltop Haven
    3: 'https://images.unsplash.com/photo-1706174146606-aaab2da26107?auto=format&fit=crop&w=2000&h=800',  // Urban Retreat Hotel
    4: 'https://images.unsplash.com/photo-1460627390041-532a28402358?auto=format&fit=crop&w=2000&h=800',  // Sapphire Sands
    5: 'https://images.unsplash.com/photo-1675440059488-8dec8dba32c2?auto=format&fit=crop&w=2000&h=800',  // The Lotus Palace
    6: 'https://images.unsplash.com/photo-1720945490060-7c771a24409d?auto=format&fit=crop&w=2000&h=800',  // Sunset Vista Hotel
    // Add more mappings as needed
    // You can also use full URLs:
    // 1: 'https://example.com/hotel1.jpg'
};

// Fallback image in case hotel ID is not found in the mapping
const defaultHotelImage = 'https://images.unsplash.com/photo-1645839450734-4f3e61891899?auto=format&fit=crop&w=2000&h=800';

export const getHotelImage = (hotelId) => {
    return hotelImages[hotelId] || defaultHotelImage;
};
