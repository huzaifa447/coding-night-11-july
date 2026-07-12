import express from 'express';
import { protect, authorizeRoles } from '../middleware/auth.js';
import { getDevices, createDevice, updateDevice, deleteDevice } from '../controllers/deviceController.js';

const router = express.Router();

router.get('/', protect, getDevices);
router.post('/', protect, authorizeRoles('admin'), createDevice);
router.put('/:id', protect, authorizeRoles('admin'), updateDevice);
router.delete('/:id', protect, authorizeRoles('admin'), deleteDevice);

export default router;
