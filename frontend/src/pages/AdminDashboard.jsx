import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Plus, Trash2, Edit, Save, X, Film, MapPin, MonitorPlay, Calendar } from 'lucide-react';

const AdminDashboard = () => {
    const { user, loading } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [activeTab, setActiveTab] = useState('movies');

    // Movies
    const [movies, setMovies] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [duration, setDuration] = useState('');
    const [genre, setGenre] = useState('');
    const [language, setLanguage] = useState('');
    const [posterUrl, setPosterUrl] = useState('');
    const [editingId, setEditingId] = useState(null);

    // Cities
    const [cities, setCities] = useState([]);
    const [cityName, setCityName] = useState('');

    // Theaters
    const [theaters, setTheaters] = useState([]);
    const [theaterName, setTheaterName] = useState('');
    const [theaterLocation, setTheaterLocation] = useState('');
    const [theaterCity, setTheaterCity] = useState('');

    // Shows
    const [shows, setShows] = useState([]);
    const [showMovieId, setShowMovieId] = useState('');
    const [showTheaterId, setShowTheaterId] = useState('');
    const [showCity, setShowCity] = useState('');
    const [showTime, setShowTime] = useState('');
    const [showPrice, setShowPrice] = useState('');

    useEffect(() => {
        if (!loading) {
            if (!user || user.role !== 'Admin') {
                navigate('/');
            } else {
                fetchMovies();
                fetchCities();
                fetchTheaters();
                fetchShows();
            }
        }
    }, [user, loading, navigate]);

    const fetchMovies = async () => {
        try {
            const { data } = await axios.get('/api/movies');
            setMovies(data);
        } catch (error) { console.error('Error fetching movies'); }
    };

    const fetchCities = async () => {
        try {
            const { data } = await axios.get('/api/cities');
            setCities(data);
        } catch (error) { console.error('Error fetching cities'); }
    };

    const fetchTheaters = async () => {
        try {
            const { data } = await axios.get('/api/theaters');
            setTheaters(data);
        } catch (error) { console.error('Error fetching theaters'); }
    };

    const fetchShows = async () => {
        try {
            const { data } = await axios.get('/api/shows');
            setShows(data);
        } catch (error) { console.error('Error fetching shows'); }
    };

    // ----- MOVIE HANDLERS -----
    const handleSubmitMovie = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await axios.put(`/api/movies/${editingId}`, { title, description, duration: Number(duration), genre, language, posterUrl });
            } else {
                await axios.post('/api/movies', { title, description, duration: Number(duration), genre, language, posterUrl });
            }
            setEditingId(null);
            setTitle(''); setDescription(''); setDuration(''); setGenre(''); setLanguage(''); setPosterUrl('');
            fetchMovies();
        } catch (error) { console.error('Error saving movie'); }
    };

    const handleEditClick = (movie) => {
        setEditingId(movie._id);
        setTitle(movie.title); setDescription(movie.description); setDuration(movie.duration.toString());
        setGenre(movie.genre); setLanguage(movie.language); setPosterUrl(movie.posterUrl);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDeleteMovie = async (id) => {
        if(confirm('Are you sure you want to delete this movie?')) {
            try { await axios.delete(`/api/movies/${id}`); fetchMovies(); } catch (error) { console.error('Delete failed'); }
        }
    };

    // ----- CITY HANDLERS -----
    const handleSubmitCity = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/cities', { name: cityName });
            setCityName('');
            fetchCities();
        } catch (error) { console.error('Error saving city'); }
    };

    const handleDeleteCity = async (id) => {
        if(confirm('Are you sure you want to delete this city?')) {
            try { await axios.delete(`/api/cities/${id}`); fetchCities(); } catch (error) { console.error('Delete failed'); }
        }
    };

    // ----- THEATER HANDLERS -----
    const handleSubmitTheater = async (e) => {
        e.preventDefault();
        if (!theaterCity) return alert('Please select a city');
        try {
            await axios.post('/api/theaters', { name: theaterName, location: theaterLocation, city: theaterCity });
            setTheaterName(''); setTheaterLocation(''); setTheaterCity('');
            fetchTheaters();
        } catch (error) { console.error('Error saving theater'); }
    };

    const handleDeleteTheater = async (id) => {
        if(confirm('Are you sure you want to delete this theater?')) {
            try { await axios.delete(`/api/theaters/${id}`); fetchTheaters(); } catch (error) { console.error('Delete failed'); }
        }
    };

    // ----- SHOW HANDLERS -----
    const handleSubmitShow = async (e) => {
        e.preventDefault();
        if (!showMovieId || !showTheaterId || !showTime || !showPrice) {
            return alert('Please fill all fields');
        }
        try {
            await axios.post('/api/shows', { 
                movieId: showMovieId, 
                theaterId: showTheaterId, 
                showTime: new Date(showTime), 
                price: Number(showPrice) 
            });
            setShowMovieId(''); setShowTheaterId(''); setShowCity(''); setShowTime(''); setShowPrice('');
            fetchShows();
        } catch (error) { console.error('Error saving show'); }
    };

    const handleDeleteShow = async (id) => {
        if(confirm('Are you sure you want to delete this show?')) {
            try { await axios.delete(`/api/shows/${id}`); fetchShows(); } catch (error) { console.error('Delete failed'); }
        }
    };

    const filteredTheatersByCity = showCity ? theaters.filter(t => t.city === showCity) : [];

    if (!user || user.role !== 'Admin') return null;

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <ShieldAlert className="text-indigo-500 w-8 h-8"/> Admin Dashboard
            </h1>

            <div className="flex gap-4 mb-8 border-b border-gray-800 pb-2 overflow-x-auto">
                <button onClick={() => setActiveTab('movies')} className={`flex items-center gap-2 px-4 py-3 font-bold rounded-t-lg transition whitespace-nowrap ${activeTab === 'movies' ? 'bg-indigo-600/10 text-indigo-400 border-b-2 border-indigo-500' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'}`}><Film className="w-5 h-5"/> Movies</button>
                <button onClick={() => setActiveTab('cities')} className={`flex items-center gap-2 px-4 py-3 font-bold rounded-t-lg transition whitespace-nowrap ${activeTab === 'cities' ? 'bg-indigo-600/10 text-indigo-400 border-b-2 border-indigo-500' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'}`}><MapPin className="w-5 h-5"/> Cities</button>
                <button onClick={() => setActiveTab('theaters')} className={`flex items-center gap-2 px-4 py-3 font-bold rounded-t-lg transition whitespace-nowrap ${activeTab === 'theaters' ? 'bg-indigo-600/10 text-indigo-400 border-b-2 border-indigo-500' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'}`}><MonitorPlay className="w-5 h-5"/> Theaters</button>
                <button onClick={() => setActiveTab('shows')} className={`flex items-center gap-2 px-4 py-3 font-bold rounded-t-lg transition whitespace-nowrap ${activeTab === 'shows' ? 'bg-indigo-600/10 text-indigo-400 border-b-2 border-indigo-500' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'}`}><Calendar className="w-5 h-5"/> Shows</button>
            </div>

            {/* TAB: MOVIES */}
            {activeTab === 'movies' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl md:col-span-1 h-min">
                        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            {editingId ? <Edit className="w-5 h-5"/> : <Plus className="w-5 h-5"/>} 
                            {editingId ? 'Edit Movie' : 'Add Movie'}
                        </h2>
                        <form onSubmit={handleSubmitMovie} className="space-y-4">
                            <input className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                            <textarea className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" placeholder="Description" rows="3" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
                            <input type="number" className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" placeholder="Duration (mins)" value={duration} onChange={(e) => setDuration(e.target.value)} required />
                            <input className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" placeholder="Genre" value={genre} onChange={(e) => setGenre(e.target.value)} required />
                            <input className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" placeholder="Language" value={language} onChange={(e) => setLanguage(e.target.value)} required />
                            <input className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" placeholder="Poster URL" value={posterUrl} onChange={(e) => setPosterUrl(e.target.value)} />
                            
                            <div className="flex gap-2">
                                <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 text-sm md:text-base rounded-lg transition flex justify-center items-center gap-2">
                                    {editingId ? <><Save className="w-4 h-4"/> Update</> : 'Add Movie'}
                                </button>
                                {editingId && (
                                    <button type="button" onClick={() => {
                                        setEditingId(null);
                                        setTitle(''); setDescription(''); setDuration(''); setGenre(''); setLanguage(''); setPosterUrl('');
                                    }} className="bg-gray-700 hover:bg-gray-600 px-4 rounded-lg flex items-center justify-center text-gray-300 transition">
                                        <X className="w-5 h-5" />
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl md:col-span-2">
                        <h2 className="text-xl font-bold text-white mb-6">Manage Movies</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-gray-400">
                                <thead className="bg-gray-800 text-gray-300 text-xs uppercase">
                                    <tr>
                                        <th className="px-4 py-3 rounded-tl-lg">Movie</th>
                                        <th className="px-4 py-3">Language</th>
                                        <th className="px-4 py-3">Duration</th>
                                        <th className="px-4 py-3 rounded-tr-lg text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {movies.map(movie => (
                                        <tr key={movie._id} className="border-b border-gray-800 last:border-0 hover:bg-gray-800/50 transition">
                                            <td className="px-4 py-4 font-medium text-white flex items-center gap-3">
                                                <img src={movie.posterUrl} className="w-10 h-14 object-cover rounded bg-gray-700" alt="poster" />
                                                {movie.title}
                                            </td>
                                            <td className="px-4 py-4 uppercase text-xs">{movie.language}</td>
                                            <td className="px-4 py-4">{movie.duration}m</td>
                                            <td className="px-4 py-4 text-right whitespace-nowrap">
                                                <button onClick={() => handleEditClick(movie)} className="text-indigo-400 hover:text-indigo-300 p-2 hover:bg-indigo-400/10 rounded-lg transition mr-1"><Edit className="w-5 h-5"/></button>
                                                <button onClick={() => handleDeleteMovie(movie._id)} className="text-red-400 hover:text-red-300 p-2 hover:bg-red-400/10 rounded-lg transition"><Trash2 className="w-5 h-5"/></button>
                                            </td>
                                        </tr>
                                    ))}
                                    {movies.length === 0 && (
                                        <tr><td colSpan="4" className="text-center py-8">No movies added yet.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB: CITIES */}
            {activeTab === 'cities' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl md:col-span-1 h-min">
                        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Plus className="w-5 h-5"/> Add City</h2>
                        <form onSubmit={handleSubmitCity} className="space-y-4">
                            <input className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" placeholder="City Name" value={cityName} onChange={(e) => setCityName(e.target.value)} required />
                            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-lg transition flex justify-center items-center gap-2">Add City</button>
                        </form>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl md:col-span-2">
                        <h2 className="text-xl font-bold text-white mb-6">Manage Cities</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-gray-400">
                                <thead className="bg-gray-800 text-gray-300 text-xs uppercase">
                                    <tr>
                                        <th className="px-4 py-3 rounded-tl-lg">City Name</th>
                                        <th className="px-4 py-3 rounded-tr-lg text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cities.map(city => (
                                        <tr key={city._id} className="border-b border-gray-800 last:border-0 hover:bg-gray-800/50 transition">
                                            <td className="px-4 py-4 font-medium text-white">{city.name}</td>
                                            <td className="px-4 py-4 text-right whitespace-nowrap">
                                                <button onClick={() => handleDeleteCity(city._id)} className="text-red-400 hover:text-red-300 p-2 hover:bg-red-400/10 rounded-lg transition"><Trash2 className="w-5 h-5"/></button>
                                            </td>
                                        </tr>
                                    ))}
                                    {cities.length === 0 && (
                                        <tr><td colSpan="2" className="text-center py-8">No cities added yet.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB: THEATERS */}
            {activeTab === 'theaters' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl md:col-span-1 h-min">
                        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Plus className="w-5 h-5"/> Add Theater</h2>
                        <form onSubmit={handleSubmitTheater} className="space-y-4">
                            <input className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" placeholder="Theater Name" value={theaterName} onChange={(e) => setTheaterName(e.target.value)} required />
                            <input className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" placeholder="Location/Address" value={theaterLocation} onChange={(e) => setTheaterLocation(e.target.value)} required />
                            <select className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" value={theaterCity} onChange={(e) => setTheaterCity(e.target.value)} required>
                                <option value="" disabled>Select City</option>
                                {cities.map(city => (
                                    <option key={city._id} value={city.name}>{city.name}</option>
                                ))}
                            </select>
                            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-lg transition flex justify-center items-center gap-2">Add Theater</button>
                        </form>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl md:col-span-2">
                        <h2 className="text-xl font-bold text-white mb-6">Manage Theaters</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-gray-400">
                                <thead className="bg-gray-800 text-gray-300 text-xs uppercase">
                                    <tr>
                                        <th className="px-4 py-3 rounded-tl-lg">Theater Name</th>
                                        <th className="px-4 py-3">Location</th>
                                        <th className="px-4 py-3">City</th>
                                        <th className="px-4 py-3 rounded-tr-lg text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {theaters.map(theater => (
                                        <tr key={theater._id} className="border-b border-gray-800 last:border-0 hover:bg-gray-800/50 transition">
                                            <td className="px-4 py-4 font-medium text-white">{theater.name}</td>
                                            <td className="px-4 py-4 text-xs">{theater.location}</td>
                                            <td className="px-4 py-4"><span className="bg-gray-800 px-2 py-1 rounded-full text-xs text-indigo-300">{theater.city}</span></td>
                                            <td className="px-4 py-4 text-right whitespace-nowrap">
                                                <button onClick={() => handleDeleteTheater(theater._id)} className="text-red-400 hover:text-red-300 p-2 hover:bg-red-400/10 rounded-lg transition"><Trash2 className="w-5 h-5"/></button>
                                            </td>
                                        </tr>
                                    ))}
                                    {theaters.length === 0 && (
                                        <tr><td colSpan="4" className="text-center py-8">No theaters added yet.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB: SHOWS */}
            {activeTab === 'shows' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl md:col-span-1 h-min">
                        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Plus className="w-5 h-5"/> Assignment</h2>
                        <form onSubmit={handleSubmitShow} className="space-y-4">
                            <select className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" value={showMovieId} onChange={(e) => setShowMovieId(e.target.value)} required>
                                <option value="" disabled>Select Movie</option>
                                {movies.map(movie => <option key={movie._id} value={movie._id}>{movie.title}</option>)}
                            </select>
                            <select className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" value={showCity} onChange={(e) => { setShowCity(e.target.value); setShowTheaterId(''); }} required>
                                <option value="" disabled>Select City</option>
                                {cities.map(city => <option key={city._id} value={city.name}>{city.name}</option>)}
                                {cities.length === 0 && <option value="" disabled>No cities available. Add one first.</option>}
                            </select>
                            <select className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed" value={showTheaterId} onChange={(e) => setShowTheaterId(e.target.value)} required disabled={!showCity}>
                                <option value="" disabled>{showCity ? 'Select Theater' : 'Select City First'}</option>
                                {filteredTheatersByCity.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                                {showCity && filteredTheatersByCity.length === 0 && <option value="" disabled>No theaters in this city.</option>}
                            </select>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 px-1">Show Time</label>
                                <input type="datetime-local" className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" value={showTime} onChange={(e) => setShowTime(e.target.value)} required />
                            </div>
                            <input type="number" className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500" placeholder="Price (INR)" value={showPrice} onChange={(e) => setShowPrice(e.target.value)} required />
                            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-lg transition flex justify-center items-center gap-2">Assign Movie</button>
                        </form>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl md:col-span-2">
                        <h2 className="text-xl font-bold text-white mb-6">Manage Shows</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-gray-400 text-sm">
                                <thead className="bg-gray-800 text-gray-300 text-xs uppercase">
                                    <tr>
                                        <th className="px-4 py-3 rounded-tl-lg">Movie</th>
                                        <th className="px-4 py-3">Theater & City</th>
                                        <th className="px-4 py-3">Time</th>
                                        <th className="px-4 py-3">Price</th>
                                        <th className="px-4 py-3 rounded-tr-lg text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {shows.map(show => (
                                        <tr key={show._id} className="border-b border-gray-800 last:border-0 hover:bg-gray-800/50 transition">
                                            <td className="px-4 py-4 font-medium text-white">{show.movieId?.title || 'Unknown'}</td>
                                            <td className="px-4 py-4">
                                                <div className="text-white">{show.theaterId?.name || 'Unknown'}</div>
                                                <div className="text-xs text-indigo-400">{show.theaterId?.city || 'Unknown'}</div>
                                            </td>
                                            <td className="px-4 py-4">{new Date(show.showTime).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</td>
                                            <td className="px-4 py-4 text-white">₹{show.price}</td>
                                            <td className="px-4 py-4 text-right whitespace-nowrap">
                                                <button onClick={() => handleDeleteShow(show._id)} className="text-red-400 hover:text-red-300 p-2 hover:bg-red-400/10 rounded-lg transition"><Trash2 className="w-5 h-5"/></button>
                                            </td>
                                        </tr>
                                    ))}
                                    {shows.length === 0 && (
                                        <tr><td colSpan="5" className="text-center py-8">No shows assigned yet.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;

