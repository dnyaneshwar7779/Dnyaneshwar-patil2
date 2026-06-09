import express from 'express';
import { createRoom, updateRoom } from '../controllers/roomController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .post(protectAdmin, createRoom);

router.route('/:id')
    .put(protectAdmin, updateRoom);

export default router;
