import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Clapperboard, MapPin } from 'lucide-react';
import { GlobalContext } from '../context/GlobalContext';
import Loader from '../components/Loader';

const Home = () => {
    const { searchQuery, city } = useContext(GlobalContext);
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const { data } = await axios.get('/api/movies');
                setMovies(data);
            } catch (error) {
                console.error('Error fetching movies', error);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    if (loading) return <Loader message="Finding movies near you..." />;

    // Filter movies based on the Real-time search query
    const filteredMovies = movies.filter(m => 
        (m.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
         m.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
         m.language.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 border-b border-gray-800 pb-6">
                <div className="flex items-center gap-3">
                    <Clapperboard className="w-8 h-8 text-indigo-500" />
                    <h1 className="text-3xl font-bold text-white">Recommended Movies</h1>
                </div>
                <div className="flex items-center gap-2 text-gray-400 bg-gray-900 px-4 py-2 rounded-lg border border-gray-800 shadow-inner">
                    <MapPin className="w-4 h-4 text-indigo-400" /> Currently showing in <span className="font-bold text-white">{city}</span>
                </div>
            </div>

            {searchQuery && (
                <div className="mb-6 text-gray-400">
                    Showing results for: <span className="text-white font-bold">"{searchQuery}"</span>
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredMovies.map(movie => (
                    <div key={movie._id} className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-indigo-500/50 transition group shadow-lg">
                        <div className="aspect-[2/3] overflow-hidden bg-gray-800">
                            {movie.posterUrl && movie.posterUrl !== 'https://via.placeholder.com/150' ? (
                                <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                            ) : (
                                <div className="w-full h-full flex flex-col justify-center items-center text-gray-500">
                                    <Clapperboard className="w-12 h-12 mb-2 opacity-50" />
                                    <span>No Poster</span>
                                </div>
                            )}
                        </div>
                        <div className="p-5">
                            <h2 className="text-xl font-bold text-white mb-2 truncate">{movie.title}</h2>
                            <p className="text-gray-400 text-sm mb-4 line-clamp-2">{movie.description}</p>
                            
                            <div className="flex justify-between items-center mb-4 text-xs text-gray-500">
                                <span>{movie.genre}</span>
                                <span>{movie.duration} min</span>
                                <span className="uppercase">{movie.language}</span>
                            </div>

                            <Link to={`/movie/${movie._id}`} className="block text-center w-full bg-slate-800 hover:bg-indigo-600 text-white py-2 rounded-lg transition font-medium">
                                View Details & Book
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
            
            {filteredMovies.length === 0 && (
                <div className="text-center text-gray-500 mt-20">
                    <p className="text-xl mb-2">No movies found.</p>
                    <p>Try adjusting your search query.</p>
                </div>
            )}
        </div>
    );
};

export default Home;
