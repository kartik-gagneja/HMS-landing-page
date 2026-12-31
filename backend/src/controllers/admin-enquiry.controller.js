import mongoose from 'mongoose';
import { Enquiry } from '../models/Enquiry.js';

const ALLOWED_STATUSES = [
  'pending_verification',
  'pending_approval',
  'approved',
  'rejected',
  'provisioning',
  'provisioning_failed',
  'activation_email_sent'
];

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function sendError(res, status, message) {
  return res.status(status).json({
    success: false,
    message
  });
}

// GET /api/admin/dashboard/stats
export async function getDashboardStats(req, res) {
  const [
    total,
    pendingVerification,
    pendingApproval,
    approved,
    rejected,
    provisioning,
    provisioningFailed,
    activationEmailSent,
    recentEnquiries
  ] = await Promise.all([
    Enquiry.countDocuments(),
    Enquiry.countDocuments({ status: 'pending_verification' }),
    Enquiry.countDocuments({ status: 'pending_approval' }),
    Enquiry.countDocuments({ status: 'approved' }),
    Enquiry.countDocuments({ status: 'rejected' }),
    Enquiry.countDocuments({ status: 'provisioning' }),
    Enquiry.countDocuments({ status: 'provisioning_failed' }),
    Enquiry.countDocuments({ status: 'activation_email_sent' }),
    Enquiry.find()
      .select('hotelName email phone type status createdAt emailVerifiedAt')
      .sort({ createdAt: -1 })
      .limit(5)
      .lean()
  ]);

  return res.json({
    success: true,
    stats: {
      total,
      pendingVerification,
      pendingApproval,
      approved,
      rejected,
      provisioning,
      provisioningFailed,
      activationEmailSent
    },
    recentEnquiries
  });
}

// GET /api/admin/enquiries
export async function getAdminEnquiries(req, res) {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(
    100,
    Math.max(1, Number.parseInt(req.query.limit, 10) || 10)
  );

  const { status, type, search, from, to } = req.query;
  const filter = {};

  if (status && status !== 'all') {
    if (!ALLOWED_STATUSES.includes(status)) {
      return sendError(res, 400, 'Invalid enquiry status.');
    }
    filter.status = status;
  }

  if (type && type !== 'all') {
    const allowedTypes = [
      'Product enquiry',
      'Request a demo',
      'Pricing',
      'Technical support',
      'Other'
    ];

    if (!allowedTypes.includes(type)) {
      return sendError(res, 400, 'Invalid enquiry type.');
    }

    filter.type = type;
  }

  if (search?.trim()) {
    const pattern = escapeRegex(search.trim());
    filter.$or = [
      { hotelName: { $regex: pattern, $options: 'i' } },
      { email: { $regex: pattern, $options: 'i' } },
      { phone: { $regex: pattern, $options: 'i' } }
    ];
  }

  if (from || to) {
    filter.createdAt = {};

    if (from) {
      const start = new Date(from);
      if (Number.isNaN(start.getTime())) {
        return sendError(res, 400, 'Invalid start date.');
      }
      start.setHours(0, 0, 0, 0);
      filter.createdAt.$gte = start;
    }

    if (to) {
      const end = new Date(to);
      if (Number.isNaN(end.getTime())) {
        return sendError(res, 400, 'Invalid end date.');
      }
      end.setHours(23, 59, 59, 999);
      filter.createdAt.$lte = end;
    }

    if (
      filter.createdAt.$gte &&
      filter.createdAt.$lte &&
      filter.createdAt.$gte > filter.createdAt.$lte
    ) {
      return sendError(res, 400, 'Start date cannot be after end date.');
    }
  }

  const [enquiries, total] = await Promise.all([
    Enquiry.find(filter)
      .select('-__v')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Enquiry.countDocuments(filter)
  ]);

  return res.json({
    success: true,
    enquiries,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  });
}

// GET /api/admin/enquiries/:id
export async function getAdminEnquiryById(req, res) {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return sendError(res, 400, 'Invalid enquiry ID.');
  }

  const enquiry = await Enquiry.findById(id).lean();

  if (!enquiry) {
    return sendError(res, 404, 'Enquiry not found.');
  }

  return res.json({
    success: true,
    enquiry
  });
}

// PATCH /api/admin/enquiries/:id/approve
export async function approveEnquiry(req, res) {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return sendError(res, 400, 'Invalid enquiry ID.');
  }

  const enquiry = await Enquiry.findOneAndUpdate(
    {
      _id: id,
      status: 'pending_approval',
      emailVerifiedAt: { $ne: null }
    },
    {
      $set: {
        status: 'approved',
        rejectionReason: null
      }
    },
    {
      new: true,
      runValidators: true
    }
  );

  if (!enquiry) {
    const existing = await Enquiry.findById(id).select('status emailVerifiedAt');

    if (!existing) {
      return sendError(res, 404, 'Enquiry not found.');
    }

    return sendError(
      res,
      409,
      'Only email-verified enquiries awaiting approval can be approved.'
    );
  }

  return res.json({
    success: true,
    message: 'Enquiry approved successfully.',
    enquiry
  });
}

// PATCH /api/admin/enquiries/:id/reject
export async function rejectEnquiry(req, res) {
  const { id } = req.params;
  const reason =
    typeof req.body.reason === 'string' ? req.body.reason.trim() : '';

  if (!mongoose.isValidObjectId(id)) {
    return sendError(res, 400, 'Invalid enquiry ID.');
  }

  if (!reason || reason.length < 5 || reason.length > 1000) {
    return sendError(
      res,
      422,
      'Rejection reason must be between 5 and 1000 characters.'
    );
  }

  const enquiry = await Enquiry.findOneAndUpdate(
    {
      _id: id,
      status: 'pending_approval',
      emailVerifiedAt: { $ne: null }
    },
    {
      $set: {
        status: 'rejected',
        rejectionReason: reason
      }
    },
    {
      new: true,
      runValidators: true
    }
  );

  if (!enquiry) {
    const existing = await Enquiry.findById(id).select('status');

    if (!existing) {
      return sendError(res, 404, 'Enquiry not found.');
    }

    return sendError(
      res,
      409,
      'Only enquiries awaiting approval can be rejected.'
    );
  }

  return res.json({
    success: true,
    message: 'Enquiry rejected successfully.',
    enquiry
  });
}