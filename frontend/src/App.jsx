import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import MovieDetails from './pages/MovieDetails';
import SeatSelection from './pages/SeatSelection';
import Payment from './pages/Payment';
import BookingHistory from './pages/BookingHistory';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import Footer from './components/Footer';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Loader from './components/Loader';

function App() {
  const { loading } = useContext(AuthContext);

  if (loading) {
    return <Loader fullPage message="Initializing CineBook..." />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-950 text-white font-sans">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/show/:id/seats" element={<SeatSelection />} />
            <Route path="/payment/:bookingId" element={<Payment />} />
            <Route path="/my-bookings" element={<BookingHistory />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
