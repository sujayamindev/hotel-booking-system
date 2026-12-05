// Map hotel IDs to their respective image paths or URLs
const hotelImages = {
    1: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=2000&h=800',  // Grand Horizon Hotel (New York)
    2: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=2000&h=800',  // Oceanview Resort (Miami)
    3: 'https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=2000&h=800',  // Mountain Retreat (Denver)
    4: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2000&h=800',  // Sapphire Sands Resort (San Diego)
    5: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=2000&h=800',  // Palm Haven Hotel (Scottsdale)
};

// Fallback image in case hotel ID is not found in the mapping
const defaultHotelImage = 'https://images.unsplash.com/photo-1645839450734-4f3e61891899?auto=format&fit=crop&w=2000&h=800';

export const getHotelImage = (hotelId) => {
    return hotelImages[hotelId] || defaultHotelImage;
};
