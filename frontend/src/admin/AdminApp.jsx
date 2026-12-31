
import { Routes, Route, Navigate } from 'react-router-dom';

import AdminLogin from './AdminLogin';
import AdminVerifyOtp from './AdminVerifyOtp';
import ProtectedAdminRoute from './ProtectedAdminRoute';
import Dashboard from './pages/Dashboard';
import Enquiries from './pages/Enquiries';

export default function AdminApp() {
  return (
    <Routes>
      <Route path="/admin" element={<Navigate to="/admin/login" replace />} />

      <Route path="/admin/login" element={<AdminLogin />} />

      <Route path="/admin/verify-otp" element={<AdminVerifyOtp />} />

      <Route element={<ProtectedAdminRoute />}>
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/enquiries" element={<Enquiries />} />
        <Route path="/admin/enquiries/:id" element={<Enquiries />} />
      </Route>

      <Route path="*" element={<Navigate to="/admin/login" replace />} />
    </Routes>
  );
}
