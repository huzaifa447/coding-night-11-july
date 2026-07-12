import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import api from '../services/api';

export default function TechnicianPage() {
  const [complaints, setComplaints] = useState([]);

  const loadComplaints = async () => {
    const response = await api.get('/complaints');
    setComplaints(response.data.complaints || []);
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const updateStatus = async (complaintId, status) => {
    try {
      await api.put(`/complaints/${complaintId}`, { status });
      toast.success(`Status updated to ${status}`);
      loadComplaints();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-violet-600 to-slate-900 p-8 text-white shadow-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-100">Technician dashboard</p>
        <h1 className="mt-3 text-3xl font-semibold">Resolve assigned maintenance work</h1>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Assigned complaints</h2>
        <div className="mt-4 space-y-3">
          {complaints.map((complaint) => (
            <div key={complaint._id} className="rounded-2xl border border-slate-200 p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{complaint.title}</p>
                  <p className="text-sm text-slate-500">{complaint.deviceName} • {complaint.location}</p>
                  <p className="mt-1 text-sm text-slate-500">{complaint.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-cyan-50 px-3 py-1 text-sm font-medium text-cyan-700">{complaint.status}</span>
                  <button onClick={() => updateStatus(complaint._id, 'Accepted')} className="rounded-2xl bg-emerald-600 px-3 py-2 text-sm font-medium text-white">Accept</button>
                  <button onClick={() => updateStatus(complaint._id, 'In Progress')} className="rounded-2xl bg-amber-500 px-3 py-2 text-sm font-medium text-white">Start work</button>
                  <button onClick={() => updateStatus(complaint._id, 'Completed')} className="rounded-2xl bg-slate-900 px-3 py-2 text-sm font-medium text-white">Complete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
