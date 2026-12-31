import mongoose from 'mongoose';

const adminOTPSchema = new mongoose.Schema(
  {
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: true,
      unique: true
    },

    otpHash: {
      type: String,
      required: true,
      select: false
    },

    expiresAt: {
      type: Date,
      required: true
    },

    attempts: {
      type: Number,
      default: 0,
      min: 0
    },

    resendAvailableAt: {
      type: Date,
      required: true
    },

    consumedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

// Automatically delete expired OTP records.
adminOTPSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

const AdminOTP = mongoose.model('AdminOTP', adminOTPSchema);

export default AdminOTP;