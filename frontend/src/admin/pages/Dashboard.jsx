import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Inbox,
  Clock3,
  CheckCircle2,
  XCircle,
  RefreshCw,
  ArrowUpRight,
  Building2,
  MailCheck,
  AlertCircle,
} from 'lucide-react';

import { adminApi } from '../api';
import AdminSidebar from '../components/AdminSidebar';
import AdminTopbar from '../components/AdminTopbar';

const initialStats = {
  total: 0,
  pendingVerification: 0,
  pendingApproval: 0,
  approved: 0,
  rejected: 0,
  provisioning: 0,
  provisioningFailed: 0,
  activationEmailSent: 0,
};

const statCards = [
  {
    key: 'total',
    title: 'Total Enquiries',
    description: 'All received enquiries',
    icon: Inbox,
  },
  {
    key: 'pendingApproval',
    title: 'Pending Review',
    description: 'Awaiting admin decision',
    icon: Clock3,
  },
  {
    key: 'approved',
    title: 'Approved',
    description: 'Approved enquiries',
    icon: CheckCircle2,
  },
  {
    key: 'rejected',
    title: 'Rejected',
    description: 'Rejected enquiries',
    icon: XCircle,
  },
];

const statusLabels = {
  pending_verification: 'Pending verification',
  pending_approval: 'Pending review',
  approved: 'Approved',
  rejected: 'Rejected',
  provisioning: 'Provisioning',
  provisioning_failed: 'Provisioning failed',
  activation_email_sent: 'Activation sent',
};

