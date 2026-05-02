import { useState,useEffect,useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

const AdminLogin = () => {
    const { login, logout, user, loading: authLoading } = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!authLoading && user) {
            if (user.role === 'Admin') navigate('/admin');
            else navigate('/');
        }
    }, [user, authLoading, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
            // Verify role AFTER login somehow? The context state might not update immediately inline,
            // but the login function actually sets the state. Wait, login is async but doesn't return the user object directly.
            // Let's rely on an API check hook, or just redirect and let the Navbar logic handle it.
            // We can actually redirect instantly to /admin and let AdminDashboard component kick them back if not admin.
            navigate('/admin');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid admin credentials');
            // ensure any partial logged-in non-admin session is cleared if it failed here
            logout();
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center mt-20">
            <div className="bg-gray-900 border border-indigo-900 p-8 rounded-2xl w-full max-w-md shadow-[0_0_40px_rgba(79,70,229,0.15)] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
                
                <ShieldAlert className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold mb-6 text-white text-center">Admin Access</h2>
                
                {error && <p className="text-red-400 mb-6 bg-red-900/20 border border-red-900 p-3 rounded text-center text-sm">{error}</p>}
                
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-indigo-300 text-sm font-medium mb-1">Admin Email</label>
                        <input 
                            type="email" 
                            className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                            value={email} onChange={(e) => setEmail(e.target.value)} required 
                            placeholder="admin@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-indigo-300 text-sm font-medium mb-1">Passkey</label>
                        <input 
                            type="password" 
                            className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                            value={password} onChange={(e) => setPassword(e.target.value)} required 
                            placeholder="••••••••"
                        />
                    </div>
                    <button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 mt-4 rounded-lg transition shadow-lg shadow-indigo-600/30">
                        {loading ? 'Authenticating...' : 'Secure Login'}
                    </button>
                    
                    <p className="text-gray-500 text-center mt-6 text-sm">
                        Not an admin? <Link to="/login" className="text-gray-400 hover:text-white transition">Return to User Login</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
