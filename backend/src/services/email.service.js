import nodemailer from "nodemailer";
import { env } from "../config/env.js";

let transporter;
function getTransporter() {
  if (!env.SMTP_USER || !env.SMTP_PASS || !env.EMAIL_FROM) {
    throw new Error(
      "Email is not configured. Set SMTP_USER, SMTP_PASS and EMAIL_FROM.",
    );
  }
  transporter ??= nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  });
  return transporter;
}

export async function sendVerificationEmail({ to, hotelName, token }) {
  const url = new URL("/api/enquiries/verify-email", env.BACKEND_PUBLIC_URL);
  url.searchParams.set("token", token);
  return getTransporter().sendMail({
    from: env.EMAIL_FROM,
    to,
    subject: "Verify your StayMatrix enquiry email",
    text: `Hello ${hotelName},\n\nPlease verify your email address using this link: ${url.toString()}\n\nThis link expires in ${env.EMAIL_VERIFICATION_TTL_HOURS} hours and can be used once.`,
    html: `<p>Hello ${escapeHtml(hotelName)},</p><p>Please verify your email address to continue your StayMatrix enquiry.</p><p><a href="${url.toString()}">Verify email address</a></p><p>This link expires in ${env.EMAIL_VERIFICATION_TTL_HOURS} hours and can be used once.</p>`,
  });
}

function escapeHtml(value) {
  return value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
      char
      ],
  );
}


export async function sendAdminOtpEmail({ to, name, otp }) {
  const expiryMinutes = 5;

  return getTransporter().sendMail({
    from: env.EMAIL_FROM,
    to,
    subject: 'Your StayMatrix Admin Login OTP',

    text: `Hello ${name},

Your StayMatrix Admin login OTP is: ${otp}

This OTP is valid for ${expiryMinutes} minutes.

Do not share this OTP with anyone.

If you did not request this login, you can ignore this email.

StayMatrix Security Team`,

    html: `
      <div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:24px;color:#222;">
        <h2 style="color:#258D8A;">StayMatrix Admin Login</h2>

        <p>Hello ${escapeHtml(name)},</p>

        <p>Use the following OTP to access your Admin Dashboard:</p>

        <div style="background:#f3f6f6;padding:20px;text-align:center;border-radius:8px;">
          <h1 style="letter-spacing:8px;margin:0;color:#258D8A;">
            ${escapeHtml(otp)}
          </h1>
        </div>

        <p>This OTP is valid for <strong>${expiryMinutes} minutes</strong>.</p>

        <p style="color:#c0392b;">Do not share this OTP with anyone.</p>

        <p>If you did not request this login, ignore this email.</p>

        <hr style="border:none;border-top:1px solid #eee;margin:24px 0;">

        <p style="color:#888;font-size:12px;">StayMatrix Security Team</p>
      </div>
    `
  });
}
