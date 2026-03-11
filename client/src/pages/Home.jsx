import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { perfumeAPI } from '../api/axios';
import { BentoGrid } from '../components/ui/bento-grid';
import { BentoCard, BentoCardTitle, BentoCardDescription } from '../components/ui/bento-card';
import ProductBentoCard from '../components/ProductBentoCard';

const Home = () => {
  const [featuredPerfumes, setFeaturedPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await perfumeAPI.getAll();
        const perfumes = response.data.data?.perfumes || [];
        setFeaturedPerfumes(perfumes.slice(0, 6));
      } catch (err) {
        console.error('Failed to fetch featured perfumes:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="min-h-screen bg-champagne pt-20">
      {/* Hero Bento Section */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <BentoGrid columns={4} gap="md" rowHeight="lg">
          {/* Hero Main Card - 2x2 */}
          <BentoCard size="2x2" variant="plum" padding="lg" hover={false} className="relative overflow-hidden animate-fade-in-up">
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full animate-rotate-slow" viewBox="0 0 400 400" fill="none">
                <circle cx="300" cy="300" r="200" stroke="currentColor" strokeWidth="1" className="text-white/30" />
                <circle cx="100" cy="100" r="100" stroke="currentColor" strokeWidth="1" className="text-white/20" />
              </svg>
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-xl text-gold text-sm font-medium mb-4 animate-fade-in-down shimmer">
                  <svg className="w-4 h-4 animate-bento-pulse" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                  </svg>
                  Premium Collection
                </span>
                <h1 className="font-heading text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 animate-slide-in-left">
                  Discover Your<br />Signature Scent
                </h1>
                <p className="text-white/70 max-w-sm animate-fade-in stagger-2">
                  Explore our premium collection of world-class fragrances crafted for the distinguished.
                </p>
              </div>
              <Link
                to="/perfumes"
                className="inline-flex items-center gap-2 w-fit px-6 py-3 bg-gold text-cocoa rounded-2xl font-semibold hover:bg-gold-light transition-all hover:shadow-lg hover-scale btn-press ripple animate-bounce-in stagger-3"
              >
                Explore Collection
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </BentoCard>

          {/* New Arrivals Card */}
          <BentoCard size="1x1" variant="gradient" className="group">
            <div className="h-full flex flex-col justify-between">
              <div className="w-12 h-12 rounded-2xl bg-mocha/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-mocha" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <div>
                <BentoCardTitle className="text-cocoa">New Arrivals</BentoCardTitle>
                <BentoCardDescription>Fresh scents just landed</BentoCardDescription>
              </div>
              <div className="mt-4 flex items-center text-mocha font-medium text-sm group-hover:gap-2 transition-all">
                Shop New
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </BentoCard>

          {/* Brand Story Card */}
          <BentoCard size="1x1" variant="default" className="group">
            <div className="h-full flex flex-col justify-between">
              <div className="w-12 h-12 rounded-2xl bg-gold/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <BentoCardTitle className="text-cocoa">Our Story</BentoCardTitle>
                <BentoCardDescription>Crafting luxury since 2024</BentoCardDescription>
              </div>
            </div>
          </BentoCard>

          {/* Featured Product Preview */}
          <BentoCard size="2x1" variant="image" padding="none" className="group relative overflow-hidden">
            <img
              src="https://www.gosupps.com/media/catalog/product/cache/25/image/1500x/040ec09b1e35df139433887a97daa66f/6/1/61avoYKDBTL._SL1080_.jpg"
              alt="Featured"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 rounded-bento"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 z-10">
              <span className="text-gold text-sm font-medium">Best Seller</span>
              <h3 className="text-white text-xl font-heading font-bold mt-1">Premium Fragrances</h3>
              <p className="text-white/70 text-sm mt-1">Starting from $49</p>
            </div>
          </BentoCard>

          {/* Stats Cards */}
          <BentoCard size="1x1" variant="solid" className="flex flex-col justify-center items-center text-center">
            <span className="text-4xl font-bold text-white mb-2">100+</span>
            <span className="text-white/70 text-sm">Premium Scents</span>
          </BentoCard>

          <BentoCard size="1x1" variant="gold" className="flex flex-col justify-center items-center text-center">
            <span className="text-4xl font-bold text-cocoa mb-2">50+</span>
            <span className="text-cocoa/70 text-sm">Luxury Brands</span>
          </BentoCard>
        </BentoGrid>
      </section>

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-gold font-medium tracking-widest uppercase text-sm">
                Our Collection
              </span>
              <h2 className="font-heading text-4xl font-bold text-cocoa mt-2">
                Featured Products
              </h2>
            </div>
            <Link
              to="/perfumes"
              className="hidden md:flex items-center gap-2 text-mocha font-medium hover:text-plum transition-colors"
            >
              View All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-12 h-12 border-4 border-mocha/20 border-t-mocha rounded-full animate-spin" />
            </div>
          ) : featuredPerfumes.length > 0 ? (
            <BentoGrid columns={3} gap="lg" rowHeight="xl">
              {featuredPerfumes.map((perfume, index) => (
                <ProductBentoCard
                  key={perfume._id}
                  perfume={perfume}
                  size={index === 0 ? "2x2" : "1x1"}
                  featured={index === 0}
                />
              ))}
            </BentoGrid>
          ) : (
            <div className="text-center py-20 text-cocoa-light">
              No products available
            </div>
          )}

          <div className="text-center mt-12 md:hidden">
            <Link
              to="/perfumes"
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-mocha text-mocha rounded-2xl font-medium hover:bg-mocha hover:text-white transition-all"
            >
              View All Products
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <BentoGrid columns={4} gap="md" rowHeight="md">
            <BentoCard variant="outline" className="flex flex-col items-center text-center animate-fade-in-up stagger-1 hover-glow">
              <div className="w-14 h-14 rounded-2xl bg-mocha/10 flex items-center justify-center mb-4 icon-bounce">
                <svg className="w-7 h-7 text-mocha" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-cocoa mb-1">Free Shipping</h3>
              <p className="text-sm text-cocoa-light">On orders over $100</p>
            </BentoCard>

            <BentoCard variant="outline" className="flex flex-col items-center text-center animate-fade-in-up stagger-2 hover-glow">
              <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-4 icon-bounce">
                <svg className="w-7 h-7 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-cocoa mb-1">100% Authentic</h3>
              <p className="text-sm text-cocoa-light">Guaranteed genuine</p>
            </BentoCard>

            <BentoCard variant="outline" className="flex flex-col items-center text-center animate-fade-in-up stagger-3 hover-glow">
              <div className="w-14 h-14 rounded-2xl bg-plum/10 flex items-center justify-center mb-4 icon-bounce">
                <svg className="w-7 h-7 text-plum" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-cocoa mb-1">Easy Returns</h3>
              <p className="text-sm text-cocoa-light">30-day return policy</p>
            </BentoCard>

            <BentoCard variant="outline" className="flex flex-col items-center text-center animate-fade-in-up stagger-4 hover-glow">
              <div className="w-14 h-14 rounded-2xl bg-mocha/10 flex items-center justify-center mb-4 icon-bounce">
                <svg className="w-7 h-7 text-mocha" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-cocoa mb-1">24/7 Support</h3>
              <p className="text-sm text-cocoa-light">Always here to help</p>
            </BentoCard>
          </BentoGrid>
        </div>
      </section>
    </div>
  );
};

export default Home;
