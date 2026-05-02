import Theater from '../models/Theater.js';

export const getTheaters = async (req, res) => {
    try {
        const theaters = await Theater.find({});
        res.json(theaters);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createTheater = async (req, res) => {
    try {
        const theater = new Theater(req.body);
        const createdTheater = await theater.save();
        res.status(201).json(createdTheater);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteTheater = async (req, res) => {
    try {
        const theater = await Theater.findById(req.params.id);

        if (theater) {
            await theater.deleteOne();
            res.json({ message: 'Theater removed' });
        } else {
            res.status(404).json({ message: 'Theater not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
