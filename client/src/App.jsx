import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import BentoHeader from './components/BentoHeader';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import BentoAdminLayout from './components/BentoAdminLayout';

// Pages
import Home from './pages/Home';

// Auth pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Perfume pages
import PerfumeList from './pages/perfume/PerfumeList';
import PerfumeDetail from './pages/perfume/PerfumeDetail';

// Member pages
import Profile from './pages/member/Profile';
import ChangePassword from './pages/member/ChangePassword';

// Admin pages
import Dashboard from './pages/admin/Dashboard';
import Brands from './pages/admin/Brands';
import BrandForm from './pages/admin/BrandForm';
import Perfumes from './pages/admin/Perfumes';
import PerfumeForm from './pages/admin/PerfumeForm';
import Members from './pages/admin/Members';

// Layout wrapper to conditionally show Header/Footer
const Layout = ({ children }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return children;
  }

  return (
    <div className="min-h-screen flex flex-col bg-champagne">
      <BentoHeader />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/perfumes" element={<PerfumeList />} />
            <Route path="/perfumes/:id" element={<PerfumeDetail />} />

            {/* Protected routes - authenticated users */}
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
            <Route path="/change-password" element={
              <ProtectedRoute>
                <ChangePassword />
              </ProtectedRoute>
            } />

            {/* Admin routes - wrapped with BentoAdminLayout */}
            <Route path="/admin" element={
              <ProtectedRoute adminOnly>
                <BentoAdminLayout><Dashboard /></BentoAdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/brands" element={
              <ProtectedRoute adminOnly>
                <BentoAdminLayout><Brands /></BentoAdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/brands/new" element={
              <ProtectedRoute adminOnly>
                <BentoAdminLayout><BrandForm /></BentoAdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/brands/:id/edit" element={
              <ProtectedRoute adminOnly>
                <BentoAdminLayout><BrandForm /></BentoAdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/perfumes" element={
              <ProtectedRoute adminOnly>
                <BentoAdminLayout><Perfumes /></BentoAdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/perfumes/new" element={
              <ProtectedRoute adminOnly>
                <BentoAdminLayout><PerfumeForm /></BentoAdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/perfumes/:id/edit" element={
              <ProtectedRoute adminOnly>
                <BentoAdminLayout><PerfumeForm /></BentoAdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/members" element={
              <ProtectedRoute adminOnly>
                <BentoAdminLayout><Members /></BentoAdminLayout>
              </ProtectedRoute>
            } />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
