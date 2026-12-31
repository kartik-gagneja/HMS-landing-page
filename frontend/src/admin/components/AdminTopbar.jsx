import { Bell, Menu } from 'lucide-react';

export default function AdminTopbar({ title, admin, onMenuClick }) {
  return (
    <header className="admin-topbar">
      <div className="admin-topbar-left">
        <button
          className="admin-mobile-menu"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={21} />
        </button>

        <div>
          <h1>{title}</h1>
          <p>Welcome to your administration workspace.</p>
        </div>
      </div>

      <div className="admin-topbar-right">
        <button
          type="button"
          className="admin-notification-button"
          aria-label="Notifications"
        >
          <Bell size={19} />
        </button>

        <div className="admin-profile">
          <div className="admin-profile-avatar">
            {(admin?.name || 'Admin').charAt(0).toUpperCase()}
          </div>

          <div className="admin-profile-info">
            <strong>{admin?.name || 'Administrator'}</strong>
            <span>{admin?.email || 'Admin account'}</span>
          </div>
        </div>
      </div>
    </header>
  );
}