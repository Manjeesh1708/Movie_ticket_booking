import express from 'express';
import { lockSeats, confirmPayment, getMyBookings, cancelBooking } from '../controllers/bookingController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/lock').post(protect, lockSeats);
router.route('/confirm').post(protect, confirmPayment);
router.route('/cancel').post(protect, cancelBooking);
router.route('/my-bookings').get(protect, getMyBookings);

export default router;
