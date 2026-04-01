import cron from 'node-cron';
import Booking from '../models/booking.model.js';


export const initCronJobs = () => {
 
  cron.schedule('0 * * * *', async () => {
    console.log('[Cron] Running scheduled check for completed bookings...');
    
    try {
      const now = new Date();
      const bookingsToComplete = await Booking.find({
        status: 'confirmed',
        checkOutDate: { $lt: now }
      });

      if (bookingsToComplete.length > 0) {
        for (const booking of bookingsToComplete) {
          booking.status = 'completed';
          await booking.save();
        }
        console.log(`[Cron] Successfully transitioned ${bookingsToComplete.length} bookings to 'completed'.`);
      }
    } catch (error) {
      console.error('[Cron] Error during booking status auto-update:', error);
    }
  });
};