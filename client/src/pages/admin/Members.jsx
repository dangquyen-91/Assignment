import { useState, useEffect } from 'react';
import { adminAPI } from '../../api/axios';
import { BentoCard } from '../../components/ui/bento-card';

const Members = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await adminAPI.getAllMembers();
        setMembers(response.data.data || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch members');
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #5D3A4D, #A47764)' }}>
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-heading font-bold" style={{ color: '#3D2C24' }}>Members</h1>
            <p className="text-sm" style={{ color: '#7A6B63' }}>{members.length} registered users</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <BentoCard variant="default" padding="none" hover={false}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ backgroundColor: '#F7F3EE', borderBottom: '1px solid rgba(61,44,36,0.1)' }}>
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#3D2C24' }}>Member</th>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#3D2C24' }}>Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#3D2C24' }}>Year of Birth</th>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#3D2C24' }}>Gender</th>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#3D2C24' }}>Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cocoa/5">
              {members.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-cocoa-light">
                    <svg className="w-12 h-12 mx-auto mb-3 text-cocoa/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    No members found
                  </td>
                </tr>
              ) : (
                members.map((member) => (
                  <tr key={member._id} className="hover:bg-champagne/50 transition-colors" style={{ backgroundColor: 'transparent' }}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #D4AF37, #A47764)' }}>
                          <span className="text-white font-semibold">
                            {member.name?.charAt(0)?.toUpperCase() || 'U'}
                          </span>
                        </div>
                        <span className="font-medium" style={{ color: '#3D2C24' }}>{member.name || member.membername}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4" style={{ color: '#5D4A42' }}>{member.email}</td>
                    <td className="px-6 py-4" style={{ color: '#5D4A42' }}>{member.YOB}</td>
                    <td className="px-6 py-4" style={{ color: '#5D4A42' }}>{member.gender ? 'Male' : 'Female'}</td>
                    <td className="px-6 py-4">
                      <span
                        className="px-3 py-1.5 rounded-full text-xs font-semibold"
                        style={member.isAdmin
                          ? { backgroundColor: '#D4AF37', color: '#3D2C24' }
                          : { backgroundColor: 'rgba(61,44,36,0.1)', color: '#3D2C24' }
                        }
                      >
                        {member.isAdmin ? 'Admin' : 'Member'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </BentoCard>

      {/* Info */}
      <BentoCard variant="gradient" padding="md" hover={false}>
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(93,58,77,0.2)' }}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#5D3A4D' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-sm" style={{ color: '#3D2C24' }}>
            <strong>Note:</strong> Admins can only view member information. Members can only edit their own profile.
          </p>
        </div>
      </BentoCard>
    </div>
  );
};

export default Members;
