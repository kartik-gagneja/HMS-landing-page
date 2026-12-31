import {
  LayoutDashboard,
  Inbox,
  Settings,
  LogOut,
  Building2,
} from 'lucide-react';

export default function AdminSidebar({ active = 'dashboard', onLogout }) {
  const navigation = [
    {
      label: 'Overview',
      icon: LayoutDashboard,
      path: '/admin/dashboard',
      id: 'dashboard',
    },
    {
      label: 'Enquiries',
      icon: Inbox,
      path: '/admin/enquiries',
      id: 'enquiries',
    },
    {
      label: 'Settings',
      icon: Settings,
      path: '/admin/settings',
      id: 'settings',
    },
  ];

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-brand">
        <div className="admin-brand-mark">S</div>
        <span>StayMatrix</span>
      </div>

      <div className="admin-sidebar-label">WORKSPACE</div>

      <nav className="admin-sidebar-nav">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.id}
              href={item.path}
              className={`admin-nav-item ${
                active === item.id ? 'active' : ''
              }`}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="admin-sidebar-bottom">
        <div className="admin-sidebar-support">
          <Building2 size={19} />
          <div>
            <strong>StayMatrix Admin</strong>
            <span>Management Portal</span>
          </div>
        </div>

        <button className="admin-sidebar-logout" onClick={onLogout}>
          <LogOut size={18} />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}