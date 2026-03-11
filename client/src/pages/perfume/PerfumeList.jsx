import { useState, useEffect } from 'react';
import { perfumeAPI } from '../../api/axios';
import { BentoGrid } from '../../components/ui/bento-grid';
import { BentoCard } from '../../components/ui/bento-card';
import ProductBentoCard from '../../components/ProductBentoCard';

const PerfumeList = () => {
  const [perfumes, setPerfumes] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchName, setSearchName] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');

  const fetchPerfumes = async (search = '', brand = '') => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (brand) params.brand = brand;
      const response = await perfumeAPI.getAll(params);
      setPerfumes(response.data.data?.perfumes || []);
      setBrands(response.data.data?.brands || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch perfumes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPerfumes();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPerfumes(searchName, selectedBrand);
  };

  const handleBrandFilter = (brandId) => {
    setSelectedBrand(brandId);
    fetchPerfumes(searchName, brandId);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 bg-champagne min-h-screen pt-24">
        <div className="w-12 h-12 border-4 border-mocha/20 border-t-mocha rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 pt-24">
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
    <div className="bg-champagne min-h-screen pt-24 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-gold/5 rounded-full blur-3xl"></div>
      <div className="absolute top-40 -left-10 w-24 h-24 bg-plum/20 rounded-full blur-xl"></div>
      <div className="absolute bottom-40 right-20 w-32 h-32 bg-mocha/10 rounded-full blur-2xl"></div>

      {/* Floating elements */}
      <svg className="absolute top-32 right-1/4 w-6 h-6 text-gold/30 animate-bento-pulse" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
      </svg>
      <svg className="absolute top-60 right-10 w-16 h-16 opacity-10 animate-bento-float" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="35" stroke="currentColor" strokeWidth="2" strokeDasharray="8 6" className="text-plum" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
        {/* Page Title */}
        <div className="mb-8 animate-slide-in-left">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 animate-bento-pulse" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#D4AF37' }}>
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
            <h1 className="font-heading text-3xl font-bold" style={{ color: '#3D2C24' }}>
              Perfume Collection
            </h1>
          </div>
          <p className="ml-7" style={{ color: '#7A6B63' }}>Discover your signature scent</p>
        </div>

        {/* Search & Filter */}
        <BentoCard variant="default" padding="md" hover={false} className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search by perfume name..."
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="w-full pl-10 pr-10 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)', backgroundColor: '#F7F3EE' }}
              />
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                style={{ color: '#7A6B63' }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searchName && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchName('');
                    fetchPerfumes('', selectedBrand);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: '#7A6B63' }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Brand Filter */}
            <select
              value={selectedBrand}
              onChange={(e) => handleBrandFilter(e.target.value)}
              className="px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 cursor-pointer sm:w-48 transition-all"
              style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)', backgroundColor: '#F7F3EE' }}
            >
              <option value="">All Brands</option>
              {brands.map((brand) => (
                <option key={brand._id} value={brand._id}>
                  {brand.brandName}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="px-6 py-3 text-white rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all font-medium btn-press ripple"
              style={{ background: 'linear-gradient(135deg, #A47764, #5D3A4D)' }}
            >
              Search
            </button>
          </form>
        </BentoCard>

        {/* Results Count */}
        <p className="text-sm mb-6 animate-fade-in" style={{ color: '#7A6B63', animationDelay: '0.2s' }}>
          Showing <span className="font-semibold" style={{ color: '#3D2C24' }}>{perfumes.length}</span> products
        </p>

        {/* Perfume Grid */}
        {perfumes.length === 0 ? (
          <BentoCard variant="outline" className="text-center py-16">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(61,44,36,0.1)' }}>
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#7A6B63' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="font-medium" style={{ color: '#3D2C24' }}>No perfumes found</p>
            <p className="text-sm mt-1" style={{ color: '#7A6B63' }}>Try adjusting your search or filters</p>
          </BentoCard>
        ) : (
          <BentoGrid columns={4} gap="md" rowHeight="xl">
            {perfumes.map((perfume, index) => (
              <ProductBentoCard
                key={perfume._id}
                perfume={perfume}
                size="1x1"
                featured={index === 0}
              />
            ))}
          </BentoGrid>
        )}
      </div>
    </div>
  );
};

export default PerfumeList;
