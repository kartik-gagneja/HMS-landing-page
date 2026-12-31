import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';

import {
  requestOtp,
  verifyOtp,
  getAdminProfile
} from '../controllers/admin-auth.controller.js';

import { requireAdmin } from '../middleware/requireAdmin.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

// OTP request: maximum 5 requests per 15 minutes per IP
const requestOtpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many OTP requests. Please try again later.'
  }
});

// OTP verification: maximum 10 requests per 15 minutes per IP
const verifyOtpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many verification attempts. Please try again later.'
  }
});

router.post('/request-otp', requestOtpLimiter, asyncHandler(requestOtp));
router.post('/verify-otp', verifyOtpLimiter, asyncHandler(verifyOtp));

router.get('/me', requireAdmin, asyncHandler(getAdminProfile));

export default router;