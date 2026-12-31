import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Mail } from 'lucide-react';

import { adminApi } from './api';

export default function AdminVerifyOtp() {
  const navigate = useNavigate();

  const email = localStorage.getItem('staymatrix_admin_email') || '';

  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function handleVerify(event) {
    event.preventDefault();

    setError('');
    setMessage('');

    if (!/^\d{6}$/.test(otp)) {
      setError('Please enter a valid 6-digit OTP.');
      return;
    }

    try {
      setLoading(true);

      const response = await adminApi('/api/admin/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify({
          email,
          otp,
        }),
      });

      if (!response.token) {
        throw new Error('Authentication token was not received.');
      }

      localStorage.setItem('staymatrix_admin_token', response.token);

      localStorage.removeItem('staymatrix_admin_email');

      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'OTP verification failed.');
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    setError('');
    setMessage('');

    try {
      setLoading(true);

      await adminApi('/api/admin/auth/request-otp', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });

      setMessage('If the account is eligible, a new OTP has been sent.');
      setOtp('');
    } catch (err) {
      setError(err.message || 'Unable to resend OTP.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login-page">
      <section className="admin-login-visual">
        <div className="admin-visual-content">
          <div className="admin-brand">
            <div className="admin-brand-mark">S</div>
            <span>StayMatrix</span>
          </div>

          <div className="admin-visual-copy">
            <span className="admin-eyebrow">SECURE ADMIN ACCESS</span>
            <h1>One more step to your workspace.</h1>
            <p>
              Verify your identity to securely access the StayMatrix
              administration portal.
            </p>
          </div>

          <div className="admin-visual-footer">
            © {new Date().getFullYear()} StayMatrix
          </div>
        </div>
      </section>

      <section className="admin-login-form-section">
        <div className="admin-login-form-wrap">
          <div className="admin-mobile-brand">
            <div className="admin-brand-mark">S</div>
            <span>StayMatrix</span>
          </div>

          <div className="admin-form-icon">
            <ShieldCheck size={25} />
          </div>

          <div className="admin-form-heading">
            <span className="admin-eyebrow">EMAIL VERIFICATION</span>
            <h2>Verify your email</h2>
            <p>Enter the 6-digit verification code sent to:</p>
          </div>

          <div className="admin-otp-email">
            <Mail size={17} />
            <span>{email}</span>
          </div>

          <form className="admin-login-form" onSubmit={handleVerify}>
            <label htmlFor="admin-otp">Verification code</label>

            <div className="admin-input-wrap">
              <input
                id="admin-otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                value={otp}
                onChange={(event) =>
                  setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))
                }
                disabled={loading}
                required
              />
            </div>

            {error && <p className="admin-form-error">{error}</p>}
            {message && <p className="admin-form-success">{message}</p>}

            <button
              type="submit"
              className="admin-login-submit"
              disabled={loading || otp.length !== 6}
            >
              {loading ? 'Verifying...' : 'Verify & Continue'}
            </button>
          </form>

          <div className="admin-otp-resend">
            <span>Didn't receive the code?</span>
            <button type="button" onClick={handleResend} disabled={loading}>
              Resend OTP
            </button>
          </div>

          <button
            type="button"
            className="admin-back-button"
            onClick={() => navigate('/admin/login')}
          >
            <ArrowLeft size={16} />
            Back to login
          </button>
        </div>
      </section>
    </main>
  );
}