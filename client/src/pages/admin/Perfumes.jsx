import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../api/axios';
import { BentoCard } from '../../components/ui/bento-card';

const Perfumes = () => {
  const [perfumes, setPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteModal, setDeleteModal] = useState(null);
  const [actionError, setActionError] = useState('');

  const fetchPerfumes = async () => {
    try {
      const response = await adminAPI.getAllPerfumes();
      setPerfumes(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch perfumes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPerfumes();
  }, []);

  const handleDelete = async (id) => {
    setActionError('');
    try {
      await adminAPI.deletePerfume(id);
      setDeleteModal(null);
      fetchPerfumes();
    } catch (err) {
      setActionError(err.response?.data?.message || 'Failed to delete perfume');
      setDeleteModal(null);
    }
  };

  const getConcentrationStyle = (concentration) => {
    switch (concentration?.toLowerCase()) {
      case 'extrait':
        return { background: 'linear-gradient(135deg, #D4AF37, #E8C95F)', color: '#3D2C24' };
      case 'edp':
        return { backgroundColor: 'rgba(93,58,77,0.2)', color: '#5D3A4D' };
      case 'edt':
        return { backgroundColor: 'rgba(164,119,100,0.2)', color: '#A47764' };
      case 'edc':
        return { backgroundColor: 'rgba(61,44,36,0.1)', color: '#3D2C24' };
      default:
        return { backgroundColor: 'rgba(61,44,36,0.05)', color: '#7A6B63' };
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-12 h-12 border-4 border-mocha/20 border-t-mocha rounded-full animate-spin"></div>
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
      {/* Action Error */}
      {actionError && (
        <BentoCard variant="outline" className="border-red-200 bg-red-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-red-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {actionError}
            </div>
            <button onClick={() => setActionError('')} className="text-red-400 hover:text-red-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </BentoCard>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#3D2C24' }}>Perfumes</h1>
          <p className="mt-1" style={{ color: '#7A6B63' }}>Manage your perfume collection</p>
        </div>
        <Link
          to="/admin/perfumes/new"
          className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all text-sm"
          style={{ background: 'linear-gradient(135deg, #A47764, #5D3A4D)', color: '#FFFFFF' }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Perfume
        </Link>
      </div>

      {/* Table */}
      <BentoCard variant="default" padding="none" hover={false}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ backgroundColor: '#F7F3EE', borderBottom: '1px solid rgba(61,44,36,0.1)' }}>
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#3D2C24' }}>Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#3D2C24' }}>Brand</th>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#3D2C24' }}>Price</th>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#3D2C24' }}>Concentration</th>
                <th className="px-6 py-4 text-right text-sm font-semibold" style={{ color: '#3D2C24' }}>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cocoa/5">
              {perfumes.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center" style={{ color: '#7A6B63' }}>
                    No perfumes found
                  </td>
                </tr>
              ) : (
                perfumes.map((perfume) => (
                  <tr key={perfume._id} className="hover:bg-champagne/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {perfume.uri && (
                          <img
                            src={perfume.uri}
                            alt={perfume.perfumeName}
                            className="w-10 h-10 rounded-xl object-cover ring-2 ring-cocoa/10"
                          />
                        )}
                        <span className="font-medium" style={{ color: '#3D2C24' }}>{perfume.perfumeName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4" style={{ color: '#5D4A42' }}>{perfume.brand?.brandName || 'N/A'}</td>
                    <td className="px-6 py-4 font-semibold" style={{ color: '#A47764' }}>${perfume.price}</td>
                    <td className="px-6 py-4">
                      <span
                        className="px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={getConcentrationStyle(perfume.concentration)}
                      >
                        {perfume.concentration}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/perfumes/${perfume._id}/edit`}
                          className="px-3 py-1.5 text-sm text-mocha border border-mocha rounded-xl hover:bg-mocha hover:text-white transition-colors"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => setDeleteModal(perfume)}
                          className="px-3 py-1.5 text-sm text-red-600 border border-red-300 rounded-xl hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </BentoCard>

      {/* Delete Modal */}
      {deleteModal && (
        <div className="fixed inset-0 bg-espresso/60 backdrop-blur-sm flex items-center justify-center z-50">
          <BentoCard variant="default" padding="lg" hover={false} className="max-w-sm mx-4 shadow-2xl">
            <div className="text-center">
              <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: '#3D2C24' }}>Delete Perfume</h3>
              <p className="mb-1" style={{ color: '#7A6B63' }}>Are you sure you want to delete</p>
              <p className="font-semibold mb-6" style={{ color: '#A47764' }}>"{deleteModal.perfumeName}"?</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteModal(null)}
                  className="flex-1 px-4 py-2.5 rounded-xl font-medium transition-colors"
                  style={{ backgroundColor: '#F7F3EE', color: '#3D2C24' }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteModal._id)}
                  className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </BentoCard>
        </div>
      )}
    </div>
  );
};

export default Perfumes;
