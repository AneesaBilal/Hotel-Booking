import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CurrencyProvider } from './contexts/CurrencyContext';
import { LangProvider } from './contexts/LangContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import Home from './pages/Home';
import Hotels from './pages/Hotels';
import HotelDetail from './pages/HotelDetail';
import BookingPage from './pages/Booking';
import BookingDetail from './pages/BookingDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardLayout from './pages/Dashboard';
import Overview from './pages/dashboard/Overview';
import Bookings from './pages/dashboard/Bookings';
import Favorites from './pages/dashboard/Favorites';
import Reviews from './pages/dashboard/Reviews';
import Notifications from './pages/dashboard/Notifications';
import Profile from './pages/dashboard/Profile';
import Settings from './pages/dashboard/Settings';
import OwnerLayout from './pages/owner/OwnerLayout';
import OwnerOverview from './pages/owner/OwnerOverview';
import OwnerHotels from './pages/owner/OwnerHotels';
import OwnerRooms from './pages/owner/OwnerRooms';
import OwnerBookings from './pages/owner/OwnerBookings';
import OwnerReviews from './pages/owner/OwnerReviews';
import OwnerAnalytics from './pages/owner/OwnerAnalytics';
import OwnerSettings from './pages/owner/OwnerSettings';
import AdminLayout from './pages/admin/AdminLayout';
import AdminOverview from './pages/admin/AdminOverview';
import AdminUsers from './pages/admin/AdminUsers';
import AdminOwners from './pages/admin/AdminOwners';
import AdminHotels from './pages/admin/AdminHotels';
import AdminBookings from './pages/admin/AdminBookings';
import AdminReviews from './pages/admin/AdminReviews';
import AdminSettings from './pages/admin/AdminSettings';
import Destinations from './pages/Destinations';
import Offers from './pages/Offers';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <AuthProvider>
      <CurrencyProvider>
        <LangProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/hotels" element={<Hotels />} />
                <Route path="/hotels/:slug" element={<HotelDetail />} />
                <Route path="/booking" element={<BookingPage />} />
                <Route path="/bookings/:id" element={<BookingDetail />} />
                <Route path="/destinations" element={<Destinations />} />
                <Route path="/offers" element={<Offers />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<DashboardLayout />}>
                  <Route index element={<Overview />} />
                  <Route path="bookings" element={<Bookings />} />
                  <Route path="favorites" element={<Favorites />} />
                  <Route path="reviews" element={<Reviews />} />
                  <Route path="notifications" element={<Notifications />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="settings" element={<Settings />} />
                </Route>
                <Route path="/owner" element={<OwnerLayout />}>
                  <Route index element={<OwnerOverview />} />
                  <Route path="hotels" element={<OwnerHotels />} />
                  <Route path="rooms" element={<OwnerRooms />} />
                  <Route path="bookings" element={<OwnerBookings />} />
                  <Route path="reviews" element={<OwnerReviews />} />
                  <Route path="analytics" element={<OwnerAnalytics />} />
                  <Route path="settings" element={<OwnerSettings />} />
                </Route>
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminOverview />} />
                  <Route path="users" element={<AdminUsers />} />
                  <Route path="owners" element={<AdminOwners />} />
                  <Route path="hotels" element={<AdminHotels />} />
                  <Route path="bookings" element={<AdminBookings />} />
                  <Route path="reviews" element={<AdminReviews />} />
                  <Route path="settings" element={<AdminSettings />} />
                </Route>
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </LangProvider>
      </CurrencyProvider>
    </AuthProvider>
  );
}
