import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Mail } from 'lucide-react';

import { adminApi } from './api';

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      setLoading(true);

      await adminApi('/api/admin/auth/request-otp', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });

      localStorage.setItem(
        'staymatrix_admin_email',
        email.trim().toLowerCase()
      );

      navigate('/admin/verify-otp');
    } catch (err) {
      setError(err.message || 'Unable to send verification code.');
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
            <span className="admin-eyebrow">ADMINISTRATION PORTAL</span>
            <h1>Manage hospitality with clarity.</h1>
            <p>
              Your central workspace for managing StayMatrix
              administration and hotel enquiries.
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
            <span className="admin-eyebrow">WELCOME BACK</span>
            <h2>Admin sign in</h2>
            <p>
              Enter your authorized admin email to receive a secure
              verification code.
            </p>
          </div>

          <form className="admin-login-form" onSubmit={handleSubmit}>
            <label htmlFor="admin-email">Email address</label>

            <div className="admin-input-wrap">
              <Mail size={18} />
              <input
                id="admin-email"
                type="email"
                placeholder="admin@staymatrix.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
                disabled={loading}
              />
            </div>

            {error && <p className="admin-form-error">{error}</p>}

            <button
              type="submit"
              className="admin-login-submit"
              disabled={loading || !email.trim()}
            >
              {loading ? 'Sending OTP...' : 'Continue with email'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="admin-login-note">
            <ShieldCheck size={16} />
            <span>Protected access for authorized administrators only.</span>
          </div>

          <div className="admin-login-copyright">
            Secure administration · StayMatrix
          </div>
        </div>
      </section>
    </main>
  );
}