import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { adminAPI } from '../../api/axios';
import { BentoCard } from '../../components/ui/bento-card';

const PerfumeForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    perfumeName: '',
    uri: '',
    brand: '',
    price: '',
    concentration: 'EDP',
    description: '',
    ingredients: '',
    volume: '',
    targetAudience: 'unisex'
  });
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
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
      const fetchPerfume = async () => {
        try {
          const response = await adminAPI.getPerfumeById(id);
          const perfume = response.data.data;
          setFormData({
            ...perfume,
            brand: perfume.brand?._id || perfume.brand
          });
        } catch (err) {
          setError(err.response?.data?.message || 'Failed to fetch perfume');
        }
      };
      fetchPerfume();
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

    if (formData.perfumeName.trim().length < 2) {
      setError('Perfume name must be at least 2 characters');
      return;
    }

    const price = parseFloat(formData.price);
    const volume = parseInt(formData.volume);

    if (price <= 0 || isNaN(price)) {
      setError('Price must be greater than 0');
      return;
    }

    if (volume <= 0 || isNaN(volume)) {
      setError('Volume must be greater than 0');
      return;
    }

    if (!formData.brand) {
      setError('Please select a brand');
      return;
    }

    setLoading(true);

    const data = {
      ...formData,
      perfumeName: formData.perfumeName.trim(),
      description: formData.description?.trim() || '',
      ingredients: formData.ingredients?.trim() || '',
      price,
      volume
    };

    try {
      if (isEdit) {
        await adminAPI.updatePerfume(id, data);
      } else {
        await adminAPI.createPerfume(data);
      }
      navigate('/admin/perfumes');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save perfume');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <Link
              to="/admin/perfumes"
              className="transition-colors"
              style={{ color: '#7A6B63' }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <h1 className="text-2xl font-bold" style={{ color: '#3D2C24' }}>
              {isEdit ? 'Edit Perfume' : 'Add New Perfume'}
            </h1>
          </div>
          <p className="ml-8" style={{ color: '#7A6B63' }}>
            {isEdit ? 'Update perfume information' : 'Create a new perfume in your collection'}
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

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <BentoCard variant="default" padding="none" hover={false}>
          {/* Basic Info Section */}
          <div className="p-6 border-b" style={{ borderColor: 'rgba(61,44,36,0.1)' }}>
            <h2 className="text-lg font-semibold mb-4" style={{ color: '#3D2C24' }}>Basic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label htmlFor="perfumeName" className="block text-sm font-medium mb-1.5" style={{ color: '#3D2C24' }}>Perfume Name *</label>
                <input
                  type="text"
                  id="perfumeName"
                  name="perfumeName"
                  value={formData.perfumeName || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A47764]/30 bg-white"
                  style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)' }}
                  placeholder="Enter perfume name"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="uri" className="block text-sm font-medium mb-1.5" style={{ color: '#3D2C24' }}>Image URL *</label>
                <input
                  type="url"
                  id="uri"
                  name="uri"
                  value={formData.uri || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A47764]/30 bg-white"
                  style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)' }}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div>
                <label htmlFor="brand" className="block text-sm font-medium mb-1.5" style={{ color: '#3D2C24' }}>Brand *</label>
                <select
                  id="brand"
                  name="brand"
                  value={formData.brand || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A47764]/30 bg-white"
                  style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)' }}
                >
                  <option value="">Select Brand</option>
                  {brands.map((brand) => (
                    <option key={brand._id} value={brand._id}>{brand.brandName}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="targetAudience" className="block text-sm font-medium mb-1.5" style={{ color: '#3D2C24' }}>Target Audience *</label>
                <select
                  id="targetAudience"
                  name="targetAudience"
                  value={formData.targetAudience}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A47764]/30 bg-white"
                  style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)' }}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="unisex">Unisex</option>
                </select>
              </div>
            </div>
          </div>

          {/* Specifications Section */}
          <div className="p-6 border-b" style={{ borderColor: 'rgba(61,44,36,0.1)' }}>
            <h2 className="text-lg font-semibold mb-4" style={{ color: '#3D2C24' }}>Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label htmlFor="price" className="block text-sm font-medium mb-1.5" style={{ color: '#3D2C24' }}>Price ($) *</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price || ''}
                  onChange={handleChange}
                  step="0.01"
                  min="0.01"
                  required
                  className="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A47764]/30 bg-white"
                  style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)' }}
                  placeholder="99.99"
                />
              </div>

              <div>
                <label htmlFor="volume" className="block text-sm font-medium mb-1.5" style={{ color: '#3D2C24' }}>Volume (ml) *</label>
                <input
                  type="number"
                  id="volume"
                  name="volume"
                  value={formData.volume || ''}
                  onChange={handleChange}
                  min="1"
                  required
                  className="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A47764]/30 bg-white"
                  style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)' }}
                  placeholder="100"
                />
              </div>

              <div>
                <label htmlFor="concentration" className="block text-sm font-medium mb-1.5" style={{ color: '#3D2C24' }}>Concentration *</label>
                <select
                  id="concentration"
                  name="concentration"
                  value={formData.concentration}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A47764]/30 bg-white"
                  style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)' }}
                >
                  <option value="EDC">EDC (Eau de Cologne)</option>
                  <option value="EDT">EDT (Eau de Toilette)</option>
                  <option value="EDP">EDP (Eau de Parfum)</option>
                  <option value="Extrait">Extrait (Parfum)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="p-6 border-b" style={{ borderColor: 'rgba(61,44,36,0.1)' }}>
            <h2 className="text-lg font-semibold mb-4" style={{ color: '#3D2C24' }}>Details</h2>
            <div className="space-y-5">
              <div>
                <label htmlFor="ingredients" className="block text-sm font-medium mb-1.5" style={{ color: '#3D2C24' }}>Ingredients</label>
                <input
                  type="text"
                  id="ingredients"
                  name="ingredients"
                  value={formData.ingredients || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A47764]/30 bg-white"
                  style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)' }}
                  placeholder="Bergamot, Rose, Musk..."
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium mb-1.5" style={{ color: '#3D2C24' }}>Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description || ''}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A47764]/30 bg-white resize-none"
                  style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)' }}
                  placeholder="Describe the perfume..."
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="px-6 py-4 flex items-center justify-end gap-3" style={{ backgroundColor: '#F7F3EE' }}>
            <button
              type="button"
              onClick={() => navigate('/admin/perfumes')}
              className="px-6 py-2.5 bg-white border rounded-xl font-medium transition-colors"
              style={{ borderColor: 'rgba(61,44,36,0.2)', color: '#3D2C24' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-xl font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 min-w-[120px]"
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
                isEdit ? 'Update Perfume' : 'Create Perfume'
              )}
            </button>
          </div>
        </BentoCard>
      </form>
    </div>
  );
};

export default PerfumeForm;
