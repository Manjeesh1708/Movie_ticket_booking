import Movie from '../models/Movie.js';

export const getMovies = async (req, res) => {
    try {
        const movies = await Movie.find({});
        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (movie) res.json(movie);
        else res.status(404).json({ message: 'Movie not found' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createMovie = async (req, res) => {
    try {
        const movie = new Movie(req.body);
        const createdMovie = await movie.save();
        res.status(201).json(createdMovie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (movie) res.json(movie);
        else res.status(404).json({ message: 'Movie not found' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id);
        if (movie) res.json({ message: 'Movie removed' });
        else res.status(404).json({ message: 'Movie not found' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
