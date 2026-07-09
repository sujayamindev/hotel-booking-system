// Map hotel IDs to their respective image paths or URLs
const hotelImages = {
    1: 'https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&w=2000&h=800',  // Grand Horizon Hotel (New York)
    2: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2000&h=800',  // Oceanview Resort (Miami)
    3: 'https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=2000&h=800',  // Mountain Retreat (Denver)
    // Add more mappings as needed
    // You can also use full URLs:
    // 1: 'https://example.com/hotel1.jpg'
};

// Fallback image in case hotel ID is not found in the mapping
const defaultHotelImage = 'https://images.unsplash.com/photo-1645839450734-4f3e61891899?auto=format&fit=crop&w=2000&h=800';

export const getHotelImage = (hotelId) => {
    return hotelImages[hotelId] || defaultHotelImage;
};
