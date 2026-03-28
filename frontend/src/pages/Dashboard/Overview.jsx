import { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axios';
import { BedDouble, Users, DollarSign, Calendar } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';
import { Link } from 'react-router-dom';

const Overview = () => {
  const { user } = useAuthStore();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.role === 'Guest') {
      setLoading(false);
      return;
    }

    const fetchStats = async () => {
      try {
        const res = await axiosInstance.get('/analytics/dashboard');
        setStats(res.data.data);
      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  if (loading) return <div className="p-6 animate-pulse text-secondary font-medium">Loading statistics...</div>;

  if (user?.role === 'Guest') {
    return (
      <div className="flex flex-col items-center justify-center p-10 text-center mt-10">
        <div className="w-24 h-24 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-6">
          <BedDouble size={48} />
        </div>
        <h1 className="text-4xl font-bold text-secondary mb-4">Welcome to LuxuryStay, {user?.name}!</h1>
        <p className="text-lg text-slate-500 max-w-lg mb-8">
          We are thrilled to have you here. Browse our selection of premium suites and standard rooms to make your reservation today.
        </p>
        <div className="flex gap-4">
          <Link to="/dashboard/book" className="btn-primary py-3 px-8 text-lg font-semibold shadow-md hover:-translate-y-1 transition-transform">Book a Room</Link>
          <Link to="/dashboard/my-reservations" className="bg-white border-2 border-primary text-primary py-3 px-8 text-lg font-semibold rounded hover:bg-slate-50 shadow-sm transition-colors">View My Bookings</Link>
        </div>
      </div>
    );
  }

  // For non-admin roles if API throws error due to rights, we show a fallback.
  if (!stats) return <div className="p-6 text-gray-500 text-center mt-10 border rounded-lg m-6 bg-slate-50 shadow">Admin Dashboard Unavailable or Access Denied.</div>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="card flex items-center p-6 border-l-4 border-primary">
          <div className="p-3 rounded-full bg-yellow-100 text-primary mr-4">
            <DollarSign size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Total Revenue</p>
            <h3 className="text-2xl font-bold">${(stats.revenue.total || 0).toLocaleString()}</h3>
            <p className="text-xs text-gray-400 mt-0.5">From all reservations</p>
          </div>
        </div>

        <div className="card flex items-center p-6 border-l-4 border-secondary">
          <div className="p-3 rounded-full bg-slate-100 text-secondary mr-4">
            <BedDouble size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Occupied Rooms</p>
            <h3 className="text-2xl font-bold">{stats.rooms.occupied} / {stats.rooms.total}</h3>
            <p className="text-xs text-gray-400 mt-0.5">{stats.rooms.available} available</p>
          </div>
        </div>

        <div className="card flex items-center p-6 border-l-4 border-green-500">
          <div className="p-3 rounded-full bg-green-100 text-green-600 mr-4">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Active Reservations</p>
            <h3 className="text-2xl font-bold">{stats.reservations.active}</h3>
            <p className="text-xs text-gray-400 mt-0.5">{stats.reservations.total} total · {stats.reservations.pending} pending</p>
          </div>
        </div>

        <div className="card flex items-center p-6 border-l-4 border-purple-500">
          <div className="p-3 rounded-full bg-purple-100 text-purple-600 mr-4">
            <Users size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Total Guests</p>
            <h3 className="text-2xl font-bold">{stats.users.guests}</h3>
            <p className="text-xs text-gray-400 mt-0.5">{stats.users.staff} staff members</p>
          </div>
        </div>

      </div>

      <div className="bg-surface rounded-lg shadow-sm p-6 border border-gray-100 mt-8">
          <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
          <div className="flex gap-4">
              <button className="btn-primary">Acknowledge Maintenance</button>
              <button className="btn-secondary">Export Report</button>
          </div>
      </div>
    </div>
  );
};

export default Overview;
