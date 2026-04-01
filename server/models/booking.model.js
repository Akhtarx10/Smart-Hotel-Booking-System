import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    roomId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Room',
      required: [true, 'Room ID is required'],
    },
    numberOfRooms: {
      type: Number,
      default: 1,
      min: [1, 'At least 1 room is required'],
      max: [10, 'Maximum 10 rooms can be booked at a time'],
    },
    checkInDate: {
      type: Date,
      required: [true, 'Check-in date is required'],
    },
    checkOutDate: {
      type: Date,
      required: [true, 'Check-out date is required'],
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
    },
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Payment',
    },
    // Redemption points fields
    redemptionPointsUsed: {
      type: Number,
      default: 0,
      min: [0, 'Redemption points cannot be negative'],
      max: [500, 'Maximum 500 redemption points can be used at once'],
    },
    redemptionDiscountAmount: {
      type: Number,
      default: 0,
      min: [0, 'Discount amount cannot be negative'],
    },
    redemptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Redemption',
    },
    // Extras fields
    extras: {
      type: [String],
      default: [],
    },
    extrasAmount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Pre-save hook to handle loyalty points (Earnings/Refunds/Deductions)
BookingSchema.pre('save', async function() {
  if (this.isModified('status')) {
    try {
      const LoyaltyAccount = mongoose.model('LoyaltyAccount');
      const loyaltyAccount = await LoyaltyAccount.findOne({ userId: this.userId });

      if (loyaltyAccount) {
        const Payment = mongoose.model('Payment');
        const payment = this.paymentId ? await Payment.findById(this.paymentId) : null;
        const amount = payment ? payment.amount : 0;

        // Scenario A: Booking is COMPLETED -> Award Points (10% of amount)
        if (this.status === 'completed' && amount > 0) {
          const pointsEarned = Math.floor(amount * 0.1);
          loyaltyAccount.pointsBalance += pointsEarned;
          loyaltyAccount.history.push({
            type: 'earned',
            points: pointsEarned,
            description: `Earned points for completed stay ${this._id}`,
            date: new Date()
          });
        }

        // Scenario B: Booking is CANCELLED
        if (this.status === 'cancelled') {
          // 1. Refund Redemption Points used
          if (this.redemptionPointsUsed > 0) {
            loyaltyAccount.redemptionPointsBalance += this.redemptionPointsUsed;
            loyaltyAccount.history.push({
              type: 'refunded',
              points: this.redemptionPointsUsed,
              description: `Refunded redemption points for cancelled booking ${this._id}`,
              date: new Date()
            });
          }

          // 2. Deduct Earned Points (If payment was made, points were likely awarded)
          if (amount > 0) {
            const pointsToDeduct = Math.floor(amount * 0.1);
            loyaltyAccount.pointsBalance = Math.max(0, loyaltyAccount.pointsBalance - pointsToDeduct);
            loyaltyAccount.history.push({
              type: 'cancelled',
              points: pointsToDeduct,
              description: `Deducted points for cancelled booking ${this._id}`,
              date: new Date()
            });
          }
        }

        loyaltyAccount.lastUpdated = new Date();
        await loyaltyAccount.save();
      }
    } catch (error) {
      console.error('Loyalty hook error:', error);
    }
  }
});

// Static method to update room availability based on inventory
BookingSchema.statics.updateRoomAvailability = async function(roomId) {
  const Room = mongoose.model('Room');
  const room = await Room.findById(roomId);
  
  if (!room) return;

  // Only count confirmed bookings or recent pending ones (15 min window)
  const fifteenMinsAgo = new Date(Date.now() - 15 * 60 * 1000);

  // Use aggregation to sum the numberOfRooms for active bookings
  const result = await this.aggregate([
    {
      $match: {
        roomId: new mongoose.Types.ObjectId(roomId),
        $or: [
          { status: 'confirmed' },
          { status: 'pending', createdAt: { $gte: fifteenMinsAgo } }
        ]
      }
    },
    {
      $group: {
        _id: null,
        totalBooked: { $sum: '$numberOfRooms' }
      }
    }
  ]);

  const totalBooked = result.length > 0 ? result[0].totalBooked : 0;
  const maxRooms = room.totalRooms || room.TotalRooms || 1;

  // If total booked rooms reach or exceed totalRooms, mark as unavailable
  const isAvailable = totalBooked < maxRooms;
  
  await Room.findByIdAndUpdate(roomId, { availability: isAvailable });
};

// Call updateRoomAvailability after a booking is saved (created or status updated)
BookingSchema.post('save', function() {
  this.constructor.updateRoomAvailability(this.roomId);
});

// Call updateRoomAvailability after a booking is updated or deleted via findOneAnd...
BookingSchema.post(/^findOneAnd/, async function(doc) {
  if (doc) {
    await doc.constructor.updateRoomAvailability(doc.roomId);
  }
});

export default mongoose.model('Booking', BookingSchema);
