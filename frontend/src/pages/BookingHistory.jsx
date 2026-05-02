import { useEffect, useState } from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { Ticket, MapPin, Calendar, Clock } from 'lucide-react';
import clsx from 'clsx';
import Loader from '../components/Loader';

const BookingHistory = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const { data } = await axios.get('/api/bookings/my-bookings');
                // Sort by newest first
                setBookings(data.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)));
            } catch (error) {
                console.error("Error fetching bookings", error);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    if (loading) return <Loader message="Retrieving your tickets..." />;

    const getStatusChip = (status) => {
        const styles = {
            'CONFIRMED': 'bg-green-500/10 text-green-400 border-green-500/20',
            'LOCKED': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
            'CANCELLED': 'bg-red-500/10 text-red-400 border-red-500/20'
        };
        return (
            <span className={clsx("px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider", styles[status] || 'bg-gray-500/10 border-gray-500')}>
                {status}
            </span>
        );
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <Ticket className="text-indigo-400 w-8 h-8"/> My Bookings
            </h1>

            {bookings.length === 0 ? (
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center">
                    <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-800">
                        <Ticket className="w-8 h-8 text-gray-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">No tickets yet</h3>
                    <p className="text-gray-400">You haven't booked any movies. Grab a popcorn and book one!</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {bookings.map(booking => (
                        <div key={booking._id} className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-lg">
                            <div className="w-full md:w-48 bg-gray-800 shrink-0 aspect-[2/3] md:aspect-auto">
                                <img 
                                    src={booking.showId?.movieId?.posterUrl || 'https://via.placeholder.com/150'} 
                                    alt="Poster" 
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            
                            <div className="p-6 flex-1 flex flex-col justify-between">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h2 className="text-2xl font-bold text-white mb-1">{booking.showId?.movieId?.title || 'Unknown Movie'}</h2>
                                        <div className="text-gray-400 flex flex-col gap-1 text-sm mt-3">
                                            <span className="flex items-center gap-2"><MapPin className="w-4 h-4"/> {booking.showId?.theaterId?.name}</span>
                                            <span className="flex items-center gap-2"><Calendar className="w-4 h-4"/> {format(new Date(booking.showId.showTime), 'EEEE, MMMM do, yyyy')}</span>
                                            <span className="flex items-center gap-2 text-indigo-300 font-medium"><Clock className="w-4 h-4"/> {format(new Date(booking.showId.showTime), 'hh:mm a')}</span>
                                        </div>
                                    </div>
                                    <div>{getStatusChip(booking.status)}</div>
                                </div>
                                
                                <div className="border-t border-gray-800 pt-4 mt-4 flex flex-wrap justify-between items-end gap-4">
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Seats</p>
                                        <div className="flex flex-wrap gap-2">
                                            {booking.seats.map(seat => (
                                                <span key={seat} className="bg-gray-800 px-2 py-1 rounded text-sm text-gray-300 border border-gray-700">
                                                    {seat}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-gray-500 mb-1">Total Amount</p>
                                        <p className="text-2xl font-bold text-white">₹{booking.totalAmount}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default BookingHistory;
