import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../services/api';

export default function ComplaintPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const deviceId = queryParams.get('deviceId');
  const [device, setDevice] = useState(location.state?.device || null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadDevice = async () => {
      if (!deviceId) return;
      const response = await api.get('/devices');
      const foundDevice = response.data.devices.find((item) => item._id === deviceId || item.deviceId === deviceId);
      setDevice(foundDevice || null);
    };

    loadDevice();
  }, [deviceId]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!device) {
      toast.error('A device is required');
      return;
    }

    setLoading(true);
    try {
      await api.post('/complaints', { deviceId: device._id, title, description });
      toast.success('Complaint submitted successfully');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-6">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-600">Complaint form</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Report a maintenance issue</h1>
      </div>

      {device ? (
        <div className="mb-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-900">Selected device</p>
          <p className="mt-1 text-lg font-semibold">{device.name}</p>
          <p className="text-sm text-slate-500">Device ID: {device.deviceId}</p>
          <p className="text-sm text-slate-500">Location: {device.location}</p>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Complaint title</label>
          <input className="w-full rounded-2xl border border-slate-300 px-4 py-3" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Example: AC is not cooling" required />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Description</label>
          <textarea className="min-h-36 w-full rounded-2xl border border-slate-300 px-4 py-3" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Share the issue in more detail" required />
        </div>
        <button className="w-full rounded-2xl bg-cyan-600 px-4 py-3 font-medium text-white" type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit complaint'}
        </button>
      </form>
    </div>
  );
}
