import { User } from '../models/User.js';
import { getStore } from '../utils/storage.js';

export const getUsers = async (_req, res) => {
  try {
    if (globalThis.__useMemoryStore) {
      const store = getStore();
      return res.json({ users: store.users.map(({ password, ...user }) => user) });
    }

    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    if (globalThis.__useMemoryStore) {
      const store = getStore();
      const user = store.users.find((item) => item._id === req.params.id);
      if (!user) return res.status(404).json({ message: 'User not found' });
      Object.assign(user, req.body);
      return res.json({ user: { ...user, password: undefined } });
    }

    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
