import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle2, AlertCircle } from 'lucide-react';

const Payment = () => {
    const { bookingId } = useParams();
    const navigate = useNavigate();
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
    const [status, setStatus] = useState('pending'); // pending, success, failed
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Countdown timer
        if (timeLeft <= 0) {
            setStatus('failed');
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    const handleMockPayment = async () => {
        if (status === 'failed') return;
        
        setLoading(true);
        try {
            // Mock payment ID from Razorpay
            const mockPaymentId = `pay_${Math.random().toString(36).substring(2, 10)}`;
            
            await axios.post('/api/bookings/confirm', {
                bookingId,
                paymentId: mockPaymentId
            });
            
            setStatus('success');
            setTimeout(() => {
                navigate('/my-bookings');
            }, 3000);
        } catch (error) {
            setStatus('failed');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async () => {
        if (status !== 'pending') return;
        setLoading(true);
        try {
            await axios.post('/api/bookings/cancel', { bookingId });
            setStatus('cancelled');
        } catch (error) {
            console.error('Cancel failed', error);
        } finally {
            setLoading(false);
        }
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <div className="flex justify-center items-center mt-20">
            <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl w-full max-w-md shadow-2xl text-center">
                
                {status === 'pending' && (
                    <>
                        <h2 className="text-2xl font-bold text-white mb-2">Complete Payment</h2>
                        <p className="text-gray-400 mb-6">Your seats are locked for a limited time.</p>

                        <div className="text-4xl font-mono font-bold text-orange-500 mb-8 bg-gray-800 py-4 rounded-xl border border-gray-700">
                            {formatTime(timeLeft)}
                        </div>

                        <div className="flex flex-col gap-3">
                            <button 
                                onClick={handleMockPayment}
                                disabled={loading}
                                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-indigo-600/30 flex justify-center items-center gap-2 text-lg"
                            >
                                {loading ? 'Processing...' : 'Pay with Mock Razorpay'}
                            </button>
                            
                            <button 
                                onClick={handleCancel}
                                disabled={loading}
                                className="w-full bg-transparent hover:bg-red-500/10 text-red-400 border border-red-500/20 font-bold py-3 rounded-xl transition flex justify-center items-center text-sm"
                            >
                                Cancel & Release Seats
                            </button>
                        </div>
                    </>
                )}

                {status === 'success' && (
                    <div className="py-8">
                        <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
                        <h2 className="text-3xl font-bold text-white mb-2">Payment Successful!</h2>
                        <p className="text-gray-400">Tickets confirmed. Redirecting to your bookings...</p>
                    </div>
                )}

                {status === 'cancelled' && (
                    <div className="py-8">
                        <AlertCircle className="w-20 h-20 text-red-500 mx-auto mb-6" />
                        <h2 className="text-3xl font-bold text-white mb-2">Payment Cancelled</h2>
                        <p className="text-gray-400 mb-8">Your seat lock has been immediately released.</p>
                        <button 
                            onClick={() => navigate(-1)}
                            className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 px-8 rounded-lg transition border border-gray-700"
                        >
                            Return to Seats
                        </button>
                    </div>
                )}

                {status === 'failed' && (
                    <div className="py-8">
                        <AlertCircle className="w-20 h-20 text-red-500 mx-auto mb-6" />
                        <h2 className="text-3xl font-bold text-white mb-2">Payment Failed / Expired</h2>
                        <p className="text-gray-400 mb-8">The seat lock has expired or payment failed. Please try again.</p>
                        <button 
                            onClick={() => navigate('/')}
                            className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 px-8 rounded-lg transition border border-gray-700"
                        >
                            Back to Home
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Payment;
