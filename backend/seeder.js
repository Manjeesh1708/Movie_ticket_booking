import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

import User from './models/User.js';
import Movie from './models/Movie.js';
import Theater from './models/Theater.js';
import Show from './models/Show.js';

dotenv.config();

const importData = async () => {
    try {
        await connectDB();

        await User.deleteMany();
        await Movie.deleteMany();
        await Theater.deleteMany();
        await Show.deleteMany();

        console.log('Database Cleared!');

        // Create Admin User
        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'password123',
            role: 'Admin'
        });

        console.log('Admin imported: email=admin@example.com password=password123');

        // Create Movies
        const createdMovies = await Movie.insertMany([
            {
                title: 'Salaar: Part 1 - Ceasefire',
                description: 'A gang leader tries to keep a promise made to his dying friend and takes on the other criminal gangs.',
                duration: 175,
                genre: 'Action, Thriller',
                language: 'Telugu / Hindi',
                posterUrl: 'https://image.tmdb.org/t/p/w500/1pPjKEBAiyK2vVebd4XgMhBq0M.jpg'
            },
            {
                title: 'Dhurandhar',
                description: 'An epic tale of a formidable warrior out to conquer the impossible.',
                duration: 150,
                genre: 'Action, Drama',
                language: 'Hindi',
                posterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=500'
            },
            {
                title: 'Dune: Part Two',
                description: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
                duration: 166,
                genre: 'Sci-Fi, Adventure',
                language: 'English',
                posterUrl: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2JGqqc9cX.jpg'
            }
        ]);
        console.log('Movies imported!');

        // Create Theaters
        const createdTheaters = await Theater.insertMany([
            { name: 'PVR Cinemas', location: 'Infinity Mall, Andheri', city: 'Mumbai' },
            { name: 'INOX Laserplex', location: 'Nariman Point', city: 'Mumbai' },
            { name: 'Cinepolis', location: 'Nexus Mall, Kukatpally', city: 'Hyderabad' },
            { name: 'AMB Cinemas', location: 'Gachibowli', city: 'Hyderabad' },
            { name: 'PVR Forum', location: 'Koramangala', city: 'Bangalore' }
        ]);
        console.log('Theaters imported!');

        // Create Shows
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const buildTime = (date, hours, minutes) => {
            const d = new Date(date);
            d.setHours(hours, minutes, 0, 0);
            return d;
        };

        const shows = [
            // Salaar Shows (Mumbai)
            { movieId: createdMovies[0]._id, theaterId: createdTheaters[0]._id, showTime: buildTime(today, 18, 0), price: 250, totalSeats: 60 },
            { movieId: createdMovies[0]._id, theaterId: createdTheaters[1]._id, showTime: buildTime(tomorrow, 20, 30), price: 300, totalSeats: 80 },
            // Salaar Shows (Hyderabad)
            { movieId: createdMovies[0]._id, theaterId: createdTheaters[3]._id, showTime: buildTime(today, 19, 0), price: 200, totalSeats: 100 },
            // Salaar Shows (Bangalore)
            { movieId: createdMovies[0]._id, theaterId: createdTheaters[4]._id, showTime: buildTime(today, 21, 30), price: 350, totalSeats: 120 },
            
            // Dhurandhar Shows
            { movieId: createdMovies[1]._id, theaterId: createdTheaters[0]._id, showTime: buildTime(today, 15, 30), price: 200, totalSeats: 50 },
            { movieId: createdMovies[1]._id, theaterId: createdTheaters[2]._id, showTime: buildTime(tomorrow, 11, 0), price: 180, totalSeats: 60 },

            // Dune Shows
            { movieId: createdMovies[2]._id, theaterId: createdTheaters[1]._id, showTime: buildTime(today, 21, 0), price: 400, totalSeats: 100 },
            { movieId: createdMovies[2]._id, theaterId: createdTheaters[4]._id, showTime: buildTime(tomorrow, 17, 0), price: 420, totalSeats: 80 }
        ];

        await Show.insertMany(shows);
        console.log('Shows imported!');

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

importData();
