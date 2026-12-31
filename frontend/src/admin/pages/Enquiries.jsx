import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  RefreshCw,
  Eye,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  XCircle,
  Clock3,
  Inbox,
  AlertCircle,
  Building2,
  Mail,
  Phone,
  CalendarDays,
  FileText,
  Filter,
} from 'lucide-react';

import { adminApi } from '../api';
import AdminSidebar from '../components/AdminSidebar';
import AdminTopbar from '../components/AdminTopbar';

const STATUS_OPTIONS = [
  { value: 'all', label: 'All statuses' },
  { value: 'pending_verification', label: 'Pending verification' },
  { value: 'pending_approval', label: 'Pending review' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'provisioning', label: 'Provisioning' },
  { value: 'provisioning_failed', label: 'Provisioning failed' },
  { value: 'activation_email_sent', label: 'Activation sent' },
];

const TYPE_OPTIONS = [
  { value: 'all', label: 'All enquiry types' },
  { value: 'Product enquiry', label: 'Product enquiry' },
  { value: 'Request a demo', label: 'Request a demo' },
  { value: 'Pricing', label: 'Pricing' },
  { value: 'Technical support', label: 'Technical support' },
  { value: 'Other', label: 'Other' },
];

const STATUS_LABELS = Object.fromEntries(
  STATUS_OPTIONS
    .filter((item) => item.value !== 'all')
    .map((item) => [item.value, item.label])
);

function formatDate(value, includeTime = false) {
  if (!value) return '—';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    ...(includeTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  }).format(date);
}

function StatusBadge({ status }) {
  return (
    <span className={`admin-status-badge admin-status-${status || 'unknown'}`}>
      {STATUS_LABELS[status] || 'Unknown'}
    </span>
  );
}

