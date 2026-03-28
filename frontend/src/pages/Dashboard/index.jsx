import { Routes, Route } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import useAuthStore from '../../store/useAuthStore';

import Overview from './Overview';
import ManageRooms from './Rooms';
import BookRoom from './BookRoom';
import ManageReservations from './Reservations';
import Tasks from './Tasks';
import ManageUsers from './Users';
import MyReservations from './MyReservations';

const DashboardLayout = () => {
    const { user } = useAuthStore();
    
    return (
        <div className="flex h-screen bg-background">
            <Sidebar />
            <div className="flex-1 ml-64 overflow-auto">
                <header className="bg-surface shadow-sm sticky top-0 z-10 p-6 flex justify-between items-center border-b border-gray-100">
                    <h1 className="text-2xl font-semibold text-secondary">Dashboard</h1>
                    <div className="flex items-center gap-4">
                        {/* Profile placeholder */}
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-secondary font-bold">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </header>
                
                <main className="p-6">
                    <Routes>
                        <Route path="/" element={<Overview />} />
                        <Route path="/users" element={<ManageUsers />} />
                        <Route path="/rooms" element={<ManageRooms />} />
                        <Route path="/reservations" element={<ManageReservations />} />
                        <Route path="/book" element={<BookRoom />} />
                        <Route path="/tasks" element={<Tasks />} />
                        <Route path="/my-reservations" element={<MyReservations />} />
                        <Route path="*" element={<Overview />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
