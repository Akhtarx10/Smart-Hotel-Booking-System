import Hotel from '../models/hotel.model.js';
import Room from '../models/room.model.js';
import Booking from '../models/booking.model.js';
import Payment from '../models/payment.model.js';
import Redemption from '../models/redemption.model.js';
import Review from '../models/review.model.js';

// route   POST /api/hotels || access  Private (manager)
export const createHotel = async (req, res) => {
  try {
    const { name, location, description, amenities, image } = req.body;

    if (req.user.role !== 'manager') {
      return res.status(403).json({ success: false, message: 'Only managers can create hotels' });
    }

    if (!name || !location) {
      return res.status(400).json({ success: false, message: 'Name and Location are required' });
    }

    //Creating Hotel by manager
    const hotel = await Hotel.create({
      name,
      location,
      description: description || '',
      amenities: amenities || [],
      image: image || '',
      managerId: req.user.id,
      rating: 0, 
    });

    return res.status(201).json({ success: true, data: hotel });
  } catch (error) {
    console.error('Create hotel error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};

// route   GET /api/hotels || @access  Public
export const getHotels = async (req, res) => {
  try {
  
    const result = await Hotel.findAvailable(req.query);
    const facetResult = result[0] || { data: [], metadata: [] };
    const hotels = facetResult.data || [];
    const total = facetResult.metadata[0]?.total || 0;

    const hotelsWithManager = await Hotel.populate(hotels, { 
      path: 'managerId', 
      select: 'name email contactNumber' 
    });

    return res.status(200).json({ 
      success: true, 
      data: hotelsWithManager,
      total,
      page: parseInt(req.query.page) || 1,
      pages: Math.ceil(total / (parseInt(req.query.limit) || 12))
    });
  } catch (error) {
    console.error('Get hotels error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};
 
// route = GET /api/hotels/:id || access = Public
export const getHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id).populate('managerId', 'name email contactNumber');
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }
    return res.status(200).json({ success: true, data: hotel });
  } catch (error) {
    console.error('Get hotel error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};

// route =>  PUT /api/hotels/:id || access = Private (manager/admin)
export const updateHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    const isOwner = hotel.managerId.toString() === req.user.id;
    
    if (!isOwner) {
      return res.status(403).json({ success: false, message: 'Only the property manager can update this hotel' });
    }

    const { name, location, description, amenities, image } = req.body;
    if (name) hotel.name = name;
    if (location) hotel.location = location;
    if (description) hotel.description = description;
    if (amenities) hotel.amenities = amenities;
    if (image) hotel.image = image;

    await hotel.save();

    return res.status(200).json({ success: true, data: hotel });
  } catch (error) {
    console.error('Update hotel error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};

// route   DELETE /api/hotels/:id || access  Private (manager/admin)
export const deleteHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    const isOwner = hotel.managerId.toString() === req.user.id;
    
    if (!isOwner) {
      return res.status(403).json({ success: false, message: 'Only the property manager can delete this hotel' });
    }

    // Find all rooms for this hotel
    const rooms = await Room.find({ hotelId: hotel._id });
    const roomIds = rooms.map(r => r._id);

    //Find all bookings for those rooms
    const bookings = await Booking.find({ roomId: { $in: roomIds } });
    const bookingIds = bookings.map(b => b._id);

    //Delete payments for those bookings
    if (bookingIds.length > 0) {
      await Payment.deleteMany({ bookingId: { $in: bookingIds } });
      await Redemption.deleteMany({ bookingId: { $in: bookingIds } });
    }

    //Delete bookings,reviews,rooms and then booking
    await Booking.deleteMany({ roomId: { $in: roomIds } });
    await Review.deleteMany({ hotelId: hotel._id });
    await Room.deleteMany({ hotelId: hotel._id });
    await Hotel.findByIdAndDelete(req.params.id);

    return res.status(200).json({ success: true, message: 'Hotel and all related data deleted successfully' });
  } catch (error) {
    console.error('Delete hotel error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
};
