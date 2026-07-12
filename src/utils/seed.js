import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { Device } from '../models/Device.js';
import { Complaint } from '../models/Complaint.js';
import { getStore } from './storage.js';

const seedDevices = [
  { name: 'Air Conditioner', deviceId: 'AC-001', qrCode: 'maintainiq:AC-001', location: 'Room 101' },
  { name: 'Fan', deviceId: 'FAN-001', qrCode: 'maintainiq:FAN-001', location: 'Room 202' },
  { name: 'Computer', deviceId: 'PC-001', qrCode: 'maintainiq:PC-001', location: 'Lab A' },
  { name: 'Projector', deviceId: 'PRJ-001', qrCode: 'maintainiq:PRJ-001', location: 'Seminar Hall' },
  { name: 'Printer', deviceId: 'PRN-001', qrCode: 'maintainiq:PRN-001', location: 'Office' },
  { name: 'Light', deviceId: 'LGT-001', qrCode: 'maintainiq:LGT-001', location: 'Corridor' }
];

export const seedData = async () => {
  try {
    if (globalThis.__useMemoryStore) {
      const store = getStore();
      if (!store.users.some((user) => user.email === 'admin@maintainiq.com')) {
        const hashedPassword = await bcrypt.hash('admin123', 10);
        store.users.push({ _id: 'admin-1', name: 'System Admin', email: 'admin@maintainiq.com', password: hashedPassword, role: 'admin' });
      }
      if (!store.users.some((user) => user.email === 'tech@maintainiq.com')) {
        const hashedPassword = await bcrypt.hash('tech123', 10);
        store.users.push({ _id: 'tech-1', name: 'Amina Technician', email: 'tech@maintainiq.com', password: hashedPassword, role: 'technician' });
      }
      if (store.devices.length === 0) {
        store.devices.push(...seedDevices.map((device) => ({ _id: device.deviceId, ...device })));
      }
      if (store.complaints.length === 0) {
        const adminUser = store.users.find((user) => user.email === 'admin@maintainiq.com');
        const technicianUser = store.users.find((user) => user.email === 'tech@maintainiq.com');
        const firstDevice = store.devices.find((device) => device.deviceId === 'AC-001');
        store.complaints.push({
          _id: 'complaint-1',
          user: adminUser._id,
          device: firstDevice._id,
          title: 'AC not cooling',
          description: 'The AC is running but the room temperature is not going down.',
          status: 'Pending',
          assignedTechnician: '',
          deviceName: firstDevice.name,
          location: firstDevice.location,
          createdAt: new Date().toISOString()
        });
        store.complaints.push({
          _id: 'complaint-2',
          user: technicianUser._id,
          device: firstDevice._id,
          title: 'Fan makes noise',
          description: 'The fan produces a rattling sound when switched on.',
          status: 'Assigned',
          assignedTechnician: technicianUser.name,
          deviceName: firstDevice.name,
          location: firstDevice.location,
          createdAt: new Date().toISOString()
        });
      }
      return;
    }

    const adminExists = await User.findOne({ email: 'admin@maintainiq.com' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'System Admin',
        email: 'admin@maintainiq.com',
        password: hashedPassword,
        role: 'admin'
      });
    }

    const technicianExists = await User.findOne({ email: 'tech@maintainiq.com' });
    if (!technicianExists) {
      const hashedPassword = await bcrypt.hash('tech123', 10);
      await User.create({
        name: 'Amina Technician',
        email: 'tech@maintainiq.com',
        password: hashedPassword,
        role: 'technician'
      });
    }

    const deviceCount = await Device.countDocuments();
    if (deviceCount === 0) {
      await Device.insertMany(seedDevices);
    }

    const complaintCount = await Complaint.countDocuments();
    if (complaintCount === 0) {
      const adminUser = await User.findOne({ email: 'admin@maintainiq.com' });
      const technicianUser = await User.findOne({ email: 'tech@maintainiq.com' });
      const firstDevice = await Device.findOne({ deviceId: 'AC-001' });

      await Complaint.create({
        user: adminUser._id,
        device: firstDevice._id,
        title: 'AC not cooling',
        description: 'The AC is running but the room temperature is not going down.',
        status: 'Pending',
        deviceName: firstDevice.name,
        location: firstDevice.location
      });

      await Complaint.create({
        user: technicianUser._id,
        device: firstDevice._id,
        title: 'Fan makes noise',
        description: 'The fan produces a rattling sound when switched on.',
        status: 'Assigned',
        assignedTechnician: technicianUser.name,
        deviceName: firstDevice.name,
        location: firstDevice.location
      });
    }
  } catch (error) {
    console.warn('Seed data skipped:', error.message);
  }
};
