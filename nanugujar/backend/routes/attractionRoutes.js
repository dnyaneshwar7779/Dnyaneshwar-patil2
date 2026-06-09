import express from 'express';
import { getAttractions, createAttraction, deleteAttraction } from '../controllers/attractionController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(getAttractions)
    .post(protectAdmin, createAttraction);

router.route('/:id')
    .delete(protectAdmin, deleteAttraction);

export default router;
