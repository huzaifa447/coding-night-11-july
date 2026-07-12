import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { getStore } from '../utils/storage.js';

export const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Not authorized' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'maintainiq-secret');

    if (globalThis.__useMemoryStore) {
      const store = getStore();
      const user = store.users.find((item) => item._id === decoded.id);
      if (!user) {
        return res.status(401).json({ message: 'User not found' });
      }
      req.user = { ...user };
      return next();
    }

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Token invalid' });
  }
};

export const authorizeRoles = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Access denied' });
  }
  next();
};
