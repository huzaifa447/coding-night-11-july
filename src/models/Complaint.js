import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    device: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, default: 'Pending' },
    assignedTechnician: { type: String, default: '' },
    deviceName: { type: String, default: '' },
    location: { type: String, default: '' }
  },
  { timestamps: true }
);

export const Complaint = mongoose.models.Complaint || mongoose.model('Complaint', complaintSchema);
