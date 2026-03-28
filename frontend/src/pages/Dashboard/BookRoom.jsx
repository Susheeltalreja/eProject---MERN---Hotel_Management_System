import { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axios';
import { Calendar, BedDouble, ArrowRight } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';

const BookRoom = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [bookingStatus, setBookingStatus] = useState('');

  const { user } = useAuthStore();

  useEffect(() => {
    const fetchAvailableRooms = async () => {
      try {
        const res = await axiosInstance.get('/rooms?status=Available');
        setRooms(res.data.data);
      } catch (error) {
        console.error('Error fetching available rooms', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAvailableRooms();
  }, []);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!checkIn || !checkOut || !selectedRoom) {
        alert('Please select dates and a room.');
        return;
    }

    try {
      await axiosInstance.post('/reservations', {
        roomId: selectedRoom._id,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        specialRequests
      });
      setBookingStatus('success');
      // Remove room from the list locally
      setRooms(rooms.filter(r => r._id !== selectedRoom._id));
      setSelectedRoom(null);
    } catch (error) {
      console.error('Booking failed', error);
      setBookingStatus('error');
    }
  };

  if (loading) return <div className="p-6 text-gray-500">Finding available rooms...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-secondary">Book Your Stay</h2>
      
      {bookingStatus === 'success' && (
        <div className="bg-green-50 text-green-700 p-4 rounded border border-green-200">
          Reservation successful! You can view your bookings in "My Reservations".
        </div>
      )}
      
      {bookingStatus === 'error' && (
        <div className="bg-red-50 text-red-700 p-4 rounded border border-red-200">
          Failed to create reservation. Please try again.
        </div>
      )}

      {!selectedRoom ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 py-10">No rooms are currently available.</div>
          ) : (
             rooms.map(room => (
              <div key={room._id} className="card p-0 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer flex flex-col" onClick={() => setSelectedRoom(room)}>
                <div className="h-48 bg-slate-200 relative overflow-hidden flex items-center justify-center text-slate-400">
                   <BedDouble size={48} />
                   <div className="absolute top-4 right-4 bg-primary text-secondary font-bold px-3 py-1 rounded-full text-sm shadow">
                     ${room.pricePerNight}<span className="text-xs font-normal">/night</span>
                   </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                     <h3 className="text-xl font-bold text-secondary">{room.type}</h3>
                     <span className="text-sm font-semibold text-gray-500">Room {room.roomNumber}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-4 flex-1">
                    Up to {room.capacity} Guest{room.capacity > 1 && 's'} • {room.amenities.join(', ') || 'Standard Amenities'}
                  </p>
                  <button className="btn-secondary w-full flex justify-center items-center gap-2 mt-auto">
                    Select Room <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="card max-w-2xl mx-auto">
           <div className="flex justify-between items-center mb-6">
               <h3 className="text-2xl font-bold text-secondary text-center w-full">Complete Reservation</h3>
               <button onClick={() => setSelectedRoom(null)} className="text-gray-400 hover:text-gray-600 text-sm whitespace-nowrap">← Back to rooms</button>
           </div>
           
           <div className="bg-slate-50 p-4 rounded mb-6 flex justify-between items-center border border-gray-100">
               <div>
                   <p className="font-bold text-lg">{selectedRoom.type} Room</p>
                   <p className="text-sm text-gray-500">Room {selectedRoom.roomNumber} • Up to {selectedRoom.capacity} Guests</p>
               </div>
               <div className="text-right">
                   <p className="text-2xl font-bold text-primary">${selectedRoom.pricePerNight}</p>
                   <p className="text-xs text-gray-400">per night</p>
               </div>
           </div>

           <form onSubmit={handleBooking} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                  <div>
                      <label className="block text-sm font-medium text-secondary mb-2">Check-in Date</label>
                      <div className="relative">
                          <Calendar className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                          <input type="date" required className="input-field pl-10" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                      </div>
                  </div>
                  <div>
                      <label className="block text-sm font-medium text-secondary mb-2">Check-out Date</label>
                      <div className="relative">
                          <Calendar className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                          <input type="date" required className="input-field pl-10" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} min={checkIn || new Date().toISOString().split('T')[0]} />
                      </div>
                  </div>
              </div>

              <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Special Requests (Optional)</label>
                  <textarea rows="3" className="input-field" placeholder="E.g., Extra pillows, late check-in..." value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)}></textarea>
              </div>

              <div className="pt-4 border-t border-gray-100">
                 <button type="submit" className="btn-primary w-full py-3 text-lg">Confirm Reservation</button>
              </div>
           </form>
        </div>
      )}
    </div>
  );
};

export default BookRoom;
