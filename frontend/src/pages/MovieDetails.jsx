import { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Calendar, Clock, MapPin, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { GlobalContext } from '../context/GlobalContext';
import Loader from '../components/Loader';

const MovieDetails = () => {
    const { id } = useParams();
    const { city } = useContext(GlobalContext);
    const [movie, setMovie] = useState(null);
    const [shows, setShows] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const [movieRes, showsRes] = await Promise.all([
                    axios.get(`/api/movies/${id}`),
                    axios.get(`/api/shows/movie/${id}`)
                ]);
                setMovie(movieRes.data);
                setShows(showsRes.data);
            } catch (error) {
                console.error("Error fetching details", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [id]);

    if (loading) return <Loader message="Fetching showtimes..." />;
    if (!movie) return <div className="text-center mt-20 text-red-500">Movie not found!</div>;

    // Filter shows based on currently selected City
    const cityShows = shows.filter(show => show.theaterId?.city === city);

    // Group city shows by Date
    const groupedShows = cityShows.reduce((acc, show) => {
        const dateStr = format(new Date(show.showTime), 'yyyy-MM-dd');
        if (!acc[dateStr]) acc[dateStr] = [];
        acc[dateStr].push(show);
        return acc;
    }, {});

    return (
        <div className="max-w-5xl mx-auto">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row gap-8 bg-gray-900 p-8 rounded-2xl border border-gray-800 shadow-xl mb-12">
                <div className="w-full md:w-1/3 aspect-[2/3] bg-gray-800 rounded-xl overflow-hidden shrink-0">
                    {movie.posterUrl && movie.posterUrl !== 'https://via.placeholder.com/150' ? (
                        <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">No Poster</div>
                    )}
                </div>
                
                <div className="flex-1 text-white">
                    <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
                    <div className="flex flex-wrap gap-4 text-sm text-indigo-300 mb-6 font-medium">
                        <span className="bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">{movie.genre}</span>
                        <span className="bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">{movie.duration} Minutes</span>
                        <span className="bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20 uppercase">{movie.language}</span>
                    </div>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                        {movie.description}
                    </p>
                </div>
            </div>

            {/* Showtimes Section */}
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Calendar className="text-indigo-400" /> Select Showtime
            </h2>

            {Object.keys(groupedShows).length === 0 ? (
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center text-gray-400 flex flex-col items-center">
                    <AlertCircle className="w-12 h-12 mb-4 text-gray-600" />
                    <span className="text-xl font-bold text-white mb-2">No Shows in {city}</span>
                    <p>There are currently no scheduled shows for this movie in your selected city.</p>
                </div>
            ) : (
                <div className="space-y-8">
                    {Object.entries(groupedShows).map(([dateStr, dayShows]) => (
                        <div key={dateStr} className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-md">
                            <h3 className="text-xl font-semibold text-white mb-4 border-b border-gray-800 pb-3">
                                {format(new Date(dateStr), 'EEEE, MMMM do')}
                            </h3>
                            
                            <div className="space-y-6">
                                {/* Group by theater internally */}
                                {Object.values(dayShows.reduce((tAcc, show) => {
                                    if (!tAcc[show.theaterId._id]) tAcc[show.theaterId._id] = { theater: show.theaterId, shows: [] };
                                    tAcc[show.theaterId._id].shows.push(show);
                                    return tAcc;
                                }, {})).map(tGroup => (
                                    <div key={tGroup.theater._id} className="flex flex-col sm:flex-row sm:items-start gap-4">
                                        <div className="sm:w-1/3">
                                            <div className="flex items-center gap-2 text-white font-medium mb-1">
                                                <MapPin className="w-4 h-4 text-gray-400" /> {tGroup.theater.name}
                                            </div>
                                            <div className="text-sm text-gray-500 ml-6">{tGroup.theater.location}</div>
                                        </div>
                                        
                                        <div className="flex-1 flex flex-wrap gap-3">
                                            {tGroup.shows.map(show => (
                                                <Link 
                                                    key={show._id} 
                                                    to={`/show/${show._id}/seats`}
                                                    className="flex flex-col items-center bg-gray-800 hover:bg-indigo-600 hover:border-indigo-500 border border-gray-700 py-2 px-4 rounded-lg transition group"
                                                >
                                                    <span className="text-white font-medium flex items-center gap-1 group-hover:text-white">
                                                        <Clock className="w-3 h-3 text-gray-400 group-hover:text-indigo-200" />
                                                        {format(new Date(show.showTime), 'hh:mm a')}
                                                    </span>
                                                    <span className="text-xs text-gray-400 mt-1 group-hover:text-indigo-100">
                                                        ₹{show.price}
                                                    </span>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MovieDetails;
