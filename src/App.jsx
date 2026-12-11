
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import OwnerDashboard from "./owner/OwnerDashboard";
import TenantDashboard from "./tenant/TenantDashboard";

import { useAuth } from "./context/AuthContext";

function ProtectedRoute({ children, role }) {
  const { currentUser, authLoading } = useAuth();

  if (authLoading) return <div>Loading...</div>;

  if (!currentUser?.role) {
    return <Navigate to="/" replace />;
  }

  if (currentUser.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  const { currentUser, authLoading } = useAuth();

  if (authLoading) return <div>Loading...</div>;

  return (
    <BrowserRouter basename="/RentEasy-project">
      <Routes>
        <Route
          path="/"
          element={
            currentUser?.role === "owner" ? (
              <Navigate to="/owner-dashboard" replace />
            ) : currentUser?.role === "tenant" ? (
              <Navigate to="/tenant-dashboard" replace />
            ) : (
              <Login />
            )
          }
        />

        <Route path="/register" element={<Register />} />

        <Route
          path="/owner-dashboard"
          element={
            <ProtectedRoute role="owner">
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tenant-dashboard"
          element={
            <ProtectedRoute role="tenant">
              <TenantDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
