import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { AuthProvider, useAuth } from "./hooks/useAuth";
import AppointmentForm from "./pages/AppointmentForm";
import Appointments from "./pages/Appointments";
import Dashboard from "./pages/Dashboard";
import Inquiries from "./pages/Inquiries";
import InquiryForm from "./pages/InquiryForm";
import Login from "./pages/Login";
import Records from "./pages/Records";
import Settings from "./pages/Settings";
import VisitorDetail from "./pages/VisitorDetail";
import VisitorForm from "./pages/VisitorForm";
import Visitors from "./pages/Visitors";

const Protected = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <AppLayout /> : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Protected />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/visitors" element={<Visitors />} />
          <Route path="/visitors/new" element={<VisitorForm />} />
          <Route path="/visitors/:id" element={<VisitorDetail />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/appointments/new" element={<AppointmentForm />} />
          <Route path="/inquiries" element={<Inquiries />} />
          <Route path="/inquiries/new" element={<InquiryForm />} />
          <Route path="/records" element={<Records />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider>
  );
}
