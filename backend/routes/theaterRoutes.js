import express from 'express';
import { getTheaters, createTheater, deleteTheater } from '../controllers/theaterController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getTheaters).post(protect, admin, createTheater);
router.route('/:id').delete(protect, admin, deleteTheater);

export default router;
