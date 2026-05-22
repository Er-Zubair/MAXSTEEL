import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { CMSLayout } from "../../components/layout/CMSLayout";
import CMSLogin from "./CMSLogin";
import CMSDashboard from "./CMSDashboard";
import CMSProducts from "./CMSProducts";
import CMSInquiries from "./CMSInquiries";
import CMSQuotes from "./CMSQuotes";
import CMSAITools from "./CMSAITools";
import { LoadingSpinner } from "../../components/ui/index";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Navigate to="/cms/login" replace />;
  return <CMSLayout>{children}</CMSLayout>;
}

export default function CMSRouter() {
  return (
    <Routes>
      <Route path="login" element={<CMSLogin />} />
      <Route path="" element={<ProtectedRoute><CMSDashboard /></ProtectedRoute>} />
      <Route path="products" element={<ProtectedRoute><CMSProducts /></ProtectedRoute>} />
      <Route path="inquiries" element={<ProtectedRoute><CMSInquiries /></ProtectedRoute>} />
      <Route path="quotes" element={<ProtectedRoute><CMSQuotes /></ProtectedRoute>} />
      <Route path="ai" element={<ProtectedRoute><CMSAITools /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/cms" replace />} />
    </Routes>
  );
}
