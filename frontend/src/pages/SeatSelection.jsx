import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { ScreenShare } from 'lucide-react';
import clsx from 'clsx';
import Loader from '../components/Loader';

const SeatSelection = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [showData, setShowData] = useState(null);
    const [bookedSeats, setBookedSeats] = useState([]);
    const [lockedSeats, setLockedSeats] = useState([]);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [locking, setLocking] = useState(false);
    const [error, setError] = useState('');

    const COLS = 10;
    
    useEffect(() => {
        const fetchSeats = async () => {
            try {
                const { data } = await axios.get(`/api/shows/${id}/seats`);
                setShowData(data.show);
                setBookedSeats(data.bookedSeats);
                setLockedSeats(data.lockedSeats);
            } catch (err) {
                setError('Failed to load show details');
            } finally {
                setLoading(false);
            }
        };
        fetchSeats();
    }, [id]);

    if (loading) return <Loader message="Preparing the cinema hall..." />;
    if (error) return <div className="text-center mt-20 text-red-500">{error}</div>;

    const rows = Math.ceil(showData.totalSeats / COLS);
    
    const toggleSeat = (seatId) => {
        if (bookedSeats.includes(seatId) || lockedSeats.includes(seatId)) return;
        
        setSelectedSeats(prev => 
            prev.includes(seatId) ? prev.filter(s => s !== seatId) : [...prev, seatId]
        );
    };

    const handleLockSeats = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        if (selectedSeats.length === 0) return;

        setLocking(true);
        setError('');
        
        try {
            const amount = selectedSeats.length * showData.price;
            const { data } = await axios.post('/api/bookings/lock', {
                showId: id,
                seats: selectedSeats,
                totalAmount: amount
            });
            // Booking record created, navigate to payment page
            navigate(`/payment/${data._id}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to lock seats. They might have just been taken.');
            setLocking(false);
            // Refresh seats to get actual state
            const { data } = await axios.get(`/api/shows/${id}/seats`);
            setBookedSeats(data.bookedSeats);
            setLockedSeats(data.lockedSeats);
            setSelectedSeats([]);
        }
    };

    const generateSeats = () => {
        let seatElements = [];
        for (let r = 0; r < rows; r++) {
            let rowSeats = [];
            const rowLabel = String.fromCharCode(65 + r); // A, B, C...
            
            for (let c = 1; c <= COLS; c++) {
                const seatId = `${rowLabel}${c}`;
                // Check if this seat exceeds total seats
                if ((r * COLS) + c > showData.totalSeats) break;

                const isBooked = bookedSeats.includes(seatId);
                const isLocked = lockedSeats.includes(seatId);
                const isSelected = selectedSeats.includes(seatId);

                let seatClasses = "w-8 h-8 rounded-t-lg mx-1 my-1 flex items-center justify-center text-[10px] font-bold cursor-pointer transition select-none border-b-2 ";
                
                if (isBooked) {
                    seatClasses += "bg-red-900 border-red-700 text-red-400 cursor-not-allowed";
                } else if (isLocked) {
                    seatClasses += "bg-orange-900 border-orange-700 text-orange-400 cursor-not-allowed opacity-75";
                } else if (isSelected) {
                    seatClasses += "bg-indigo-500 border-indigo-700 text-white shadow-lg shadow-indigo-500/50 scale-110";
                } else {
                    seatClasses += "bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600 hover:border-gray-500";
                }

                rowSeats.push(
                    <div 
                        key={seatId} 
                        className={clsx(seatClasses)}
                        onClick={() => toggleSeat(seatId)}
                        title={isBooked || isLocked ? 'Unavailable' : seatId}
                    >
                        {c}
                    </div>
                );
            }
            
            seatElements.push(
                <div key={`row-${r}`} className="flex justify-center items-center mb-2">
                    <span className="w-6 text-center text-gray-500 font-bold mr-4 select-none">{rowLabel}</span>
                    <div className="flex">{rowSeats}</div>
                    <span className="w-6 text-center text-gray-500 font-bold ml-4 select-none">{rowLabel}</span>
                </div>
            );
        }
        return seatElements;
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-center text-white mb-8">Select Your Seats</h1>
            
            {error && <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-lg mb-8 text-center">{error}</div>}

            <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl shadow-2xl mb-8">
                {/* Screen */}
                <div className="mb-12 relative flex justify-center">
                    <div className="w-3/4 h-2 bg-indigo-500/50 rounded shadow-[0_15px_30px_rgba(99,102,241,0.4)]"></div>
                    <span className="absolute top-4 text-xs text-indigo-400 font-medium tracking-[0.3em] uppercase">All eyes this way</span>
                </div>

                {/* Seat Map */}
                <div className="overflow-x-auto pb-8">
                    <div className="min-w-fit mx-auto">
                        {generateSeats()}
                    </div>
                </div>

                {/* Legend */}
                <div className="flex justify-center gap-8 mt-8 pt-8 border-t border-gray-800">
                    <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-gray-700 border-b-2 border-gray-600 rounded-t"></div>
                        <span className="text-sm text-gray-400">Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-indigo-500 border-b-2 border-indigo-700 rounded-t"></div>
                        <span className="text-sm text-gray-400">Selected</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-orange-900 border-b-2 border-orange-700 rounded-t"></div>
                        <span className="text-sm text-gray-400">Locked</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-red-900 border-b-2 border-red-700 rounded-t"></div>
                        <span className="text-sm text-gray-400">Sold</span>
                    </div>
                </div>
            </div>

            {/* Bottom Bar Fixed */}
            {selectedSeats.length > 0 && (
                <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 p-4 px-6 md:px-12 flex justify-between items-center z-40 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
                    <div className="text-white">
                        <div className="text-sm text-gray-400">Selected Seats: <span className="font-bold text-white">{selectedSeats.join(', ')}</span></div>
                        <div className="text-xl font-bold mt-1">Total: ₹{selectedSeats.length * showData.price}</div>
                    </div>
                    <button 
                        onClick={handleLockSeats}
                        disabled={locking}
                        className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold py-3 px-8 rounded-lg shadow-lg shadow-indigo-600/30 transition"
                    >
                        {locking ? 'Locking...' : 'Book Tickets'}
                    </button>
                </div>
            )}
            
            {/* Add padding at bottom if seats are selected to not hide content behind fixed bar */}
            {selectedSeats.length > 0 && <div className="h-24"></div>}
        </div>
    );
};

export default SeatSelection;
