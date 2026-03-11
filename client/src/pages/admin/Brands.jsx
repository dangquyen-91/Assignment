import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../api/axios';
import { BentoCard, BentoCardTitle, BentoCardDescription } from '../../components/ui/bento-card';

const Brands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteModal, setDeleteModal] = useState(null);
  const [actionError, setActionError] = useState('');

  const fetchBrands = async () => {
    try {
      const response = await adminAPI.getAllBrands();
      setBrands(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch brands');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const handleDelete = async (id) => {
    setActionError('');
    try {
      await adminAPI.deleteBrand(id);
      setDeleteModal(null);
      fetchBrands();
    } catch (err) {
      setActionError(err.response?.data?.message || 'Failed to delete brand');
      setDeleteModal(null);
    }
  };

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
      {/* Action Error */}
      {actionError && (
        <BentoCard variant="outline" className="border-red-200 bg-red-50" padding="sm" hover={false}>
          <div className="flex items-center justify-between text-red-600">
            <div className="flex items-center gap-2">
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
          <h1 className="text-2xl font-bold" style={{ color: '#3D2C24' }}>Brands</h1>
          <p className="mt-1" style={{ color: '#7A6B63' }}>Manage perfume brands</p>
        </div>
        <Link
          to="/admin/brands/new"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-colors text-sm"
          style={{ backgroundColor: '#5D3A4D', color: '#FFFFFF' }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Brand
        </Link>
      </div>

      {/* Table */}
      <BentoCard variant="default" padding="none" hover={false}>
        <table className="w-full">
          <thead style={{ backgroundColor: '#F7F3EE', borderBottom: '1px solid rgba(61,44,36,0.1)' }}>
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#3D2C24' }}>Brand Name</th>
              <th className="px-6 py-4 text-right text-sm font-semibold" style={{ color: '#3D2C24' }}>Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cocoa/5">
            {brands.length === 0 ? (
              <tr>
                <td colSpan={2} className="px-6 py-12 text-center" style={{ color: '#7A6B63' }}>
                  <svg className="w-12 h-12 mx-auto mb-3 text-cocoa/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  No brands found
                </td>
              </tr>
            ) : (
              brands.map((brand) => (
                <tr key={brand._id} className="hover:bg-champagne/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(212,175,55,0.2)' }}>
                        <span className="font-semibold" style={{ color: '#D4AF37' }}>
                          {brand.brandName?.charAt(0)?.toUpperCase()}
                        </span>
                      </div>
                      <span className="font-medium" style={{ color: '#3D2C24' }}>{brand.brandName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/admin/brands/${brand._id}/edit`}
                        className="px-4 py-2 text-sm text-mocha border border-mocha/30 rounded-xl hover:bg-mocha hover:text-white hover:border-mocha transition-all font-medium"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => setDeleteModal(brand)}
                        className="px-4 py-2 text-sm text-red-600 border border-red-200 rounded-xl hover:bg-red-600 hover:text-white hover:border-red-600 transition-all font-medium"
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
      </BentoCard>

      {/* Delete Modal */}
      {deleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <BentoCard variant="default" padding="lg" hover={false} className="max-w-sm mx-4 shadow-2xl">
            <div className="text-center">
              <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <h3 className="text-lg font-heading font-semibold mb-2" style={{ color: '#3D2C24' }}>Delete Brand</h3>
              <p className="mb-1" style={{ color: '#7A6B63' }}>Are you sure you want to delete</p>
              <p className="font-semibold mb-6" style={{ color: '#3D2C24' }}>"{deleteModal.brandName}"?</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteModal(null)}
                  className="flex-1 px-4 py-2.5 rounded-xl font-medium transition-colors"
                  style={{ backgroundColor: 'rgba(61,44,36,0.1)', color: '#3D2C24' }}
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

export default Brands;
