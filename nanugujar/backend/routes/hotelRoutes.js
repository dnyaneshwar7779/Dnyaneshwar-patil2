import express from 'express';
import { getHotels, getHotelById, createHotel, updateHotel } from '../controllers/hotelController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(getHotels)
    .post(protectAdmin, createHotel);

router.route('/:id')
    .get(getHotelById)
    .put(protectAdmin, updateHotel);

export default router;
