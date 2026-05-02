import { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { GlobalContext } from '../context/GlobalContext';
import { Ticket, LogOut, Search, MapPin, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout, loading: authLoading } = useContext(AuthContext);
    const { city, setCity, searchQuery, setSearchQuery } = useContext(GlobalContext);
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        setMobileMenuOpen(false);
        navigate('/');
    };

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
        navigate('/'); // Redirect to home to see search results
    };

    const [cities, setCities] = useState(["Mumbai"]);

    useEffect(() => {
        const fetchCities = async () => {
            try {
                const { data } = await axios.get('/api/cities');
                if (data && data.length > 0) {
                    setCities(data.map(c => c.name));
                }
            } catch (error) {
                console.error('Error fetching cities:', error);
            }
        };
        fetchCities();
    }, []);

    return (
        <nav className="bg-gray-950 border-b border-gray-800 text-white sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center gap-4">
                
                {/* Logo */}
                <Link to="/" className="text-2xl font-bold flex items-center gap-2 text-indigo-400 shrink-0">
                    <Ticket className="w-8 h-8" /> 
                    <span className="hidden sm:block">CineBook</span>
                </Link>

                {/* Desktop Search */}
                <div className="hidden md:flex flex-1 max-w-xl relative">
                    <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input 
                        type="text" 
                        placeholder="Search movies by title, genre, or language..." 
                        value={searchQuery}
                        onChange={handleSearchChange}
                        className="w-full bg-gray-900 border border-gray-800 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                    />
                </div>

                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-6 shrink-0">
                    
                    {/* Location Dropdown */}
                    <div className="relative group cursor-pointer flex items-center gap-1 text-gray-300 hover:text-white transition">
                        <MapPin className="w-4 h-4 text-indigo-400" />
                        <span className="text-sm font-medium">{city}</span>
                        <div className="absolute top-full right-0 mt-2 w-48 py-2 bg-gray-900 border border-gray-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                            {cities.map(c => (
                                <div 
                                    key={c} 
                                    onClick={() => setCity(c)}
                                    className={`px-4 py-2 text-sm hover:bg-gray-800 transition ${c === city ? 'text-indigo-400 font-bold' : 'text-gray-300'}`}
                                >
                                    {c}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="w-px h-6 bg-gray-800"></div>

                    {!authLoading && (
                        user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium text-gray-300">Hi, {user.name.split(' ')[0]}</span>
                                {user.role === 'Admin' && (
                                    <Link to="/admin" className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-1 rounded hover:bg-indigo-500/20 transition uppercase tracking-wider font-bold">Admin</Link>
                                )}
                                <Link to="/my-bookings" className="text-sm text-gray-400 hover:text-white transition">Bookings</Link>
                                <button onClick={handleLogout} className="text-gray-400 hover:text-red-400 transition" title="Logout">
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/admin-login" className="text-indigo-900 hover:text-indigo-400 bg-indigo-500/5 px-2 py-1 rounded text-xs font-medium uppercase tracking-widest transition hidden xl:block">Admin</Link>
                                <Link to="/login" className="text-sm text-gray-300 hover:text-white transition">Login</Link>
                                <Link to="/register" className="text-sm bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition shadow-lg shadow-indigo-600/20">Sign Up</Link>
                            </div>
                        )
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button 
                    className="md:hidden text-gray-300 hover:text-white"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-gray-900 border-t border-gray-800 p-4 space-y-4 shadow-xl">
                    <div className="relative">
                        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input 
                            type="text" 
                            placeholder="Search movies..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-gray-950 border border-gray-800 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-indigo-500 transition"
                        />
                    </div>
                    
                    <div className="border border-gray-800 rounded-lg p-2 bg-gray-950">
                        <div className="text-xs text-gray-500 mb-2 pl-2 uppercase tracking-wider">Select City</div>
                        <div className="flex flex-wrap gap-2">
                            {cities.map(c => (
                                <button 
                                    key={c}
                                    onClick={() => { setCity(c); setMobileMenuOpen(false); }}
                                    className={`px-3 py-1.5 rounded text-sm transition ${c === city ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-2 border-t border-gray-800 flex flex-col gap-3">
                        {!authLoading && (
                            user ? (
                                <>
                                    <div className="text-indigo-400 font-bold mb-1">Hello, {user.name}</div>
                                    <Link to="/my-bookings" onClick={() => setMobileMenuOpen(false)} className="text-gray-300">My Bookings</Link>
                                    {user.role === 'Admin' && (
                                        <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="text-gray-300">Admin Dashboard</Link>
                                    )}
                                    <button onClick={handleLogout} className="text-left text-red-400 mt-2 flex items-center gap-2">
                                        <LogOut className="w-4 h-4" /> Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="bg-gray-800 text-center py-3 rounded-lg text-white">Login</Link>
                                    <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="bg-indigo-600 text-center py-3 rounded-lg text-white">Sign Up</Link>
                                    <Link to="/admin-login" onClick={() => setMobileMenuOpen(false)} className="text-center text-xs text-gray-500 mt-2">Admin Login</Link>
                                </>
                            )
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
