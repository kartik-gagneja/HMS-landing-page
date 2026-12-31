import {
  requestAdminOtp,
  verifyAdminOtp
} from '../services/admin-auth.service.js';

export async function requestOtp(req, res) {
  const email =
    typeof req.body.email === 'string'
      ? req.body.email.trim().toLowerCase()
      : '';

  if (
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return res.status(422).json({
      success: false,
      message: 'Please enter a valid email address.'
    });
  }

  const result = await requestAdminOtp(email);

  return res.status(200).json({
    success: true,
    message: result.message
  });
}


export async function verifyOtp(req, res) {
  const { email, otp } = req.body;

  if (
    typeof email !== 'string' ||
    typeof otp !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    !/^\d{6}$/.test(otp)
  ) {
    return res.status(422).json({
      success: false,
      message: 'Valid email and 6-digit OTP are required.'
    });
  }

  const result = await verifyAdminOtp(email, otp);

  return res.status(200).json({
    success: true,
    message: 'Admin login successful.',
    token: result.token,
    admin: result.admin
  });
}


export async function getAdminProfile(req, res) {
  return res.status(200).json({
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role
    }
  });
}
