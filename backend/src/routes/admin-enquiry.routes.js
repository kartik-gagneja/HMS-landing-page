import { Router } from 'express';

import { requireAdmin } from '../middleware/requireAdmin.js';
import { asyncHandler } from '../utils/asyncHandler.js';

import {
  getDashboardStats,
  getAdminEnquiries,
  getAdminEnquiryById,
  approveEnquiry,
  rejectEnquiry
} from '../controllers/admin-enquiry.controller.js';

const router = Router();

// All enquiry management routes require Admin authentication.
router.use(requireAdmin);

router.get('/dashboard/stats', asyncHandler(getDashboardStats));

router.get('/', asyncHandler(getAdminEnquiries));

router.get('/:id', asyncHandler(getAdminEnquiryById));

router.patch('/:id/approve', asyncHandler(approveEnquiry));

router.patch('/:id/reject', asyncHandler(rejectEnquiry));

export default router;