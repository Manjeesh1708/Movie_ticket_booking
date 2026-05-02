import express from 'express';
import { getCities, createCity, deleteCity } from '../controllers/cityController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getCities).post(protect, admin, createCity);
router.route('/:id').delete(protect, admin, deleteCity);

export default router;
