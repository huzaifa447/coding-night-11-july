import { Complaint } from '../models/Complaint.js';
import { Device } from '../models/Device.js';
import { getStore } from '../utils/storage.js';

export const getComplaints = async (req, res) => {
  try {
    if (globalThis.__useMemoryStore) {
      const store = getStore();
      let complaints = [...store.complaints];
      if (req.user.role === 'technician') {
        complaints = complaints.filter((item) => item.assignedTechnician === req.user.name);
      } else if (req.user.role === 'user') {
        complaints = complaints.filter((item) => item.user === req.user._id);
      }
      return res.json({ complaints });
    }

    let complaints = [];
    if (req.user.role === 'admin') {
      complaints = await Complaint.find().sort({ createdAt: -1 });
    } else if (req.user.role === 'technician') {
      complaints = await Complaint.find({ assignedTechnician: req.user.name }).sort({ createdAt: -1 });
    } else {
      complaints = await Complaint.find({ user: req.user._id }).sort({ createdAt: -1 });
    }

    res.json({ complaints });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createComplaint = async (req, res) => {
  try {
    const { deviceId, title, description } = req.body;

    if (globalThis.__useMemoryStore) {
      const store = getStore();
      const device = store.devices.find((item) => item._id === deviceId);
      if (!device) {
        return res.status(404).json({ message: 'Device not found' });
      }

      const complaint = {
        _id: Date.now().toString(),
        user: req.user._id,
        device: device._id,
        title,
        description,
        status: 'Pending',
        assignedTechnician: '',
        deviceName: device.name,
        location: device.location,
        createdAt: new Date().toISOString()
      };
      store.complaints.push(complaint);

      const io = req.app.locals.io;
      io.emit('new-complaint', { message: `New complaint received for ${device.name}`, complaint });
      return res.status(201).json({ complaint });
    }

    const device = await Device.findOne({ _id: deviceId });
    if (!device) {
      return res.status(404).json({ message: 'Device not found' });
    }

    const complaint = await Complaint.create({
      user: req.user._id,
      device: device._id,
      title,
      description,
      status: 'Pending',
      deviceName: device.name,
      location: device.location
    });

    const io = req.app.locals.io;
    io.emit('new-complaint', {
      message: `New complaint received for ${device.name}`,
      complaint
    });

    res.status(201).json({ complaint });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateComplaint = async (req, res) => {
  try {
    if (globalThis.__useMemoryStore) {
      const store = getStore();
      const complaint = store.complaints.find((item) => item._id === req.params.id);
      if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

      const { assignedTechnician, status } = req.body;
      if (req.user.role === 'admin' && assignedTechnician) {
        complaint.assignedTechnician = assignedTechnician;
        complaint.status = 'Assigned';
      }
      if (req.user.role === 'technician' && status) {
        complaint.status = status;
      }

      const io = req.app.locals.io;
      io.emit('complaint-updated', { message: `Complaint ${complaint.title} updated to ${complaint.status}`, complaint });
      return res.json({ complaint });
    }

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    const { assignedTechnician, status } = req.body;
    if (req.user.role === 'admin' && assignedTechnician) {
      complaint.assignedTechnician = assignedTechnician;
      complaint.status = 'Assigned';
    }

    if (req.user.role === 'technician' && status) {
      complaint.status = status;
    }

    await complaint.save();

    const io = req.app.locals.io;
    io.emit('complaint-updated', {
      message: `Complaint ${complaint.title} updated to ${complaint.status}`,
      complaint
    });

    res.json({ complaint });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getComplaintById = async (req, res) => {
  try {
    if (globalThis.__useMemoryStore) {
      const store = getStore();
      const complaint = store.complaints.find((item) => item._id === req.params.id);
      if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
      return res.json({ complaint });
    }

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    res.json({ complaint });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
