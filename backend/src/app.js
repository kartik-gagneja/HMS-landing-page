import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { env } from './config/env.js';
import enquiryRoutes from './routes/enquiry.routes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import adminAuthRoutes from './routes/admin-auth.routes.js';
import adminEnquiryRoutes from './routes/admin-enquiry.routes.js';


export const app = express();
app.disable('x-powered-by');
app.use(helmet());
app.use(cors({
  origin: env.FRONTEND_URL,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (req, res) => {
  res.json({ success: true, service: 'staymatrix-landing-backend', status: 'ok' });
});

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please try again later.' }
});
app.use('/api/enquiries', enquiryLimiter, enquiryRoutes);
app.use('/api/admin/auth', adminAuthRoutes);
app.use('/api/admin/enquiries', adminEnquiryRoutes);
app.use(notFoundHandler);
app.use(errorHandler);
