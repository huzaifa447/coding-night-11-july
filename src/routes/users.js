import express from 'express';
import { protect, authorizeRoles } from '../middleware/auth.js';
import { getUsers, updateUser } from '../controllers/userController.js';

const router = express.Router();

router.get('/', protect, authorizeRoles('admin'), getUsers);
router.put('/:id', protect, authorizeRoles('admin'), updateUser);

export default router;
