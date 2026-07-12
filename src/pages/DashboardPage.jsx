import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { Search, AlertCircle, ScanLine } from 'lucide-react';
import api from '../services/api';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [devices, setDevices] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const loadData = async () => {
      const [devicesResponse, complaintsResponse] = await Promise.all([api.get('/devices'), api.get('/complaints')]);
      setDevices(devicesResponse.data.devices || []);
      setComplaints(complaintsResponse.data.complaints || []);
    };

    loadData();
  }, []);

  const filteredDevices = useMemo(() => {
    return devices.filter((device) => {
      const query = search.toLowerCase();
      return [device.name, device.deviceId, device.location].join(' ').toLowerCase().includes(query);
    });
  }, [devices, search]);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-cyan-600 to-slate-900 p-8 text-white shadow-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">User dashboard</p>
        <h1 className="mt-3 text-3xl font-semibold">Track facility devices and report issues in seconds</h1>
        <p className="mt-3 max-w-2xl text-sm text-cyan-50">
          Scan QR codes, prefill complaint details, and follow each request from pending to completed.
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Available devices</h2>
            <p className="text-sm text-slate-500">Search equipment and start a complaint workflow.</p>
          </div>
          <label className="flex items-center gap-2 rounded-2xl border border-slate-200 px-3 py-2 text-sm text-slate-500">
            <Search size={16} />
            <input className="w-full outline-none" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search device" />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredDevices.map((device) => (
            <div key={device._id} className="rounded-2xl border border-slate-200 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-slate-900">{device.name}</p>
                  <p className="text-sm text-slate-500">{device.deviceId}</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{device.location}</span>
              </div>
              <div className="mt-3 flex justify-center rounded-2xl bg-slate-50 p-3">
                <QRCodeSVG value={device.qrCode || device.deviceId} size={120} />
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={() => navigate('/complaint', { state: { device } })} className="flex-1 rounded-2xl bg-cyan-600 px-3 py-2 text-sm font-medium text-white">
                  Report issue
                </button>
                <button onClick={() => navigate(`/complaint?deviceId=${device._id}`)} className="rounded-2xl border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700">
                  <ScanLine size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">My complaint history</h2>
        <div className="mt-4 space-y-3">
          {complaints.length === 0 ? (
            <div className="flex items-center gap-3 rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
              <AlertCircle size={18} />
              No complaints yet. Submit one from the dashboard.
            </div>
          ) : (
            complaints.map((complaint) => (
              <div key={complaint._id} className="flex flex-col gap-2 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{complaint.title}</p>
                  <p className="text-sm text-slate-500">{complaint.deviceName} • {complaint.location}</p>
                </div>
                <div className="text-sm text-slate-500">
                  <p>Status: <span className="font-semibold text-cyan-700">{complaint.status}</span></p>
                  <p>Assigned: {complaint.assignedTechnician || 'Pending'}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
