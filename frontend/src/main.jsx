import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App';
import AdminApp from './admin/AdminApp';

import './styles/global.css';

const isAdminRoute = window.location.pathname.startsWith('/admin');

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {isAdminRoute ? (
      <BrowserRouter>
        <AdminApp />
      </BrowserRouter>
    ) : (
      <App />
    )}
  </React.StrictMode>,
);
