import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Users, 
  BedDouble, 
  CalendarCheck, 
  Receipt, 
  ClipboardList, 
  Settings, 
  LogOut 
} from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const Sidebar = () => {
  const { user, logout } = useAuthStore();
  const location = useLocation();

  const getLinks = () => {
    const role = user?.role || 'Guest';
    const links = [{ path: '/dashboard', label: 'Overview', icon: <Home size={20} /> }];

    if (role === 'Admin') {
      links.push(
        { path: '/dashboard/users', label: 'Manage Users', icon: <Users size={20} /> },
        { path: '/dashboard/rooms', label: 'Rooms Inventory', icon: <BedDouble size={20} /> },
        { path: '/dashboard/settings', label: 'Settings', icon: <Settings size={20} /> }
      );
    }
    if (['Admin', 'Manager', 'Receptionist'].includes(role)) {
      links.push(
        { path: '/dashboard/reservations', label: 'Reservations', icon: <CalendarCheck size={20} /> },
        { path: '/dashboard/bills', label: 'Billing & Invoices', icon: <Receipt size={20} /> }
      );
    }
    if (['Admin', 'Manager', 'Housekeeping', 'Receptionist'].includes(role)) {
      links.push(
        { path: '/dashboard/tasks', label: 'Tasks & Maintenance', icon: <ClipboardList size={20} /> }
      );
    }
    if (role === 'Guest') {
      links.push(
        { path: '/dashboard/my-reservations', label: 'My Reservations', icon: <CalendarCheck size={20} /> },
        { path: '/dashboard/book', label: 'Book a Room', icon: <BedDouble size={20} /> }
      );
    }

    return links;
  };

  return (
    <div className="w-64 bg-secondary text-slate-300 h-screen fixed flex flex-col pt-6">
      <div className="px-6 mb-8">
        <h2 className="text-2xl font-bold text-primary tracking-wide">LuxuryStay</h2>
        <p className="text-sm mt-1 text-slate-400">Welcome, {user?.name}</p>
        <p className="text-xs mt-1 text-primary">{user?.role}</p>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        {getLinks().map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center gap-3 px-4 py-3 rounded transition-colors ${
              location.pathname === link.path
                ? 'bg-slate-800 text-primary font-medium'
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            {link.icon}
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="p-4">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 w-full text-left rounded text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
