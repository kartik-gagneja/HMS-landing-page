import { Enquiry } from "../models/Enquiry.js";
import { EmailVerification } from "../models/EmailVerification.js";
import { env } from "../config/env.js";
import { createRawToken, hashToken } from "../utils/tokens.js";
import { sendVerificationEmail } from "../services/email.service.js";
import { enquirySchema } from "../validators/enquiry.validator.js";

export async function createEnquiry(req, res) {
  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    return res
      .status(422)
      .json({
        success: false,
        message: "Please check the enquiry details.",
        errors: parsed.error.flatten().fieldErrors,
      });
  }

  // Honeypot: silently accept automated submissions without storing/sending mail.
  if (parsed.data.website)
    return res
      .status(202)
      .json({
        success: true,
        message: "If the enquiry is valid, a verification email will be sent.",
      });

  const { website, ...data } = parsed.data;
  const enquiry = await Enquiry.create(data);
  const rawToken = createRawToken();
  const expiresAt = new Date(
    Date.now() + env.EMAIL_VERIFICATION_TTL_HOURS * 60 * 60 * 1000,
  );

  await EmailVerification.create({
    enquiryId: enquiry._id,
    tokenHash: hashToken(rawToken),
    expiresAt,
  });
  try {
    await sendVerificationEmail({
      to: enquiry.email,
      hotelName: enquiry.hotelName,
      token: rawToken,
    });
  } catch (error) {
    // Keep the enquiry and token for later retry integration; never expose SMTP details.
    console.error("Verification email send failed:", error.message);
    return res
      .status(202)
      .json({
        success: true,
        message:
          "Your enquiry was received, but email delivery is delayed. Please contact support if it does not arrive.",
      });
  }

  return res
    .status(201)
    .json({
      success: true,
      message:
        "Enquiry received. Please check your email to verify your address.",
    });
}

export async function verifyEnquiryEmail(req, res) {
  const token = typeof req.query.token === "string" ? req.query.token : "";
  if (!/^[a-f0-9]{64}$/i.test(token)) {
    return res
      .status(400)
      .json({
        success: false,
        message: "Invalid or expired verification link.",
      });
  }

  const verification = await EmailVerification.findOne({
    tokenHash: hashToken(token),
    usedAt: null,
    expiresAt: { $gt: new Date() },
  }).select("+tokenHash");

  if (!verification)
    return res
      .status(400)
      .json({
        success: false,
        message: "Invalid, expired or already-used verification link.",
      });

  const updated = await EmailVerification.findOneAndUpdate(
    { _id: verification._id, usedAt: null, expiresAt: { $gt: new Date() } },
    { $set: { usedAt: new Date() } },
    { new: true },
  );
  if (!updated)
    return res
      .status(400)
      .json({
        success: false,
        message: "This verification link has already been used.",
      });

  await Enquiry.findByIdAndUpdate(verification.enquiryId, {
    $set: { emailVerifiedAt: new Date(), status: "pending_approval" },
  });
  return res
    .status(200)
    .json({
      success: true,
      message: "Email verified successfully. Your enquiry is awaiting review.",
    });
}
