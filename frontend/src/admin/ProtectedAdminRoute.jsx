import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

import { adminApi } from './api';

export default function ProtectedAdminRoute() {
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    let active = true;

    async function verifyAdmin() {
      const token = localStorage.getItem('staymatrix_admin_token');

      if (!token) {
        setStatus('unauthorized');
        return;
      }

      try {
        await adminApi('/api/admin/auth/me');

        if (active) {
          setStatus('authorized');
        }
      } catch {
        localStorage.removeItem('staymatrix_admin_token');

        if (active) {
          setStatus('unauthorized');
        }
      }
    }

    verifyAdmin();

    return () => {
      active = false;
    };
  }, []);

  if (status === 'checking') {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        Verifying admin access...
      </div>
    );
  }

  if (status === 'unauthorized') {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}