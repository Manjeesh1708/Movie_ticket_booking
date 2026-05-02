import express from 'express';
import { getShowsByMovie, createShow, getShowSeats, getAllShows, deleteShow } from '../controllers/showController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, admin, getAllShows).post(protect, admin, createShow);
router.route('/movie/:movieId').get(getShowsByMovie);
router.route('/:id/seats').get(getShowSeats);
router.route('/:id').delete(protect, admin, deleteShow);

export default router;
