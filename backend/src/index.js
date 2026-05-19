import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { appointmentRoutes } from './routes/appointmentRoutes.js';
import { authRoutes } from './routes/authRoutes.js';
import { dashboardRoutes } from './routes/dashboardRoutes.js';
import { inquiryRoutes } from './routes/inquiryRoutes.js';
import { visitorRoutes } from './routes/visitorRoutes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import { requireAuth } from './middleware/authMiddleware.js';

const app = express();
const port = process.env.PORT || 5000;

app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 }));

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'front-desk-api' }));
app.use('/api/auth', authRoutes);
app.use('/api/visitors', requireAuth, visitorRoutes);
app.use('/api/appointments', requireAuth, appointmentRoutes);
app.use('/api/inquiries', requireAuth, inquiryRoutes);
app.use('/api/dashboard', requireAuth, dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Front desk API running on http://localhost:${port}`);
});
