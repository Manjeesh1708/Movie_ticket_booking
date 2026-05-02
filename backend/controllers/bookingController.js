import Booking from '../models/Booking.js';
import Show from '../models/Show.js';

export const lockSeats = async (req, res) => {
    const { showId, seats, totalAmount } = req.body;

    // Concurrency Check: Ensure seats aren't already locked or confirmed by someone else
    const activeBookings = await Booking.find({
        showId,
        seats: { $in: seats },
        $or: [
            { status: 'CONFIRMED' },
            { status: 'LOCKED', lockExpiresAt: { $gt: new Date() } }
        ]
    });

    if (activeBookings.length > 0) {
        return res.status(400).json({ message: 'One or more selected seats are no longer available.' });
    }

    
    const lockExpiresAt = new Date(new Date().getTime() + 5 * 60000); // 5 mins

    try {
        const booking = new Booking({
            userId: req.user._id,
            showId,
            seats,
            totalAmount,
            status: 'LOCKED',
            lockExpiresAt
        });

        const createdBooking = await booking.save();
        res.status(201).json(createdBooking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const confirmPayment = async (req, res) => {
    const { bookingId, paymentId } = req.body;

    try {
        const booking = await Booking.findById(bookingId);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        if (booking.status === 'CONFIRMED') {
            return res.status(400).json({ message: 'Booking already confirmed' });
        }

        if (new Date() > booking.lockExpiresAt) {
            booking.status = 'CANCELLED';
            await booking.save();
            return res.status(400).json({ message: 'Seat lock expired. Please select seats again.' });
        }

        // Mock payment verification logic (Assuming paymentId comes from frontend Razorpay mock)
        if (paymentId) {
            booking.paymentStatus = 'Completed';
            booking.status = 'CONFIRMED';
            const updatedBooking = await booking.save();
            res.json(updatedBooking);
        } else {
            res.status(400).json({ message: 'Payment failed' });
        }

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const cancelBooking = async (req, res) => {
    const { bookingId } = req.body;
    try {
        const booking = await Booking.findById(bookingId);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        
        if (booking.status === 'CONFIRMED') {
            return res.status(400).json({ message: 'Cannot cancel a confirmed booking.' });
        }

        // Release the lock
        booking.status = 'CANCELLED';
        await booking.save();

        res.json({ message: 'Booking cancelled and seats released.' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.user._id })
            .populate({
                path: 'showId',
                populate: [
                    { path: 'movieId', select: 'title posterUrl' },
                    { path: 'theaterId', select: 'name location' }
                ]
            });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
