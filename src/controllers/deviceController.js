import { Device } from '../models/Device.js';
import { getStore } from '../utils/storage.js';

export const getDevices = async (_req, res) => {
  try {
    if (globalThis.__useMemoryStore) {
      const store = getStore();
      return res.json({ devices: store.devices });
    }

    const devices = await Device.find().sort({ createdAt: -1 });
    res.json({ devices });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createDevice = async (req, res) => {
  try {
    const { name, deviceId, location } = req.body;
    const qrCode = req.body.qrCode || `maintainiq:${deviceId}`;

    if (globalThis.__useMemoryStore) {
      const store = getStore();
      const device = {
        _id: Date.now().toString(),
        name,
        deviceId,
        qrCode,
        location
      };
      store.devices.push(device);
      return res.status(201).json({ device });
    }

    const device = await Device.create({ name, deviceId, qrCode, location });
    res.status(201).json({ device });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateDevice = async (req, res) => {
  try {
    if (globalThis.__useMemoryStore) {
      const store = getStore();
      const device = store.devices.find((item) => item._id === req.params.id);
      if (!device) return res.status(404).json({ message: 'Device not found' });
      Object.assign(device, req.body);
      return res.json({ device });
    }

    const device = await Device.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!device) return res.status(404).json({ message: 'Device not found' });
    res.json({ device });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteDevice = async (req, res) => {
  try {
    if (globalThis.__useMemoryStore) {
      const store = getStore();
      const index = store.devices.findIndex((item) => item._id === req.params.id);
      if (index === -1) return res.status(404).json({ message: 'Device not found' });
      store.devices.splice(index, 1);
      return res.json({ message: 'Device removed' });
    }

    const device = await Device.findByIdAndDelete(req.params.id);
    if (!device) return res.status(404).json({ message: 'Device not found' });
    res.json({ message: 'Device removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
