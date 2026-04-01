import mongoose from 'mongoose';

const HotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a hotel name'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Please provide a location'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    managerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Please provide a manager ID'],
    },
    amenities: [String],
    rating: {
      type: Number,
      min: [0, 'Rating cannot be negative'],
      max: [5, 'Rating cannot exceed 5'],
      default: 0,
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    image: {
      type: String,
      default: '',
    },
  },
  { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// indexing
HotelSchema.index({ location: 1 });
HotelSchema.index({ name: 'text', description: 'text' });

// creating virtuals for rooms
HotelSchema.virtual('rooms', {
  ref: 'Room',
  localField: '_id',
  foreignField: 'hotelId',
  justOne: false,
});


//advance filtering
 
HotelSchema.statics.findAvailable = async function (filters) {
  const { 
    location, priceMin, priceMax, sortBy, searchQuery, 
    features, page, limit, startDate, endDate, onlyAvailable 
  } = filters;

  const currentPage = parseInt(page) || 1;
  const currentLimit = parseInt(limit) || 12;
  const skip = (currentPage - 1) * currentLimit;

  const pipeline = [];

  // 1. Date-based Availability Logic
  let unavailableRoomIds = [];
  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
      const overlappingBookings = await mongoose.model('Booking').find({
        status: { $in: ['confirmed', 'completed'] },
        $or: [
          { checkInDate: { $lt: end, $gte: start } },
          { checkOutDate: { $gt: start, $lte: end } },
          { $and: [{ checkInDate: { $lte: start } }, { checkOutDate: { $gte: end } }] }
        ]
      }).select('roomId');
      
      unavailableRoomIds = overlappingBookings.map(b => b.roomId);
    }
  }

  // 2. Lookup Rooms
  pipeline.push({
    $lookup: {
      from: 'rooms',
      let: { hotel_id: '$_id' },
      pipeline: [
        { 
          $match: { 
            $expr: { $eq: ['$hotelId', '$$hotel_id'] },
            _id: { $nin: unavailableRoomIds },
            availability: true 
          } 
        }
      ],
      as: 'availableRooms'
    }
  });

  // 3. Add Calculated Fields
  pipeline.push({
    $addFields: {
      minPrice: {
        $cond: {
          if: { $gt: [{ $size: '$availableRooms' }, 0] },
          then: { $min: '$availableRooms.price' },
          else: null
        }
      },
      availableRoomsCount: { $size: '$availableRooms' }
    }
  });

  // 4. Build Match Conditions
  const matchConditions = {};
  
  if (onlyAvailable === 'true') {
    matchConditions.availableRoomsCount = { $gt: 0 };
  }

  if (location && location !== 'Any region') {
    matchConditions.location = { $regex: location, $options: 'i' };
  }

  if (priceMin || priceMax) {
    matchConditions.minPrice = {};
    if (priceMin) matchConditions.minPrice.$gte = Number(priceMin);
    if (priceMax) matchConditions.minPrice.$lte = Number(priceMax);
  }

  if (searchQuery) {
    matchConditions.$or = [
      { name: { $regex: searchQuery, $options: 'i' } },
      { location: { $regex: searchQuery, $options: 'i' } }
    ];
  }

  if (features) {
    const featureList = features.split(',');
    matchConditions.amenities = { $all: featureList };
  }

  if (Object.keys(matchConditions).length > 0) {
    pipeline.push({ $match: matchConditions });
  }

  // 5. Sorting
  let sortStage = { _id: 1 };
  switch (sortBy) {
    case 'Price ascending':
      sortStage = { minPrice: 1 };
      break;
    case 'Price descending':
      sortStage = { minPrice: -1 };
      break;
    case 'Rating & Recommended':
      sortStage = { rating: -1 };
      break;
  }
  pipeline.push({ $sort: sortStage });

  // 6. Facet for Metadata & Data
  pipeline.push({
    $facet: {
      metadata: [{ $count: "total" }],
      data: [
        { $skip: skip },
        { $limit: currentLimit }
      ]
    }
  });

  return this.aggregate(pipeline);
};

export default mongoose.model('Hotel', HotelSchema);