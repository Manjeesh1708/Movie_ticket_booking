import Show from '../models/Show.js';
import Booking from '../models/Booking.js';

export const getShowsByMovie = async (req, res) => {
    try {
        const shows = await Show.find({ movieId: req.params.movieId }).populate('theaterId');
        res.json(shows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createShow = async (req, res) => {
    try {
        const show = new Show(req.body);
        const createdShow = await show.save();
        res.status(201).json(createdShow);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getShowSeats = async (req, res) => {
    try {
        const show = await Show.findById(req.params.id);
        if (!show) return res.status(404).json({ message: 'Show not found' });

        // Find all active bookings for this show (LOCKED or CONFIRMED) where lock has not expired
        const activeBookings = await Booking.find({
            showId: req.params.id,
            $or: [
                { status: 'CONFIRMED' },
                { status: 'LOCKED', lockExpiresAt: { $gt: new Date() } }
            ]
        });

        // Extract booked seats
        let bookedSeats = [];
        let lockedSeats = [];
        activeBookings.forEach(booking => {
            if (booking.status === 'CONFIRMED') {
                bookedSeats.push(...booking.seats);
            } else {
                lockedSeats.push(...booking.seats);
            }
        });

        res.json({ totalSeats: show.totalSeats, bookedSeats, lockedSeats, show });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
export const getAllShows = async (req, res) => {
    try {
        const shows = await Show.find({}).populate('movieId').populate('theaterId');
        res.json(shows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteShow = async (req, res) => {
    try {
        const show = await Show.findById(req.params.id);
        if (show) {
            await show.deleteOne();
            res.json({ message: 'Show removed' });
        } else {
            res.status(404).json({ message: 'Show not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
