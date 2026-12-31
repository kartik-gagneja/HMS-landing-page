import { randomInt } from 'node:crypto';
import bcrypt from 'bcryptjs';

import Admin from '../models/Admin.js';
import AdminOTP from '../models/AdminOTP.js';
import { sendAdminOtpEmail } from './email.service.js';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

const OTP_EXPIRY_MS = 5 * 60 * 1000;
const OTP_RESEND_COOLDOWN_MS = 60 * 1000;

const GENERIC_RESPONSE =
  'If this email is registered and active, an OTP will be sent shortly.';

export async function requestAdminOtp(email) {
  const normalizedEmail = email?.trim().toLowerCase();

  // Same response for registered and unregistered emails.
  if (!normalizedEmail) {
    return { message: GENERIC_RESPONSE };
  }

  const admin = await Admin.findOne({
    email: normalizedEmail,
    isActive: true
  });

  if (!admin) {
    return { message: GENERIC_RESPONSE };
  }

  const now = new Date();

  const existingOtp = await AdminOTP.findOne({
    adminId: admin._id
  });

  if (
    existingOtp &&
    !existingOtp.consumedAt &&
    existingOtp.expiresAt > now &&
    existingOtp.resendAvailableAt > now
  ) {
    return { message: GENERIC_RESPONSE };
  }

  const otp = randomInt(100000, 1000000).toString();
  const otpHash = await bcrypt.hash(otp, 12);

  const expiresAt = new Date(now.getTime() + OTP_EXPIRY_MS);

  const resendAvailableAt = new Date(
    now.getTime() + OTP_RESEND_COOLDOWN_MS
  );

  await AdminOTP.findOneAndUpdate(
    { adminId: admin._id },
    {
      $set: {
        otpHash,
        expiresAt,
        resendAvailableAt,
        attempts: 0,
        consumedAt: null
      }
    },
    {
      upsert: true,
      new: true,
      runValidators: true,
      setDefaultsOnInsert: true
    }
  );

  try {
    await sendAdminOtpEmail({
      to: admin.email,
      name: admin.name,
      otp
    });
  } catch (error) {
    // Remove this OTP if email delivery fails.
    await AdminOTP.deleteOne({
      adminId: admin._id,
      otpHash
    });

    throw error;
  }

  return { message: GENERIC_RESPONSE };
}


export async function verifyAdminOtp(email, otp) {
  const normalizedEmail = email?.trim().toLowerCase();

  const admin = await Admin.findOne({
    email: normalizedEmail,
    isActive: true
  });

  if (!admin) {
    throw new Error('Invalid or expired OTP.');
  }

  const now = new Date();

  const otpRecord = await AdminOTP.findOne({
    adminId: admin._id,
    consumedAt: null,
    expiresAt: { $gt: now },
    attempts: { $lt: 5 }
  }).select('+otpHash');

  if (!otpRecord) {
    throw new Error('Invalid or expired OTP.');
  }

  const isValid = await bcrypt.compare(otp, otpRecord.otpHash);

  if (!isValid) {
    await AdminOTP.updateOne(
      {
        _id: otpRecord._id,
        consumedAt: null,
        expiresAt: { $gt: now },
        attempts: { $lt: 5 }
      },
      {
        $inc: { attempts: 1 }
      }
    );

    throw new Error('Invalid or expired OTP.');
  }

  // Atomically consume OTP so it cannot be reused.
  const consumedOtp = await AdminOTP.findOneAndUpdate(
    {
      _id: otpRecord._id,
      consumedAt: null,
      expiresAt: { $gt: now },
      attempts: { $lt: 5 }
    },
    {
      $set: { consumedAt: now }
    },
    { new: true }
  );

  if (!consumedOtp) {
    throw new Error('Invalid or expired OTP.');
  }

  await Admin.updateOne(
    { _id: admin._id, isActive: true },
    { $set: { lastLoginAt: now } }
  );

  const token = jwt.sign(
    {
      role: 'admin'
    },
    env.JWT_SECRET,
    {
      subject: admin._id.toString(),
      expiresIn: env.JWT_EXPIRES_IN
    }
  );

  return {
    token,
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role
    }
  };
}
