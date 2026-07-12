import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-hot-toast';
import api from '../services/api';

export default function AdminPage() {
  const [complaints, setComplaints] = useState([]);
  const [devices, setDevices] = useState([]);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deviceForm, setDeviceForm] = useState({ name: '', deviceId: '', location: '' });
  const [isAddingDevice, setIsAddingDevice] = useState(false);

  const loadData = async () => {
    const [complaintsResponse, devicesResponse, usersResponse] = await Promise.all([
      api.get('/complaints'),
      api.get('/devices'),
      api.get('/users')
    ]);
    setComplaints(complaintsResponse.data.complaints || []);
    setDevices(devicesResponse.data.devices || []);
    setUsers(usersResponse.data.users || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const stats = useMemo(() => {
    return {
      total: complaints.length,
      pending: complaints.filter((item) => item.status === 'Pending').length,
      assigned: complaints.filter((item) => item.status === 'Assigned').length,
      completed: complaints.filter((item) => item.status === 'Completed').length
    };
  }, [complaints]);

  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      const matchesSearch = [item.title, item.deviceName, item.status].join(' ').toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [complaints, search, statusFilter]);

  const handleAssign = async (complaintId, technicianName) => {
    await api.put(`/complaints/${complaintId}`, { assignedTechnician: technicianName });
    toast.success('Complaint assigned');
    loadData();
  };

  const handleAddDevice = async (event) => {
    event.preventDefault();
    setIsAddingDevice(true);
    try {
      await api.post('/devices', { ...deviceForm, qrCode: `maintainiq:${deviceForm.deviceId}` });
      setDeviceForm({ name: '', deviceId: '', location: '' });
      toast.success('Device added');
      loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not add device');
    } finally {
      setIsAddingDevice(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Total complaints</p>
          <p className="mt-2 text-2xl font-semibold">{stats.total}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Pending</p>
          <p className="mt-2 text-2xl font-semibold">{stats.pending}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Assigned</p>
          <p className="mt-2 text-2xl font-semibold">{stats.assigned}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Completed</p>
          <p className="mt-2 text-2xl font-semibold">{stats.completed}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Complaint board</h2>
              <p className="text-sm text-slate-500">Search, filter, and assign technician work.</p>
            </div>
            <div className="flex gap-3">
              <input className="rounded-2xl border border-slate-200 px-3 py-2" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search complaints" />
              <select className="rounded-2xl border border-slate-200 px-3 py-2" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                <option value="all">All</option>
                <option value="Pending">Pending</option>
                <option value="Assigned">Assigned</option>
                <option value="Accepted">Accepted</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-3 py-3">Title</th>
                  <th className="px-3 py-3">Device</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Technician</th>
                </tr>
              </thead>
              <tbody>
                {filteredComplaints.map((complaint) => (
                  <tr key={complaint._id} className="border-t border-slate-100">
                    <td className="px-3 py-3">
                      <p className="font-semibold text-slate-900">{complaint.title}</p>
                      <p className="text-xs text-slate-500">{complaint.description}</p>
                    </td>
                    <td className="px-3 py-3">{complaint.deviceName}</td>
                    <td className="px-3 py-3">{complaint.status}</td>
                    <td className="px-3 py-3">
                      <select className="rounded-2xl border border-slate-200 px-3 py-2" value={complaint.assignedTechnician || ''} onChange={(event) => handleAssign(complaint._id, event.target.value)}>
                        <option value="">Assign technician</option>
                        {users.filter((user) => user.role === 'technician').map((user) => (
                          <option key={user._id} value={user.name}>{user.name}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Manage devices</h2>
            <form className="mt-4 space-y-3" onSubmit={handleAddDevice}>
              <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Device name" value={deviceForm.name} onChange={(event) => setDeviceForm({ ...deviceForm, name: event.target.value })} required />
              <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Device ID" value={deviceForm.deviceId} onChange={(event) => setDeviceForm({ ...deviceForm, deviceId: event.target.value })} required />
              <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Location" value={deviceForm.location} onChange={(event) => setDeviceForm({ ...deviceForm, location: event.target.value })} required />
              <button className="w-full rounded-2xl bg-slate-900 px-3 py-2 font-medium text-white" type="submit" disabled={isAddingDevice}>
                {isAddingDevice ? 'Adding device...' : 'Add device'}
              </button>
            </form>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Registered users</h2>
            <div className="mt-4 space-y-3">
              {users.map((user) => (
                <div key={user._id} className="rounded-2xl border border-slate-200 p-3">
                  <p className="font-semibold text-slate-900">{user.name}</p>
                  <p className="text-sm text-slate-500">{user.email}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.3em] text-cyan-700">{user.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
