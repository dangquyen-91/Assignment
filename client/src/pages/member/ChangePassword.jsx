import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { memberAPI } from '../../api/axios';
import { BentoCard } from '../../components/ui/bento-card';

const ChangePassword = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.newPassword.length < 6) {
      setError('New password must be at least 6 characters');
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    if (formData.currentPassword === formData.newPassword) {
      setError('New password must be different from current password');
      return;
    }

    setLoading(true);
    try {
      await memberAPI.changePassword({
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword
      });
      setSuccess(true);
      setTimeout(() => {
        navigate('/profile');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-champagne pt-24 pb-20 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute -top-12 -left-12 w-32 h-32 bg-gold/10 rounded-full blur-2xl"></div>
      <div className="absolute -bottom-14 -right-14 w-36 h-36 bg-plum/20 rounded-full blur-xl"></div>
      <svg className="absolute top-24 right-12 w-12 h-12 opacity-20 animate-bento-float" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="35" stroke="currentColor" strokeWidth="2" strokeDasharray="8 6" className="text-plum" />
      </svg>

      <div className="w-full max-w-md relative z-10">
        <BentoCard variant="default" padding="lg" hover={false} className="shadow-bento-hover rounded-bento-lg animate-bounce-in">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-bento flex items-center justify-center mx-auto mb-4 shadow-lg animate-scale-in icon-bounce" style={{ background: 'linear-gradient(135deg, #5D3A4D, #A47764)' }}>
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-heading font-bold" style={{ color: '#3D2C24' }}>Change Password</h2>
            <p className="mt-1" style={{ color: '#7A6B63' }}>Update your account password</p>
          </div>

          {success ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#DCFCE7' }}>
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#16A34A' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: '#3D2C24' }}>Password Changed!</h3>
              <p style={{ color: '#7A6B63' }}>Redirecting to profile...</p>
            </div>
          ) : (
            <>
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
                  <label htmlFor="currentPassword" className="block text-sm font-medium mb-2" style={{ color: '#3D2C24' }}>
                    Current Password
                  </label>
                  <input
                    type="password"
                    id="currentPassword"
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                    style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)', backgroundColor: '#F7F3EE' }}
                    placeholder="Enter current password"
                  />
                </div>

                <div>
                  <label htmlFor="newPassword" className="block text-sm font-medium mb-2" style={{ color: '#3D2C24' }}>
                    New Password
                  </label>
                  <input
                    type="password"
                    id="newPassword"
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                    style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)', backgroundColor: '#F7F3EE' }}
                    placeholder="Enter new password (min 6 characters)"
                  />
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2" style={{ color: '#3D2C24' }}>
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                    style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)', backgroundColor: '#F7F3EE' }}
                    placeholder="Confirm new password"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-3.5 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed btn-press ripple"
                    style={{ background: 'linear-gradient(135deg, #A47764, #5D3A4D)' }}
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Changing...
                      </span>
                    ) : (
                      'Change Password'
                    )}
                  </button>
                  <Link
                    to="/profile"
                    className="flex-1 py-3.5 bg-cocoa/10 text-cocoa rounded-xl font-semibold hover:bg-cocoa/20 transition-colors text-center"
                  >
                    Cancel
                  </Link>
                </div>
              </form>
            </>
          )}
        </BentoCard>
      </div>
    </div>
  );
};

export default ChangePassword;
