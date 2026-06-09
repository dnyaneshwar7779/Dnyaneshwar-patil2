import express from 'express';
import { createCarRental, getAllCarRentals } from '../controllers/carRentalController.js';
import { protectUser, protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .post(protectUser, createCarRental)
    .get(protectAdmin, getAllCarRentals);

export default router;
