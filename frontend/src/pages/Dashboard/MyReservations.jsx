import { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axios';
import { Calendar } from 'lucide-react';

const MyReservations = () => {
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMyReservations = async () => {
            try {
                const res = await axiosInstance.get('/reservations/my');
                setReservations(res.data.data);
            } catch (error) {
                console.error("Failed to fetch reservations", error);
            } finally {
                setLoading(false);
            }
        };
        fetchMyReservations();
    }, []);

    if (loading) return <div className="p-6">Loading your reservations...</div>;

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-secondary">My Reservations</h2>
            
            {reservations.length === 0 ? (
                <div className="bg-white p-8 rounded-lg shadow text-center text-gray-500">
                    You haven't booked any rooms yet. Click "Book a Room" to get started!
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {reservations.map(res => (
                        <div key={res._id} className="bg-white rounded-lg shadow p-5 border-l-4 border-primary hover:-translate-y-1 transition-transform">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="font-bold text-lg text-secondary">
                                    {res.roomId?.type || 'Room'} 
                                    <span className="text-sm font-normal text-gray-500 ml-2">(#{res.roomId?.roomNumber || 'TBD'})</span>
                                </h3>
                                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                    res.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                    res.status === 'Confirmed' ? 'bg-blue-100 text-blue-700' :
                                    res.status === 'Checked-In' ? 'bg-emerald-100 text-emerald-700' :
                                    'bg-gray-100 text-gray-700'
                                }`}>
                                    {res.status}
                                </span>
                            </div>
                            <div className="space-y-2 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                    <Calendar size={16} className="text-primary"/> 
                                    Check-in: {new Date(res.checkInDate).toLocaleDateString()}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar size={16} className="text-primary"/> 
                                    Check-out: {new Date(res.checkOutDate).toLocaleDateString()}
                                </div>
                                <div className="mt-4 pt-4 border-t flex justify-between items-center font-semibold text-secondary">
                                    <span>Total Price:</span>
                                    <span className="text-lg text-green-600">${res.totalPrice}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyReservations;