function formatDate(value) {
  if (!value) return '—';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return '—';

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function getStatusClass(status) {
  return `admin-status-badge admin-status-${status || 'unknown'}`;
}

export default function Dashboard() {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState(null);
  const [stats, setStats] = useState(initialStats);
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const loadDashboard = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError('');

    try {
      const [profileResponse, statsResponse] = await Promise.all([
        adminApi('/api/admin/auth/me'),
        adminApi('/api/admin/enquiries/dashboard/stats'),
      ]);

      setAdmin(profileResponse.admin);

      setStats({
        ...initialStats,
        ...(statsResponse.stats || {}),
      });

      setRecentEnquiries(
        Array.isArray(statsResponse.recentEnquiries)
          ? statsResponse.recentEnquiries
          : []
      );
    } catch (err) {
      setError(err.message || 'Unable to load dashboard data.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  function handleLogout() {
    localStorage.removeItem('staymatrix_admin_token');
    localStorage.removeItem('staymatrix_admin_email');;
    navigate('/admin/login', { replace: true });
  }

  function openEnquiries() {
    navigate('/admin/enquiries');
  }

  return (
    <div className="admin-dashboard-layout">
      {sidebarOpen && (
        <button
          type="button"
          className="admin-sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`admin-sidebar-shell ${
          sidebarOpen ? 'mobile-open' : ''
        }`}
      >
        <AdminSidebar
          active="dashboard"
          onLogout={handleLogout}
        />
      </aside>

      <main className="admin-dashboard-main">
        <AdminTopbar
          title="Overview"
          admin={admin}
          onMenuClick={() => setSidebarOpen((current) => !current)}
        />

        <div className="admin-dashboard-content">
          <section className="admin-dashboard-welcome">
            <div>
              <span className="admin-dashboard-eyebrow">
                ADMIN WORKSPACE
              </span>

              <h2>
                Good to see you, {admin?.name || 'Admin'}.
              </h2>

              <p>
                Here is what is happening across your StayMatrix enquiries.
              </p>
            </div>

            <button
              type="button"
              className="admin-dashboard-refresh"
              onClick={() => loadDashboard(true)}
              disabled={refreshing || loading}
            >
              <RefreshCw
                size={17}
                className={refreshing ? 'admin-refresh-spin' : ''}
              />
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
          </section>

          {error && (
            <div className="admin-dashboard-error" role="alert">
              <AlertCircle size={18} />
              <span>{error}</span>
              <button
                type="button"
                onClick={() => loadDashboard(true)}
              >
                Retry
              </button>
            </div>
          )}

          <section
            className="admin-dashboard-stats"
            aria-label="Enquiry statistics"
          >
            {statCards.map((item) => {
              const Icon = item.icon;

              return (
                <article className="admin-stat-card" key={item.key}>
                  <div className="admin-stat-top">
                    <span>{item.title}</span>

                    <div className="admin-stat-icon">
                      <Icon size={19} />
                    </div>
                  </div>

                  <strong className="admin-stat-value">
                    {loading ? '...' : stats[item.key].toLocaleString('en-IN')}
                  </strong>

                  <p>{item.description}</p>
                </article>
              );
            })}
          </section>

          <section className="admin-dashboard-section">
            <div className="admin-section-heading">
              <div>
                <h3>Enquiry Pipeline</h3>
                <p>Current status of incoming customer enquiries.</p>
              </div>
            </div>

            <div className="admin-pipeline-grid">
              <div className="admin-pipeline-item">
                <span className="admin-pipeline-icon">
                  <MailCheck size={18} />
                </span>
                <div>
                  <strong>
                    {loading ? '—' : stats.pendingVerification}
                  </strong>
                  <span>Pending verification</span>
                </div>
              </div>

              <div className="admin-pipeline-item">
                <span className="admin-pipeline-icon">
                  <Clock3 size={18} />
                </span>
                <div>
                  <strong>
                    {loading ? '—' : stats.pendingApproval}
                  </strong>
                  <span>Awaiting review</span>
                </div>
              </div>

              <div className="admin-pipeline-item">
                <span className="admin-pipeline-icon">
                  <Building2 size={18} />
                </span>
                <div>
                  <strong>
                    {loading ? '—' : stats.provisioning}
                  </strong>
                  <span>Provisioning</span>
                </div>
              </div>

              <div className="admin-pipeline-item">
                <span className="admin-pipeline-icon">
                  <CheckCircle2 size={18} />
                </span>
                <div>
                  <strong>
                    {loading ? '—' : stats.activationEmailSent}
                  </strong>
                  <span>Activation email sent</span>
                </div>
              </div>

              <div className="admin-pipeline-item admin-pipeline-warning">
                <span className="admin-pipeline-icon">
                  <AlertCircle size={18} />
                </span>
                <div>
                  <strong>
                    {loading ? '—' : stats.provisioningFailed}
                  </strong>
                  <span>Provisioning failed</span>
                </div>
              </div>
            </div>
          </section>

          <section className="admin-dashboard-section">
            <div className="admin-section-heading">
              <div>
                <h3>Recent Enquiries</h3>
                <p>Latest hotel enquiries received by StayMatrix.</p>
              </div>

              <button
                type="button"
                className="admin-view-all"
                onClick={openEnquiries}
              >
                View all
                <ArrowUpRight size={17} />
              </button>
            </div>

            {loading ? (
              <div className="admin-table-loading">
                Loading recent enquiries...
              </div>
            ) : recentEnquiries.length === 0 ? (
              <div className="admin-empty-state">
                <div className="admin-empty-icon">
                  <Inbox size={25} />
                </div>

                <h4>No enquiries yet</h4>

                <p>
                  New customer enquiries will appear here when they are
                  submitted through your StayMatrix website.
                </p>
              </div>
            ) : (
              <div className="admin-recent-table-wrap">
                <table className="admin-recent-table">
                  <thead>
                    <tr>
                      <th>Hotel</th>
                      <th>Contact</th>
                      <th>Enquiry type</th>
                      <th>Received</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentEnquiries.map((enquiry) => (
                      <tr key={enquiry._id}>
                        <td>
                          <strong className="admin-table-hotel">
                            {enquiry.hotelName || 'Unnamed hotel'}
                          </strong>
                        </td>

                        <td>
                          <span className="admin-table-email">
                            {enquiry.email || '—'}
                          </span>
                        </td>

                        <td>{enquiry.type || '—'}</td>

                        <td>{formatDate(enquiry.createdAt)}</td>

                        <td>
                          <span className={getStatusClass(enquiry.status)}>
                            {statusLabels[enquiry.status] || 'Unknown'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}