export default function Enquiries() {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [type, setType] = useState('all');

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [action, setAction] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [actionError, setActionError] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const loadEnquiries = useCallback(async (page = 1, refresh = false) => {
    if (refresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError('');

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: '10',
      });

      if (status !== 'all') params.set('status', status);
      if (type !== 'all') params.set('type', type);
      if (search) params.set('search', search);

      const response = await adminApi(
        `/api/admin/enquiries?${params.toString()}`
      );

      setEnquiries(
        Array.isArray(response.enquiries) ? response.enquiries : []
      );

      setPagination({
        page: response.pagination?.page || page,
        limit: response.pagination?.limit || 10,
        total: response.pagination?.total || 0,
        totalPages: response.pagination?.totalPages || 0,
      });
    } catch (err) {
      setError(err.message || 'Unable to load enquiries.');
      setEnquiries([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [status, type, search]);

  useEffect(() => {
    loadEnquiries(1);
  }, [loadEnquiries]);

  useEffect(() => {
    async function loadAdmin() {
      try {
        const response = await adminApi('/api/admin/auth/me');
        setAdmin(
          response.admin ||
          response.data?.admin ||
          response.data ||
          response
        );
      } catch {
        // ProtectedAdminRoute handles invalid sessions.
      }
    }

    loadAdmin();
  }, []);

  function handleLogout() {
    localStorage.removeItem('staymatrix_admin_token');
    localStorage.removeItem('staymatrix_admin_email');
    navigate('/admin/login', { replace: true });
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
      setPage(1);
    setSearch(searchInput.trim());
  }

  async function openDetails(id) {
    setSelectedEnquiry(null);
    setDetailLoading(true);
    setActionError('');
    setActionSuccess('');

    try {
      const response = await adminApi(`/api/admin/enquiries/${id}`);
      setSelectedEnquiry(response.enquiry);
    } catch (err) {
      setError(err.message || 'Unable to load enquiry details.');
    } finally {
      setDetailLoading(false);
    }
  }

  function closeDetails() {
    if (actionLoading) return;

    setSelectedEnquiry(null);
    setAction('');
    setRejectionReason('');
    setActionError('');
    setActionSuccess('');
  }

  async function submitDecision() {
    if (!selectedEnquiry?._id || !action) return;

    if (
      action === 'reject' &&
      (rejectionReason.trim().length < 5 ||
        rejectionReason.trim().length > 1000)
    ) {
      setActionError('Reason must contain between 5 and 1000 characters.');
      return;
    }

    setActionLoading(true);
    setActionError('');
    setActionSuccess('');

    try {
      const endpoint =
        `/api/admin/enquiries/${selectedEnquiry._id}/${action}`;

      const response = await adminApi(endpoint, {
        method: 'PATCH',
        ...(action === 'reject'
          ? {
              body: JSON.stringify({
                reason: rejectionReason.trim(),
              }),
            }
          : {}),
      });

      if (response.enquiry) {
        setSelectedEnquiry(response.enquiry);
      }

      setActionSuccess(
        response.message ||
        (action === 'approve'
          ? 'Enquiry approved successfully.'
          : 'Enquiry rejected successfully.')
      );

      setAction('');
      setRejectionReason('');

      await loadEnquiries(pagination.page, true);
    } catch (err) {
      setActionError(err.message || 'Unable to update enquiry.');
    } finally {
      setActionLoading(false);
    }
  }

  const canDecide =
    selectedEnquiry?.status === 'pending_approval' &&
    Boolean(selectedEnquiry?.emailVerifiedAt);

  const firstRecord =
    pagination.total === 0
      ? 0
      : (pagination.page - 1) * pagination.limit + 1;

  const lastRecord = Math.min(
    pagination.page * pagination.limit,
    pagination.total
  );

  return (
    <div className="admin-dashboard-layout admin-enquiries-layout">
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
          active="enquiries"
          onLogout={handleLogout}
        />
      </aside>

      <main className="admin-dashboard-main">
        <AdminTopbar
          title="Enquiries"
          admin={admin}
          onMenuClick={() => setSidebarOpen((value) => !value)}
        />

        <div className="admin-dashboard-content">
          <section className="admin-dashboard-welcome admin-enquiries-welcome">
            <div>
              <span className="admin-dashboard-eyebrow">
                CUSTOMER MANAGEMENT
              </span>

              <h2>Enquiry management</h2>

              <p>
                Review customer requests and manage their approval workflow.
              </p>
            </div>

            <button
              type="button"
              className="admin-dashboard-refresh"
              onClick={() => loadEnquiries(pagination.page, true)}
              disabled={refreshing || loading}
            >
              <RefreshCw
                size={17}
                className={refreshing ? 'admin-refresh-spin' : ''}
              />
              Refresh
            </button>
          </section>

          <section className="admin-enquiry-summary">
            <div>
              <span className="admin-enquiry-summary-icon">
                <Inbox size={20} />
              </span>

              <div>
                <strong>
                  {loading ? '...' : pagination.total.toLocaleString('en-IN')}
                </strong>
                <span>Total matching enquiries</span>
              </div>
            </div>

            <span className="admin-enquiry-summary-note">
              Latest records appear first
            </span>
          </section>

          <section className="admin-enquiry-panel">
            <div className="admin-enquiry-toolbar">
              <form
                className="admin-enquiry-search"
                onSubmit={handleSearchSubmit}
              >
                <Search size={18} />

                <input
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search hotel, email or phone..."
                  aria-label="Search enquiries"
                />

                {searchInput && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setSearchInput('');
                      setSearch('');
                    }}
                  >
                    <X size={16} />
                  </button>
                )}
              </form>

              <div className="admin-enquiry-filters">
                <label>
                  <Filter size={15} />
                  <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                    aria-label="Filter by status"
                  >
                    {STATUS_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>

                <select
                  value={type}
                  onChange={(event) => setType(event.target.value)}
                  aria-label="Filter by enquiry type"
                >
                  {TYPE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <div className="admin-dashboard-error" role="alert">
                <AlertCircle size={18} />
                <span>{error}</span>
                <button
                  type="button"
                  onClick={() => loadEnquiries(pagination.page, true)}
                >
                  Retry
                </button>
              </div>
            )}

            <div className="admin-enquiry-table-wrap">
              <table className="admin-enquiry-table">
                <thead>
                  <tr>
                    <th>Hotel / Customer</th>
                    <th>Contact details</th>
                    <th>Enquiry type</th>
                    <th>Received</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="6" className="admin-enquiry-table-message">
                        Loading enquiries...
                      </td>
                    </tr>
                  ) : enquiries.length === 0 ? (
                    <tr>
                      <td colSpan="6">
                        <div className="admin-enquiry-empty">
                          <Inbox size={27} />
                          <strong>No enquiries found</strong>
                          <span>
                            Try changing your search or filters.
                          </span>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    enquiries.map((enquiry) => (
                      <tr key={enquiry._id}>
                        <td>
                          <div className="admin-enquiry-hotel-cell">
                            <span className="admin-enquiry-hotel-icon">
                              <Building2 size={17} />
                            </span>

                            <div>
                              <strong>{enquiry.hotelName || 'Unnamed hotel'}</strong>
                              <span>
                                ID: {String(enquiry._id).slice(-8).toUpperCase()}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td>
                          <div className="admin-enquiry-contact-cell">
                            <span>{enquiry.email || '—'}</span>
                            <span>{enquiry.phone || '—'}</span>
                          </div>
                        </td>

                        <td>{enquiry.type || '—'}</td>

                        <td>{formatDate(enquiry.createdAt)}</td>

                        <td>
                          <StatusBadge status={enquiry.status} />
                        </td>

                        <td>
                          <button
                            type="button"
                            className="admin-enquiry-view-button"
                            onClick={() => openDetails(enquiry._id)}
                          >
                            <Eye size={16} />
                            View
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="admin-enquiry-pagination">
              <span>
                Showing {firstRecord}–{lastRecord} of {pagination.total}
              </span>

              <div>
                <button
                  type="button"
                  aria-label="Previous page"
                  disabled={loading || pagination.page <= 1}
                  onClick={() => loadEnquiries(pagination.page - 1)}
                >
                  <ChevronLeft size={17} />
                </button>

                <span>
                  Page {pagination.page} of {Math.max(1, pagination.totalPages)}
                </span>

                <button
                  type="button"
                  aria-label="Next page"
                  disabled={
                    loading ||
                    pagination.totalPages === 0 ||
                    pagination.page >= pagination.totalPages
                  }
                  onClick={() => loadEnquiries(pagination.page + 1)}
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {(detailLoading || selectedEnquiry) && (
        <div
          className="admin-detail-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDetails();
          }}
        >
          <section
            className="admin-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-detail-title"
          >
            {detailLoading ? (
              <div className="admin-detail-loading">
                <RefreshCw size={23} className="admin-refresh-spin" />
                Loading enquiry details...
              </div>
            ) : (
              <>
                <header className="admin-detail-header">
                  <div>
                    <span className="admin-dashboard-eyebrow">
                      ENQUIRY DETAILS
                    </span>
                    <h2 id="admin-detail-title">
                      {selectedEnquiry.hotelName || 'Hotel enquiry'}
                    </h2>
                  </div>

                  <button
                    type="button"
                    className="admin-detail-close"
                    aria-label="Close details"
                    onClick={closeDetails}
                    disabled={actionLoading}
                  >
                    <X size={20} />
                  </button>
                </header>

                <div className="admin-detail-body">
                  <div className="admin-detail-status-row">
                    <StatusBadge status={selectedEnquiry.status} />

                    <span>
                      Received {formatDate(selectedEnquiry.createdAt, true)}
                    </span>
                  </div>

                  <div className="admin-detail-grid">
                    <div className="admin-detail-field">
                      <span><Building2 size={16} /> Hotel name</span>
                      <strong>{selectedEnquiry.hotelName || '—'}</strong>
                    </div>

                    <div className="admin-detail-field">
                      <span><FileText size={16} /> Enquiry type</span>
                      <strong>{selectedEnquiry.type || '—'}</strong>
                    </div>

                    <div className="admin-detail-field">
                      <span><Mail size={16} /> Email address</span>
                      <strong>{selectedEnquiry.email || '—'}</strong>
                    </div>

                    <div className="admin-detail-field">
                      <span><Phone size={16} /> Phone number</span>
                      <strong>{selectedEnquiry.phone || '—'}</strong>
                    </div>

                    <div className="admin-detail-field">
                      <span><CalendarDays size={16} /> Email verified</span>
                      <strong>
                        {selectedEnquiry.emailVerifiedAt
                          ? formatDate(selectedEnquiry.emailVerifiedAt, true)
                          : 'Not verified'}
                      </strong>
                    </div>

                    <div className="admin-detail-field">
                      <span><CalendarDays size={16} /> Last updated</span>
                      <strong>{formatDate(selectedEnquiry.updatedAt, true)}</strong>
                    </div>
                  </div>

                  <div className="admin-detail-message">
                    <span>Customer message</span>
                    <p>{selectedEnquiry.message || 'No message provided.'}</p>
                  </div>

                  {selectedEnquiry.rejectionReason && (
                    <div className="admin-detail-rejection">
                      <strong>Rejection reason</strong>
                      <p>{selectedEnquiry.rejectionReason}</p>
                    </div>
                  )}

                  {actionSuccess && (
                    <div className="admin-detail-success" role="status">
                      <CheckCircle2 size={17} />
                      {actionSuccess}
                    </div>
                  )}

                  {actionError && (
                    <div className="admin-detail-error" role="alert">
                      <AlertCircle size={17} />
                      {actionError}
                    </div>
                  )}

                  {action === 'reject' && (
                    <div className="admin-rejection-form">
                      <label htmlFor="admin-rejection-reason">
                        Rejection reason
                      </label>

                      <textarea
                        id="admin-rejection-reason"
                        value={rejectionReason}
                        onChange={(event) => setRejectionReason(event.target.value)}
                        placeholder="Explain why this enquiry is being rejected..."
                        maxLength={1000}
                        rows={4}
                      />

                      <span>{rejectionReason.length}/1000 characters</span>
                    </div>
                  )}
                </div>

                <footer className="admin-detail-footer">
                  {canDecide && !actionSuccess && (
                    <>
                      <button
                        type="button"
                        className="admin-decision-reject"
                        disabled={actionLoading}
                        onClick={() => {
                          setAction('reject');
                          setActionError('');
                        }}
                      >
                        <XCircle size={17} />
                        Reject
                      </button>

                      {action === 'reject' ? (
                        <button
                          type="button"
                          className="admin-decision-confirm-reject"
                          disabled={actionLoading}
                          onClick={submitDecision}
                        >
                          {actionLoading ? 'Submitting...' : 'Confirm rejection'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="admin-decision-approve"
                          disabled={actionLoading}
                          onClick={() => {
                            setAction('approve');
                            setActionError('');
                            setActionSuccess('');
                            // Approval is submitted immediately.
                            setActionLoading(true);
                            adminApi(
                              `/api/admin/enquiries/${selectedEnquiry._id}/approve`,
                              { method: 'PATCH' }
                            )
                              .then(async (response) => {
                                if (response.enquiry) {
                                  setSelectedEnquiry(response.enquiry);
                                }
                                setActionSuccess(
                                  response.message || 'Enquiry approved successfully.'
                                );
                                setAction('');
                                await loadEnquiries(pagination.page, true);
                              })
                              .catch((err) => {
                                setActionError(
                                  err.message || 'Unable to approve enquiry.'
                                );
                              })
                              .finally(() => setActionLoading(false));
                          }}
                        >
                          <CheckCircle2 size={17} />
                          {actionLoading ? 'Approving...' : 'Approve enquiry'}
                        </button>
                      )}
                    </>
                  )}

                  {!canDecide && (
                    <span className="admin-detail-readonly">
                      {selectedEnquiry.status === 'pending_verification'
                        ? 'Customer email verification is still pending.'
                        : 'This enquiry is not awaiting an approval decision.'}
                    </span>
                  )}

                  <button
                    type="button"
                    className="admin-detail-done"
                    onClick={closeDetails}
                    disabled={actionLoading}
                  >
                    Close
                  </button>
                </footer>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
}