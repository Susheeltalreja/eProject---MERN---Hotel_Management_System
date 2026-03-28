import { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axios';

const Reservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      const res = await axiosInstance.get('/reservations');
      setReservations(res.data.data);
    } catch (error) {
      console.error('Error fetching reservations', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axiosInstance.put(`/reservations/${id}/status`, { status });
      fetchReservations(); // Refresh
      if (status === 'Checked-Out') {
          // Attempt to bill
          try {
              await axiosInstance.post('/bills', { reservationId: id });
              alert('Bill generated successfully for Checked-Out reservation.');
          } catch(e) {
              console.log('Bill might already exist or failed', e);
          }
      }
    } catch (error) {
      console.error('Failed to update status', error);
      alert('Action failed.');
    }
  };

  if (loading) return <div className="p-6">Loading reservations...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-secondary">Manage Reservations</h2>

      <div className="bg-surface rounded-lg shadow overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead>
            <tr className="bg-slate-100 text-secondary uppercase text-sm leading-normal border-b">
              <th className="py-3 px-6">Guest Info</th>
              <th className="py-3 px-6">Room</th>
              <th className="py-3 px-6">Dates</th>
              <th className="py-3 px-6 text-center">Status</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {reservations.length === 0 ? (
              <tr><td colSpan="5" className="py-4 text-center">No reservations found.</td></tr>
            ) : reservations.map(res => (
              <tr key={res._id} className="border-b border-gray-100 hover:bg-slate-50 transition-colors">
                <td className="py-3 px-6 text-left">
                  <div className="font-medium text-secondary">{res?.guestId?.name}</div>
                  <div className="text-xs text-gray-500">{res?.guestId?.email}</div>
                </td>
                <td className="py-3 px-6 text-left">
                  <span className="font-semibold text-primary">{res.roomId?.type}</span> ({res.roomId?.roomNumber})
                </td>
                <td className="py-3 px-6 text-left">
                  {new Date(res.checkInDate).toLocaleDateString()} - {new Date(res.checkOutDate).toLocaleDateString()}
                </td>
                <td className="py-3 px-6 text-center">
                  <span className={`py-1 px-3 rounded-full text-xs font-semibold ${
                    res.status === 'Confirmed' ? 'bg-blue-100 text-blue-700' :
                    res.status === 'Checked-In' ? 'bg-green-100 text-green-700' :
                    res.status === 'Checked-Out' ? 'bg-gray-100 text-gray-700' :
                    res.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {res.status}
                  </span>
                </td>
                <td className="py-3 px-6 text-center space-x-2">
                    {res.status === 'Pending' && (
                        <button onClick={() => updateStatus(res._id, 'Confirmed')} className="text-xs btn-primary py-1 px-2 text-secondary bg-yellow-400">Confirm</button>
                    )}
                    {['Pending', 'Confirmed'].includes(res.status) && (
                        <button onClick={() => updateStatus(res._id, 'Checked-In')} className="text-xs btn-primary py-1 px-2 border border-primary text-primary bg-transparent hover:text-white">Check In</button>
                    )}
                    {res.status === 'Checked-In' && (
                        <button onClick={() => updateStatus(res._id, 'Checked-Out')} className="text-xs btn-secondary py-1 px-2">Check Out</button>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reservations;
