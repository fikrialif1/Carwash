import { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import bookingService from '../services/bookingService';

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('bookings');

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/login');
    } else {
      fetchBookings();
    }
  }, [user, navigate]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await bookingService.getAll();
      setBookings(response.data);
    } catch (err) {
      setError('Gagal memuat data pemesanan');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await bookingService.update(id, { status: newStatus });
      fetchBookings();
    } catch (err) {
      setError('Gagal memperbarui status');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const pendingBookings = bookings.filter((b) => b.status === 'pending').length;
  const completedBookings = bookings.filter((b) => b.status === 'completed').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-secondary text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold">CarWash Admin</h1>
            <div className="flex items-center space-x-4">
              <span>Welcome, {user?.name}</span>
              <button
                onClick={handleLogout}
                className="bg-primary px-4 py-2 rounded hover:bg-orange-600 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 font-semibold mb-2">Total Pemesanan</h3>
            <p className="text-3xl font-bold text-primary">{bookings.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 font-semibold mb-2">Pending</h3>
            <p className="text-3xl font-bold text-orange-500">{pendingBookings}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 font-semibold mb-2">Selesai</h3>
            <p className="text-3xl font-bold text-green-500">{completedBookings}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 font-semibold mb-2">Hari Ini</h3>
            <p className="text-3xl font-bold text-blue-500">
              {
                bookings.filter((b) => {
                  const bookingDate = new Date(b.booking_date);
                  const today = new Date();
                  return bookingDate.toDateString() === today.toDateString();
                }).length
              }
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <div className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('bookings')}
                className={`py-4 px-2 border-b-2 font-semibold transition-colors ${
                  activeTab === 'bookings'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Daftar Pemesanan
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`py-4 px-2 border-b-2 font-semibold transition-colors ${
                  activeTab === 'analytics'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Analytics
              </button>
            </div>
          </div>

          <div className="p-6">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}

            {activeTab === 'bookings' && (
              <div>
                {loading ? (
                  <div className="text-center py-8">
                    <p className="text-gray-600">Memuat data...</p>
                  </div>
                ) : bookings.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-600">Tidak ada data pemesanan</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full">
                      <thead>
                        <tr className="border-b-2 border-gray-200">
                          <th className="text-left py-3 px-4 font-semibold">No</th>
                          <th className="text-left py-3 px-4 font-semibold">Nama</th>
                          <th className="text-left py-3 px-4 font-semibold">Telepon</th>
                          <th className="text-left py-3 px-4 font-semibold">Kendaraan</th>
                          <th className="text-left py-3 px-4 font-semibold">Tanggal</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.map((booking, idx) => (
                          <tr key={booking.id} className="border-b border-gray-200">
                            <td className="py-3 px-4">{idx + 1}</td>
                            <td className="py-3 px-4">{booking.customer_name}</td>
                            <td className="py-3 px-4">{booking.phone}</td>
                            <td className="py-3 px-4 capitalize">{booking.vehicle_type}</td>
                            <td className="py-3 px-4">
                              {new Date(booking.booking_date).toLocaleDateString('id-ID')}
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                  booking.status === 'completed'
                                    ? 'bg-green-100 text-green-800'
                                    : booking.status === 'confirmed'
                                      ? 'bg-blue-100 text-blue-800'
                                      : 'bg-yellow-100 text-yellow-800'
                                }`}
                              >
                                {booking.status}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <select
                                value={booking.status}
                                onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                                className="px-3 py-1 border border-gray-300 rounded text-sm"
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'analytics' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Analytics</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-6 rounded">
                    <h3 className="font-bold mb-4">Status Pemesanan</h3>
                    <div className="space-y-2">
                      <p>Pending: {bookings.filter((b) => b.status === 'pending').length}</p>
                      <p>Confirmed: {bookings.filter((b) => b.status === 'confirmed').length}</p>
                      <p>Completed: {bookings.filter((b) => b.status === 'completed').length}</p>
                      <p>Cancelled: {bookings.filter((b) => b.status === 'cancelled').length}</p>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-6 rounded">
                    <h3 className="font-bold mb-4">Jenis Kendaraan</h3>
                    <div className="space-y-2">
                      <p>Mobil: {bookings.filter((b) => b.vehicle_type === 'mobil').length}</p>
                      <p>SUV: {bookings.filter((b) => b.vehicle_type === 'suv').length}</p>
                      <p>MPV: {bookings.filter((b) => b.vehicle_type === 'mpv').length}</p>
                      <p>Truk: {bookings.filter((b) => b.vehicle_type === 'truk').length}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
