import City from '../models/City.js';

export const getCities = async (req, res) => {
    try {
        const cities = await City.find({});
        res.json(cities);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createCity = async (req, res) => {
    try {
        const { name } = req.body;
        const existingCity = await City.findOne({ name });
        if (existingCity) {
            return res.status(400).json({ message: 'City already exists' });
        }
        
        const city = new City({ name });
        const createdCity = await city.save();
        res.status(201).json(createdCity);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteCity = async (req, res) => {
    try {
        const city = await City.findById(req.params.id);

        if (city) {
            await city.deleteOne();
            res.json({ message: 'City removed' });
        } else {
            res.status(404).json({ message: 'City not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
