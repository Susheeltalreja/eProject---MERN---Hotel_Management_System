import { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axios';
import { Plus, Trash2, Edit } from 'lucide-react';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRoom, setNewRoom] = useState({
    roomNumber: '', type: 'Single', capacity: 1, pricePerNight: 0, amenities: ''
  });

  const fetchRooms = async () => {
    try {
      const res = await axiosInstance.get('/rooms');
      setRooms(res.data.data);
    } catch (error) {
      console.error('Error fetching rooms', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleAddRoom = async (e) => {
    e.preventDefault();
    try {
      const amenitiesArray = newRoom.amenities.split(',').map(item => item.trim());
      await axiosInstance.post('/rooms', { ...newRoom, amenities: amenitiesArray });
      setShowAddForm(false);
      fetchRooms();
      setNewRoom({ roomNumber: '', type: 'Single', capacity: 1, pricePerNight: 0, amenities: '' });
    } catch (error) {
      console.error('Failed to add room', error);
      alert('Failed to add room: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this room?')) {
      try {
        await axiosInstance.delete(`/rooms/${id}`);
        fetchRooms();
      } catch (error) {
        console.error('Failed to delete', error);
        alert('Cannot delete room.');
      }
    }
  };

  if (loading) return <div className="p-6">Loading rooms...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-secondary">Room Inventory</h2>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} /> Add Room
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddRoom} className="card bg-slate-50 border-primary grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm mb-1">Room Number</label>
            <input type="text" required className="input-field py-1" value={newRoom.roomNumber} onChange={e => setNewRoom({...newRoom, roomNumber: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm mb-1">Type</label>
            <select className="input-field py-1" value={newRoom.type} onChange={e => setNewRoom({...newRoom, type: e.target.value})}>
              <option>Single</option>
              <option>Double</option>
              <option>Suite</option>
              <option>Penthouse</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Price per Night ($)</label>
            <input type="number" required className="input-field py-1" value={newRoom.pricePerNight} onChange={e => setNewRoom({...newRoom, pricePerNight: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm mb-1">Capacity</label>
            <input type="number" required className="input-field py-1" value={newRoom.capacity} onChange={e => setNewRoom({...newRoom, capacity: e.target.value})} />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm mb-1">Amenities (comma separated)</label>
            <input type="text" className="input-field py-1" value={newRoom.amenities} onChange={e => setNewRoom({...newRoom, amenities: e.target.value})} placeholder="Wi-Fi, Mini-bar, Ocean View" />
          </div>
          <div className="md:col-span-3 lg:col-span-3 flex justify-end gap-2 mt-2">
            <button type="button" onClick={() => setShowAddForm(false)} className="btn-secondary py-1 text-sm bg-gray-400 hover:bg-gray-500">Cancel</button>
            <button type="submit" className="btn-primary py-1 text-sm">Save Room</button>
          </div>
        </form>
      )}

      <div className="bg-surface rounded-lg shadow overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 text-secondary uppercase text-sm leading-normal border-b">
              <th className="py-3 px-6">Room Number</th>
              <th className="py-3 px-6">Type</th>
              <th className="py-3 px-6">Status</th>
              <th className="py-3 px-6 text-center">Price</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {rooms.length === 0 ? (
              <tr><td colSpan="5" className="py-4 text-center">No rooms found.</td></tr>
            ) : rooms.map(room => (
              <tr key={room._id} className="border-b border-gray-100 hover:bg-slate-50 transition-colors">
                <td className="py-3 px-6 text-left font-medium text-secondary">
                  {room.roomNumber}
                </td>
                <td className="py-3 px-6 text-left">
                  {room.type} <span className="text-xs text-gray-400 ml-1">(Cap: {room.capacity})</span>
                </td>
                <td className="py-3 px-6 text-left">
                  <span className={`py-1 px-3 rounded-full text-xs font-semibold ${
                    room.status === 'Available' ? 'bg-green-100 text-green-700' :
                    room.status === 'Occupied' ? 'bg-blue-100 text-blue-700' :
                    room.status === 'Cleaning' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {room.status}
                  </span>
                </td>
                <td className="py-3 px-6 text-center font-semibold">
                  ${room.pricePerNight}
                </td>
                <td className="py-3 px-6 text-center flex justify-center gap-3">
                  <button className="text-blue-500 hover:text-blue-700 transition-colors">
                    <Edit size={16} />
                  </button>
                  <button onClick={() => handleDelete(room._id)} className="text-red-500 hover:text-red-700 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Rooms;
