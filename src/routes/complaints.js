import express from 'express';
import { protect, authorizeRoles } from '../middleware/auth.js';
import { getComplaints, createComplaint, updateComplaint, getComplaintById } from '../controllers/complaintController.js';

const router = express.Router();

router.get('/', protect, getComplaints);
router.get('/:id', protect, getComplaintById);
router.post('/', protect, createComplaint);
router.put('/:id', protect, authorizeRoles('admin', 'technician'), updateComplaint);

export default router;
