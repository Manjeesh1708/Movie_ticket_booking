import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    showId: { type: mongoose.Schema.Types.ObjectId, ref: 'Show', required: true },
    seats: [{ type: String, required: true }],
    totalAmount: { type: Number, required: true },
    paymentStatus: { type: String, enum: ['Pending', 'Completed', 'Failed'], default: 'Pending' },
    status: { type: String, enum: ['LOCKED', 'CONFIRMED', 'CANCELLED'], default: 'LOCKED' },
    lockExpiresAt: { type: Date, required: true }
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);
