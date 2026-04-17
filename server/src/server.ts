import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
import authRoutes from './routes/authRoutes';
import shopRoutes from './routes/shopRoutes';
app.use('/api/auth', authRoutes);
app.use('/api/shop', shopRoutes);

// Basic Route
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'MindCart API Server Running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
