import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { adminAPI } from '../../api/axios';
import { BentoCard } from '../../components/ui/bento-card';

const BrandForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({ brandName: '' });
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Fetch all brands for reference
    const fetchBrands = async () => {
      try {
        const response = await adminAPI.getAllBrands();
        setBrands(response.data.data || []);
      } catch (err) {
        console.error('Failed to fetch brands:', err);
      }
    };
    fetchBrands();

    if (isEdit) {
      const fetchBrand = async () => {
        try {
          const response = await adminAPI.getBrandById(id);
          setFormData(response.data.data);
        } catch (err) {
          setError(err.response?.data?.message || 'Failed to fetch brand');
        }
      };
      fetchBrand();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isEdit) {
        await adminAPI.updateBrand(id, formData);
      } else {
        await adminAPI.createBrand(formData);
      }
      navigate('/admin/brands');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save brand');
    } finally {
      setLoading(false);
    }
  };

  // Filter out current brand when editing
  const otherBrands = isEdit ? brands.filter(b => b._id !== id) : brands;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <Link
              to="/admin/brands"
              className="transition-colors"
              style={{ color: '#7A6B63' }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <h1 className="text-2xl font-bold" style={{ color: '#3D2C24' }}>
              {isEdit ? 'Edit Brand' : 'Add New Brand'}
            </h1>
          </div>
          <p className="ml-8" style={{ color: '#7A6B63' }}>
            {isEdit ? 'Update brand information' : 'Create a new perfume brand'}
          </p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <BentoCard variant="outline" className="border-red-200 bg-red-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-red-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
            <button onClick={() => setError('')} className="text-red-400 hover:text-red-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </BentoCard>
      )}

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form - Left Column */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit}>
            <BentoCard variant="default" padding="none" hover={false}>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(212,175,55,0.1)' }}>
                    <svg className="w-5 h-5" style={{ color: '#D4AF37' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold" style={{ color: '#3D2C24' }}>Brand Details</h2>
                    <p className="text-sm" style={{ color: '#7A6B63' }}>Enter the brand information</p>
                  </div>
                </div>

                <div>
                  <label htmlFor="brandName" className="block text-sm font-medium mb-1.5" style={{ color: '#3D2C24' }}>
                    Brand Name *
                  </label>
                  <input
                    type="text"
                    id="brandName"
                    name="brandName"
                    value={formData.brandName || ''}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A47764]/30 bg-white text-lg"
                    style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)' }}
                    placeholder="e.g., Chanel, Dior, Gucci"
                    autoFocus
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="px-6 py-4 flex items-center gap-3" style={{ backgroundColor: '#F7F3EE' }}>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 rounded-xl font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50"
                  style={{ background: 'linear-gradient(135deg, #A47764, #5D3A4D)', color: '#FFFFFF' }}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Saving...
                    </span>
                  ) : (
                    isEdit ? 'Update Brand' : 'Create Brand'
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/admin/brands')}
                  className="px-6 py-3 bg-white border rounded-xl font-medium transition-colors"
                  style={{ borderColor: 'rgba(61,44,36,0.2)', color: '#3D2C24' }}
                >
                  Cancel
                </button>
              </div>
            </BentoCard>
          </form>
        </div>

        {/* Existing Brands - Right Column */}
        <div className="lg:col-span-3">
          <BentoCard variant="default" padding="none" hover={false} className="h-full">
            <div className="p-4 border-b" style={{ borderColor: 'rgba(61,44,36,0.1)' }}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold" style={{ color: '#3D2C24' }}>Existing Brands</h3>
                <span className="text-sm px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(164,119,100,0.1)', color: '#7A6B63' }}>{otherBrands.length} brands</span>
              </div>
              <p className="text-sm mt-1" style={{ color: '#7A6B63' }}>Reference list to avoid duplicates</p>
            </div>

            <div className="p-4 max-h-[400px] overflow-y-auto">
              {otherBrands.length === 0 ? (
                <div className="text-center py-8" style={{ color: '#7A6B63' }}>
                  <svg className="w-12 h-12 mx-auto mb-3" style={{ color: 'rgba(61,44,36,0.2)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  <p>No brands yet</p>
                  <p className="text-sm">This will be the first brand!</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {otherBrands.map((brand) => (
                    <div
                      key={brand._id}
                      className="px-3 py-2 rounded-xl text-sm truncate transition-colors"
                      style={{ backgroundColor: '#F7F3EE', color: '#3D2C24' }}
                      title={brand.brandName}
                    >
                      {brand.brandName}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </BentoCard>
        </div>
      </div>
    </div>
  );
};

export default BrandForm;
