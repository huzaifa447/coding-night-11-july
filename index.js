import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';
import { Server } from 'socket.io';
import authRoutes from './src/routes/auth.js';
import deviceRoutes from './src/routes/devices.js';
import complaintRoutes from './src/routes/complaints.js';
import userRoutes from './src/routes/users.js';
import { seedData } from './src/utils/seed.js';
import { initializeSocket } from './src/socket/socket.js';
import connectDB from './config/db.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.locals.io = io;
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

initializeSocket(io);

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'Maintain IQ API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/users', userRoutes);

globalThis.__useMemoryStore = false;

const startServer = async () => {
  const isMongoConnected = await connectDB();
  if (!isMongoConnected) {
    globalThis.__useMemoryStore = true;
  }

  await seedData();

  const port = process.env.PORT || 5000;
  server.listen(port, () => {
    console.log(`Maintain IQ API listening on http://localhost:${port}`);
  });
};

startServer();
