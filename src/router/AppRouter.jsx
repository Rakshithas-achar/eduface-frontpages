import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import AdminLayout from '../layouts/AdminLayout';
import SecurityLayout from '../layouts/SecurityLayout';
import FacultyLayout from '../layouts/FacultyLayout';

// Public Pages
import LandingPage from '../pages/landing/LandingPage';
import LoginPage from '../pages/auth/LoginPage';
import SignupPage from '../pages/auth/SignupPage';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageStudents from '../pages/admin/ManageStudents';
import AttendanceReports from '../pages/admin/AttendanceReports';
import UnknownVisitors from '../pages/admin/UnknownVisitors';
import SystemSettings from '../pages/admin/SystemSettings';

// Security Pages
import SecurityDashboard from '../pages/security/SecurityDashboard';
import LiveCamera from '../pages/security/LiveCamera';
import UnknownQueue from '../pages/security/UnknownQueue';
import DoorControls from '../pages/security/DoorControls';
import ActivityLogs from '../pages/security/ActivityLogs';

// Faculty Pages
import FacultyDashboard from '../pages/faculty/FacultyDashboard';
import AttendanceViewer from '../pages/faculty/AttendanceViewer';
import Analytics from '../pages/faculty/Analytics';
import Reports from '../pages/faculty/Reports';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const token = localStorage.getItem('token');

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to appropriate dashboard based on user role
    if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    if (user.role === 'security') return <Navigate to="/security/dashboard" replace />;
    if (user.role === 'faculty') return <Navigate to="/faculty/dashboard" replace />;
    return <Navigate to="/login" replace />;
  }

  return children;
};

const AppRouter = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="students" element={<ManageStudents />} />
        <Route path="reports" element={<AttendanceReports />} />
        <Route path="unknown" element={<UnknownVisitors />} />
        <Route path="settings" element={<SystemSettings />} />
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
      </Route>

      {/* Security Routes */}
      <Route
        path="/security"
        element={
          <ProtectedRoute allowedRoles={['security']}>
            <SecurityLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<SecurityDashboard />} />
        <Route path="live" element={<LiveCamera />} />
        <Route path="unknown" element={<UnknownQueue />} />
        <Route path="controls" element={<DoorControls />} />
        <Route path="logs" element={<ActivityLogs />} />
        <Route index element={<Navigate to="/security/dashboard" replace />} />
      </Route>

      {/* Faculty Routes */}
      <Route
        path="/faculty"
        element={
          <ProtectedRoute allowedRoles={['faculty']}>
            <FacultyLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<FacultyDashboard />} />
        <Route path="attendance" element={<AttendanceViewer />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="reports" element={<Reports />} />
        <Route index element={<Navigate to="/faculty/dashboard" replace />} />
      </Route>

      {/* 404 - Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRouter;
