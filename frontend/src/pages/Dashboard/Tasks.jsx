import { useState, useEffect, useCallback } from 'react';
import axiosInstance from '../../utils/axios';
import useAuthStore from '../../store/useAuthStore';
import {
  Plus, Trash2, ChevronDown, ClipboardList,
  CheckCircle2, Clock, Loader2, Filter, X
} from 'lucide-react';

const TASK_TYPES = ['Cleaning', 'Maintenance', 'Room Service', 'Other'];
const STATUSES   = ['Pending', 'In Progress', 'Completed'];

const statusStyle = {
  Pending:     'bg-yellow-100 text-yellow-700 border border-yellow-200',
  'In Progress': 'bg-blue-100 text-blue-700 border border-blue-200',
  Completed:   'bg-green-100 text-green-700 border border-green-200',
};

const typeStyle = {
  Cleaning:      'bg-purple-100 text-purple-700',
  Maintenance:   'bg-red-100 text-red-700',
  'Room Service':'bg-orange-100 text-orange-700',
  Other:         'bg-gray-100 text-gray-600',
};

// ── Create Task Modal ─────────────────────────────────────────────────────────
const CreateTaskModal = ({ onClose, onCreated, rooms, staff }) => {
  const [form, setForm] = useState({
    taskType: 'Cleaning',
    description: '',
    roomId: '',
    assignedTo: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState('');

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const payload = {
        taskType:    form.taskType,
        description: form.description,
        ...(form.roomId     && { roomId:     form.roomId }),
        ...(form.assignedTo && { assignedTo: form.assignedTo }),
      };
      const res = await axiosInstance.post('/tasks', payload);
      onCreated(res.data.data);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b bg-gradient-to-r from-amber-50 to-yellow-50">
          <div className="flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-amber-600" />
            <h3 className="text-lg font-bold text-slate-800">Assign New Task</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-2">
              {error}
            </div>
          )}

          {/* Task Type */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Task Type <span className="text-red-500">*</span></label>
            <select
              name="taskType"
              value={form.taskType}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
              required
            >
              {TASK_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description <span className="text-red-500">*</span></label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              placeholder="Describe the task in detail..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
              required
            />
          </div>

          {/* Room */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Room (optional)</label>
            <select
              name="roomId"
              value={form.roomId}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
            >
              <option value="">— No specific room —</option>
              {rooms.map(r => (
                <option key={r._id} value={r._id}>
                  Room {r.roomNumber} ({r.type})
                </option>
              ))}
            </select>
          </div>

          {/* Assign To */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Assign To (optional)</label>
            <select
              name="assignedTo"
              value={form.assignedTo}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
            >
              <option value="">— Unassigned —</option>
              {staff.map(u => (
                <option key={u._id} value={u._id}>
                  {u.name} ({u.role})
                </option>
              ))}
            </select>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-200 rounded-lg py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg py-2.5 text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              {saving ? 'Creating...' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ── Main Tasks Page ───────────────────────────────────────────────────────────
const Tasks = () => {
  const { user } = useAuthStore();
  const canManage = ['Admin', 'Manager'].includes(user?.role);
  const canCreate = ['Admin', 'Manager', 'Receptionist'].includes(user?.role);

  const [tasks,   setTasks]   = useState([]);
  const [rooms,   setRooms]   = useState([]);
  const [staff,   setStaff]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Filters
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterType,   setFilterType]   = useState('All');

  // ── Fetch data ─────────────────────────────────────────────────────────────
  const fetchTasks = useCallback(async () => {
    try {
      const res = await axiosInstance.get('/tasks');
      setTasks(res.data.data);
    } catch (err) {
      console.error('Failed to fetch tasks', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();

    // Fetch rooms & staff only for create form
    if (canCreate) {
      axiosInstance.get('/rooms').then(r => setRooms(r.data.data || [])).catch(() => {});
    }
    if (canManage) {
      axiosInstance.get('/users').then(r => {
        const staffRoles = ['Admin', 'Manager', 'Receptionist', 'Housekeeping'];
        setStaff((r.data.data || []).filter(u => staffRoles.includes(u.role)));
      }).catch(() => {});
    }
  }, [canCreate, canManage, fetchTasks]);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleStatusChange = async (id, status) => {
    try {
      await axiosInstance.put(`/tasks/${id}/status`, { status });
      setTasks(prev =>
        prev.map(t =>
          t._id === id
            ? { ...t, status, completedAt: status === 'Completed' ? new Date() : t.completedAt }
            : t
        )
      );
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await axiosInstance.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete task');
    }
  };

  const handleTaskCreated = (newTask) => {
    setTasks(prev => [newTask, ...prev]);
  };

  // ── Derived data ───────────────────────────────────────────────────────────
  const filtered = tasks.filter(t => {
    const matchStatus = filterStatus === 'All' || t.status === filterStatus;
    const matchType   = filterType   === 'All' || t.taskType === filterType;
    return matchStatus && matchType;
  });

  const stats = {
    total:      tasks.length,
    pending:    tasks.filter(t => t.status === 'Pending').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    completed:  tasks.filter(t => t.status === 'Completed').length,
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Tasks & Maintenance</h2>
          <p className="text-sm text-gray-500 mt-0.5">Manage and track all housekeeping & maintenance work</p>
        </div>
        {canCreate && (
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-all hover:shadow-md text-sm"
          >
            <Plus className="w-4 h-4" />
            Assign Task
          </button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Tasks',  value: stats.total,      icon: ClipboardList, color: 'from-slate-500 to-slate-700'   },
          { label: 'Pending',      value: stats.pending,    icon: Clock,         color: 'from-yellow-400 to-amber-500'  },
          { label: 'In Progress',  value: stats.inProgress, icon: Loader2,       color: 'from-blue-400 to-blue-600'     },
          { label: 'Completed',    value: stats.completed,  icon: CheckCircle2,  color: 'from-green-400 to-emerald-600' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className={`bg-gradient-to-br ${color} rounded-2xl p-4 text-white shadow-md`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs opacity-80 font-medium">{label}</p>
                <p className="text-3xl font-bold mt-1">{value}</p>
              </div>
              <Icon className="w-8 h-8 opacity-30" />
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center bg-white rounded-xl px-4 py-3 shadow-sm border border-gray-100">
        <Filter className="w-4 h-4 text-gray-400" />
        <span className="text-sm text-gray-500 font-medium mr-1">Filter:</span>

        {/* Status filter */}
        <div className="relative">
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="appearance-none border border-gray-200 rounded-lg pl-3 pr-8 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white cursor-pointer"
          >
            <option value="All">All Statuses</option>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2 top-2.5 pointer-events-none" />
        </div>

        {/* Type filter */}
        <div className="relative">
          <select
            value={filterType}
            onChange={e => setFilterType(e.target.value)}
            className="appearance-none border border-gray-200 rounded-lg pl-3 pr-8 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white cursor-pointer"
          >
            <option value="All">All Types</option>
            {TASK_TYPES.map(s => <option key={s}>{s}</option>)}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2 top-2.5 pointer-events-none" />
        </div>

        {(filterStatus !== 'All' || filterType !== 'All') && (
          <button
            onClick={() => { setFilterStatus('All'); setFilterType('All'); }}
            className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 border border-red-200 rounded-lg px-2.5 py-1.5 transition-colors"
          >
            <X className="w-3 h-3" /> Clear
          </button>
        )}

        <span className="ml-auto text-xs text-gray-400">{filtered.length} task{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Task Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <ClipboardList className="w-12 h-12 opacity-30 mb-3" />
            <p className="text-sm font-medium">No tasks found</p>
            <p className="text-xs mt-1">
              {canCreate ? 'Click "Assign Task" to create one.' : 'No tasks assigned to you yet.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-100 text-xs uppercase text-gray-500 tracking-wider">
                  <th className="py-3.5 px-5">Task</th>
                  <th className="py-3.5 px-5">Type</th>
                  <th className="py-3.5 px-5">Room</th>
                  <th className="py-3.5 px-5">Assigned To</th>
                  <th className="py-3.5 px-5 text-center">Status</th>
                  <th className="py-3.5 px-5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(task => (
                  <tr key={task._id} className="hover:bg-amber-50/30 transition-colors">
                    {/* Task description */}
                    <td className="py-3.5 px-5">
                      <p className="text-sm font-semibold text-slate-700 leading-snug">
                        {task.description.length > 60
                          ? task.description.slice(0, 60) + '…'
                          : task.description}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {new Date(task.createdAt).toLocaleDateString('en-US', {
                          day: 'numeric', month: 'short', year: 'numeric'
                        })}
                      </p>
                    </td>

                    {/* Type badge */}
                    <td className="py-3.5 px-5">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeStyle[task.taskType] || typeStyle.Other}`}>
                        {task.taskType}
                      </span>
                    </td>

                    {/* Room */}
                    <td className="py-3.5 px-5 text-sm text-slate-600 font-medium">
                      {task.roomId ? `Room ${task.roomId.roomNumber}` : <span className="text-gray-300">—</span>}
                    </td>

                    {/* Assigned to */}
                    <td className="py-3.5 px-5">
                      {task.assignedTo ? (
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                            {task.assignedTo.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-700 leading-none">{task.assignedTo.name}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{task.assignedTo.role}</p>
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400 italic">Unassigned</span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-5 text-center">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusStyle[task.status]}`}>
                        {task.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-5">
                      <div className="flex items-center justify-center gap-2">
                        {task.status === 'Pending' && (
                          <button
                            onClick={() => handleStatusChange(task._id, 'In Progress')}
                            className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold px-3 py-1.5 rounded-lg transition-colors border border-blue-100"
                          >
                            Start
                          </button>
                        )}
                        {task.status === 'In Progress' && (
                          <button
                            onClick={() => handleStatusChange(task._id, 'Completed')}
                            className="text-xs bg-green-50 hover:bg-green-100 text-green-600 font-semibold px-3 py-1.5 rounded-lg transition-colors border border-green-100"
                          >
                            Complete
                          </button>
                        )}
                        {task.status === 'Completed' && (
                          <span className="text-xs text-green-500 font-medium flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Done
                          </span>
                        )}
                        {canManage && (
                          <button
                            onClick={() => handleDelete(task._id)}
                            className="p-1.5 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                            title="Delete task"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <CreateTaskModal
          onClose={() => setShowModal(false)}
          onCreated={handleTaskCreated}
          rooms={rooms}
          staff={staff}
        />
      )}
    </div>
  );
};

export default Tasks;
