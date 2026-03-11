import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../api/axios';
import { BentoGrid } from '../../components/ui/bento-grid';
import { BentoCard, BentoCardTitle, BentoCardDescription } from '../../components/ui/bento-card';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await adminAPI.getDashboard();
        setStats(response.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-12 h-12 border-4 border-mocha/20 border-t-mocha rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <BentoCard variant="outline" className="border-red-200 bg-red-50">
        <div className="flex items-center gap-3 text-red-600">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      </BentoCard>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold" style={{ color: '#3D2C24' }}>Dashboard</h1>
        <p className="mt-1" style={{ color: '#7A6B63' }}>Welcome back! Here's what's happening with your store.</p>
      </div>

      {/* Stats Bento Grid */}
      <BentoGrid columns={4} gap="md" rowHeight="md">
        {/* Perfumes Card */}
        <BentoCard variant="gradient" className="group animate-fade-in-up stagger-1 hover-lift">
          <div className="h-full flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-plum/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-plum" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full font-medium">
                +12%
              </span>
            </div>
            <div>
              <p className="text-4xl font-bold" style={{ color: '#3D2C24' }}>{stats?.perfumeCount || 0}</p>
              <p className="text-sm mt-1" style={{ color: '#7A6B63' }}>Total Perfumes</p>
            </div>
            <Link
              to="/admin/perfumes"
              className="flex items-center gap-1 text-sm font-medium group-hover:gap-2 transition-all"
              style={{ color: '#A47764' }}
            >
              Manage
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </BentoCard>

        {/* Brands Card */}
        <BentoCard variant="gradient" className="group animate-fade-in-up stagger-2 hover-lift">
          <div className="h-full flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full font-medium">
                +5%
              </span>
            </div>
            <div>
              <p className="text-4xl font-bold" style={{ color: '#3D2C24' }}>{stats?.brandCount || 0}</p>
              <p className="text-sm mt-1" style={{ color: '#7A6B63' }}>Total Brands</p>
            </div>
            <Link
              to="/admin/brands"
              className="flex items-center gap-1 text-sm font-medium group-hover:gap-2 transition-all"
              style={{ color: '#A47764' }}
            >
              Manage
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </BentoCard>

        {/* Members Card */}
        <BentoCard variant="gradient" className="group animate-fade-in-up stagger-3 hover-lift">
          <div className="h-full flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-mocha/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-mocha" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <span className="text-xs text-purple-600 bg-purple-100 px-2 py-1 rounded-full font-medium">
                +8%
              </span>
            </div>
            <div>
              <p className="text-4xl font-bold" style={{ color: '#3D2C24' }}>{stats?.memberCount || 0}</p>
              <p className="text-sm mt-1" style={{ color: '#7A6B63' }}>Total Members</p>
            </div>
            <Link
              to="/admin/members"
              className="flex items-center gap-1 text-sm font-medium group-hover:gap-2 transition-all"
              style={{ color: '#A47764' }}
            >
              View All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </BentoCard>

        {/* Activity Chart Card - 1x2 */}
        <BentoCard size="1x2" variant="plum" hover={false} className="animate-fade-in-up stagger-4">
          <div className="h-full flex flex-col">
            <BentoCardTitle className="text-white mb-2">Activity</BentoCardTitle>
            <BentoCardDescription className="text-white/60 mb-4">Last 7 days</BentoCardDescription>

            {/* Simple Bar Chart */}
            <div className="flex-1 flex items-end gap-2 pb-4">
              {[65, 45, 80, 55, 90, 70, 85].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full bg-white/20 rounded-t-lg transition-all hover:bg-gold"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-white/40 text-xs">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </BentoCard>

        {/* Quick Actions Card - 2x1 */}
        <BentoCard size="2x1" variant="default" className="animate-fade-in-up stagger-5 hover-lift">
          <BentoCardTitle className="mb-4">Quick Actions</BentoCardTitle>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/admin/perfumes/new"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-colors text-sm"
              style={{ backgroundColor: '#5D3A4D', color: '#FFFFFF' }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Perfume
            </Link>
            <Link
              to="/admin/brands/new"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-colors text-sm"
              style={{ backgroundColor: '#D4AF37', color: '#3D2C24' }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Brand
            </Link>
            <Link
              to="/admin/members"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-colors text-sm"
              style={{ border: '2px solid #A47764', color: '#3D2C24' }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Manage Members
            </Link>
          </div>
        </BentoCard>

        {/* Recent Activity Card */}
        <BentoCard variant="outline" className="group animate-fade-in-up stagger-6 hover-lift">
          <div className="h-full flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center mb-3">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold" style={{ color: '#3D2C24' }}>Active</p>
              <p className="text-sm mt-1" style={{ color: '#7A6B63' }}>System Status</p>
            </div>
          </div>
        </BentoCard>
      </BentoGrid>

      {/* Recent Updates Section */}
      <BentoCard size="full" variant="default" padding="lg" className="animate-fade-in-up"  style={{ animationDelay: '0.7s' }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <BentoCardTitle>Recent Activity</BentoCardTitle>
            <BentoCardDescription>Latest updates from your store</BentoCardDescription>
          </div>
          <button className="text-sm text-mocha font-medium hover:text-plum transition-colors">
            View All
          </button>
        </div>

        <div className="space-y-4">
          {[
            { action: 'New perfume added', item: 'Midnight Rose', time: '2 hours ago', icon: '🌹' },
            { action: 'Brand updated', item: 'Chanel', time: '5 hours ago', icon: '✨' },
            { action: 'New member registered', item: 'john@example.com', time: '1 day ago', icon: '👤' },
          ].map((activity, i) => (
            <div key={i} className="flex items-center gap-4 p-4 bg-champagne/50 rounded-xl hover:bg-champagne transition-colors">
              <span className="text-2xl">{activity.icon}</span>
              <div className="flex-1">
                <p className="font-medium" style={{ color: '#3D2C24' }}>{activity.action}</p>
                <p className="text-sm" style={{ color: '#7A6B63' }}>{activity.item}</p>
              </div>
              <span className="text-xs" style={{ color: '#7A6B63' }}>{activity.time}</span>
            </div>
          ))}
        </div>
      </BentoCard>
    </div>
  );
};

export default Dashboard;
