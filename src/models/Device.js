import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    deviceId: { type: String, required: true, unique: true },
    qrCode: { type: String, required: true },
    location: { type: String, required: true }
  },
  { timestamps: true }
);

export const Device = mongoose.models.Device || mongoose.model('Device', deviceSchema);
