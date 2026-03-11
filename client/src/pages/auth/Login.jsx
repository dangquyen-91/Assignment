import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BentoCard } from '../../components/ui/bento-card';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/perfumes');
      return;
    }

    const registerSuccess = sessionStorage.getItem('registerSuccess');
    if (registerSuccess) {
      setSuccess(registerSuccess);
      sessionStorage.removeItem('registerSuccess');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/perfumes');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-champagne pt-24 pb-20 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/10 rounded-full blur-2xl"></div>
      <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-plum/20 rounded-full blur-xl"></div>
      <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-mocha/10 rounded-full blur-lg"></div>

      {/* Floating circles */}
      <svg className="absolute top-20 left-10 w-16 h-16 opacity-20 animate-bento-float" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="35" stroke="currentColor" strokeWidth="2" strokeDasharray="8 6" className="text-plum" />
      </svg>
      <svg className="absolute bottom-20 right-10 w-10 h-10 opacity-30" viewBox="0 0 50 50" fill="none">
        <ellipse cx="25" cy="25" rx="18" ry="12" stroke="currentColor" strokeWidth="2" className="text-gold" transform="rotate(-20 25 25)" />
      </svg>

      <div className="w-full max-w-md relative z-10">
        <BentoCard variant="default" padding="lg" hover={false} className="shadow-bento-hover rounded-bento-lg animate-bounce-in">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-bento flex items-center justify-center mx-auto mb-4 shadow-lg animate-scale-in icon-bounce" style={{ background: 'linear-gradient(135deg, #A47764, #5D3A4D)' }}>
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h2 className="text-2xl font-heading font-bold" style={{ color: '#3D2C24' }}>Welcome Back</h2>
            <p className="mt-1" style={{ color: '#7A6B63' }}>Sign in to your account</p>
          </div>

          {/* Success Message */}
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {success}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: '#3D2C24' }}>
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)', backgroundColor: '#F7F3EE' }}
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2" style={{ color: '#3D2C24' }}>
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)', backgroundColor: '#F7F3EE' }}
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 text-white rounded-xl font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 btn-press ripple"
              style={{ background: 'linear-gradient(135deg, #A47764, #5D3A4D)' }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center mt-6" style={{ color: '#7A6B63' }}>
            Don't have an account?{' '}
            <Link to="/register" className="font-medium transition-colors" style={{ color: '#D4AF37' }}>
              Register
            </Link>
          </p>
        </BentoCard>
      </div>
    </div>
  );
};

export default Login;
