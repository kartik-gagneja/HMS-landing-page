import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema({
  hotelName: { type: String, required: true, trim: true, maxlength: 120 },
  type: {
    type: String,
    required: true,
    enum: ['Product enquiry', 'Request a demo', 'Pricing', 'Technical support', 'Other']
  },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254, index: true },
  phone: { type: String, required: true, trim: true, maxlength: 30 },
  message: { type: String, required: true, trim: true, minlength: 10, maxlength: 3000 },
  emailVerifiedAt: { type: Date, default: null },
  status: {
    type: String,
    enum: ['pending_verification', 'pending_approval', 'approved', 'rejected', 'provisioning', 'provisioning_failed', 'activation_email_sent'],
    default: 'pending_verification',
    index: true
  },
  rejectionReason: { type: String, default: null, maxlength: 1000 },
  source: { type: String, default: 'website' }
}, { timestamps: true, versionKey: false });

enquirySchema.index({ email: 1, createdAt: -1 });
export const Enquiry = mongoose.model('Enquiry', enquirySchema);
