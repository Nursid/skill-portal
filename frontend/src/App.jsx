import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProtectedRoute from "@/route/ProtectedRoute";

import { useAuth } from "@/context/AuthContext";
import LoginPage from "@/components/LoginPage";
import Layout from "@/components/shared/Layout";
import UserDashboard from "@/components/user/UserDashboard";
import AdminDashboard from "@/components/admin/AdminDashboard";

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          
          {/* Login Page */}
          <Route path="/login" element={<LoginPage />} />

          {/* User Dashboard Route */}
          <Route
            path="/user"
            element={
              <ProtectedRoute role="user">
                <UserDashboard />
              </ProtectedRoute>
            }
          />

          {/* Admin Dashboard Route */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Default redirect */}
          <Route path="*" element={<LoginPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}
