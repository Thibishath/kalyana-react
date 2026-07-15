import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./styles/globals.css";
import ErrorBoundary   from "./components/ErrorBoundary";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar          from "./components/Navbar";
import PageTransition  from "./components/PageTransition";
import HomePage        from "./pages/HomePage";
import HallDetailPage  from "./pages/HallDetailPage";
import DashboardPage   from "./pages/DashboardPage";
import BookingPage     from "./pages/BookingPage";
import CategoriesPage  from "./pages/CategoriesPage";
import HallsPage       from "./pages/HallsPage";

function ProtectedRoute({ children }) {
  const { isLoggedIn, loading } = useAuth();
  if (loading) return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--cream)" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2.5rem", color: "var(--gold)", marginBottom: "0.5rem" }}>Kalyana</div>
        <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", letterSpacing: "0.1em" }}>Loading...</div>
      </div>
    </div>
  );
  return isLoggedIn ? children : <Navigate to="/" replace />;
}

function AnimatedRoutes() {
  return (
    <PageTransition>
      <Routes>
        <Route path="/"                   element={<HomePage />} />
        <Route path="/halls"              element={<HallsPage />} />
        <Route path="/halls/:slug"        element={<HallDetailPage />} />
        <Route path="/booking/:slug"      element={<BookingPage />} />
        <Route path="/categories"         element={<CategoriesPage />} />
        <Route path="/dashboard"          element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="*"                   element={<Navigate to="/" replace />} />
      </Routes>
    </PageTransition>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <Navbar />
          <AnimatedRoutes />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
