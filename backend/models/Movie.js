import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    duration: { type: Number, required: true }, // in minutes
    genre: { type: String, required: true },
    language: { type: String, required: true },
    posterUrl: { type: String, default: 'https://via.placeholder.com/150' }
}, { timestamps: true });

export default mongoose.model('Movie', movieSchema);
