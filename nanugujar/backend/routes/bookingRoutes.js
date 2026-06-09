import express from 'express';
import { createBooking, getMyBookings, requestCancellation, approveCancellation, getAllBookings } from '../controllers/bookingController.js';
import { protectUser, protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// User Routes
router.route('/')
    .post(protectUser, createBooking)
    .get(protectAdmin, getAllBookings); // Admin view all

router.get('/mybookings', protectUser, getMyBookings);
router.put('/:id/cancel-request', protectUser, requestCancellation);

// Admin Routes
router.put('/:id/approve-cancel', protectAdmin, approveCancellation);

export default router;
