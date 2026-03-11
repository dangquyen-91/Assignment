import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { memberAPI } from '../../api/axios';
import { BentoCard, BentoCardTitle } from '../../components/ui/bento-card';
import { BentoGrid } from '../../components/ui/bento-grid';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [myComments, setMyComments] = useState([]);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchProfile = async () => {
    try {
      const response = await memberAPI.getProfile();
      setProfile(response.data.data.member);
      setMyComments(response.data.data.myComments || []);
      setFormData(response.data.data.member);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await memberAPI.updateProfile({
        name: formData.name,
        YOB: parseInt(formData.YOB),
        gender: formData.gender
      });
      setSuccess('Profile updated successfully');
      setEditing(false);
      fetchProfile();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    }
  };

  const renderStars = (rating) => (
    <div className="flex gap-0.5">
      {[1, 2, 3].map((star) => (
        <svg
          key={star}
          className="w-4 h-4"
          fill="currentColor"
          viewBox="0 0 20 20"
          style={{ color: star <= rating ? '#D4AF37' : 'rgba(61,44,36,0.2)' }}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 bg-champagne min-h-screen pt-24">
        <div className="w-12 h-12 border-4 border-mocha/20 border-t-mocha rounded-full animate-spin" />
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 pt-24">
        <BentoCard variant="outline" className="border-red-200 bg-red-50">
          <div className="flex items-center gap-3 text-red-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        </BentoCard>
      </div>
    );
  }

  return (
    <div className="bg-champagne min-h-screen py-8 pt-24">
      <div className="max-w-4xl mx-auto px-4 space-y-8">
        {/* Profile Card */}
        <BentoCard variant="default" padding="none" hover={false} className="overflow-hidden rounded-bento-lg animate-fade-in-up">
          {/* Header */}
          <div className="px-8 py-8 rounded-t-bento-lg" style={{ background: 'linear-gradient(to right, #5D3A4D, #A47764)' }}>
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-bento flex items-center justify-center shadow-lg animate-scale-in" style={{ backgroundColor: 'rgba(212,175,55,0.3)' }}>
                <span className="text-3xl font-bold text-white">
                  {profile?.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              </div>
              <div className="text-white">
                <h1 className="text-2xl font-heading font-bold">{profile?.name}</h1>
                <p className="opacity-80">{profile?.email}</p>
                <span
                  className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold"
                  style={profile?.isAdmin
                    ? { backgroundColor: '#D4AF37', color: '#3D2C24' }
                    : { backgroundColor: 'rgba(255,255,255,0.2)', color: '#FFFFFF' }
                  }
                >
                  {profile?.isAdmin ? 'Administrator' : 'Member'}
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {success}
              </div>
            )}

            {editing ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#3D2C24' }}>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 transition-all" style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)', backgroundColor: '#F7F3EE' }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#3D2C24' }}>Email</label>
                  <input
                    type="email"
                    value={profile?.email || ''}
                    disabled
                    className="w-full px-4 py-3 border rounded-xl cursor-not-allowed"
                    style={{ borderColor: 'rgba(61,44,36,0.1)', backgroundColor: 'rgba(61,44,36,0.05)', color: '#7A6B63' }}
                  />
                  <p className="text-sm mt-1" style={{ color: '#7A6B63' }}>Email cannot be changed</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#3D2C24' }}>Year of Birth</label>
                    <input
                      type="number"
                      name="YOB"
                      value={formData.YOB || ''}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 transition-all" style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)', backgroundColor: '#F7F3EE' }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#3D2C24' }}>Gender</label>
                    <select
                      name="gender"
                      value={formData.gender?.toString() || 'true'}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 transition-all" style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)', backgroundColor: '#F7F3EE' }}
                    >
                      <option value="true">Male</option>
                      <option value="false">Female</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                    style={{ background: 'linear-gradient(135deg, #A47764, #5D3A4D)' }}
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="px-6 py-3 rounded-xl font-semibold transition-colors"
                    style={{ backgroundColor: 'rgba(61,44,36,0.1)', color: '#3D2C24' }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <BentoGrid columns={2} gap="md" rowHeight="auto">
                  <BentoCard variant="gradient" padding="md" hover={false} className="animate-fade-in-up stagger-1 hover-lift">
                    <p className="text-sm" style={{ color: '#7A6B63' }}>Year of Birth</p>
                    <p className="text-xl font-semibold mt-1" style={{ color: '#3D2C24' }}>{profile?.YOB}</p>
                  </BentoCard>
                  <BentoCard variant="gradient" padding="md" hover={false} className="animate-fade-in-up stagger-2 hover-lift">
                    <p className="text-sm" style={{ color: '#7A6B63' }}>Gender</p>
                    <p className="text-xl font-semibold mt-1" style={{ color: '#3D2C24' }}>{profile?.gender ? 'Male' : 'Female'}</p>
                  </BentoCard>
                </BentoGrid>

                <div className="flex gap-4">
                  <button
                    onClick={() => setEditing(true)}
                    className="px-6 py-3 text-white rounded-xl font-semibold hover:shadow-lg transition-all btn-press ripple"
                    style={{ background: 'linear-gradient(135deg, #A47764, #5D3A4D)' }}
                  >
                    Edit Profile
                  </button>
                  <Link
                    to="/change-password"
                    className="px-6 py-3 rounded-xl font-semibold transition-colors"
                    style={{ backgroundColor: '#D4AF37', color: '#3D2C24' }}
                  >
                    Change Password
                  </Link>
                </div>
              </div>
            )}
          </div>
        </BentoCard>

        {/* My Comments */}
        {myComments.length > 0 && (
          <BentoCard variant="default" padding="lg" hover={false} className="rounded-bento-lg animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <BentoCardTitle className="mb-6">My Reviews ({myComments.length})</BentoCardTitle>
            <div className="space-y-4">
              {myComments.map((item, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-bento transition-colors" style={{ backgroundColor: '#F7F3EE' }}>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <Link
                        to={`/perfumes/${item.perfume._id}`}
                        className="font-semibold transition-colors"
                        style={{ color: '#3D2C24' }}
                      >
                        {item.perfume.perfumeName}
                      </Link>
                      {renderStars(item.comment.rating)}
                    </div>
                    <p style={{ color: '#7A6B63' }}>{item.comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>
        )}
      </div>
    </div>
  );
};

export default Profile;
