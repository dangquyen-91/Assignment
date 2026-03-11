import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const concentrationStyles = {
  'Extrait': 'bg-gradient-to-r from-gold via-gold-light to-gold text-cocoa animate-bento-glow',
  'Eau de Parfum': 'bg-mocha text-white',
  'Eau de Toilette': 'bg-plum text-white',
  'Eau de Cologne': 'bg-cocoa-light text-white',
  'Parfum': 'bg-gradient-to-r from-plum to-mocha text-white',
};

const ProductBentoCard = ({
  perfume,
  size = "1x1",
  className,
  featured = false,
}) => {
  const sizeClasses = {
    "1x1": "col-span-1 row-span-1",
    "2x1": "col-span-1 md:col-span-2 row-span-1",
    "1x2": "col-span-1 row-span-2",
    "2x2": "col-span-1 md:col-span-2 row-span-2",
  };

  const imageUrl = perfume.uri || 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400';

  return (
    <Link
      to={`/perfumes/${perfume._id}`}
      className={cn(
        "group relative overflow-hidden rounded-bento bg-white shadow-bento",
        "transition-all duration-500 hover:shadow-bento-hover hover:-translate-y-2",
        "animate-fade-in-up hover-lift",
        sizeClasses[size],
        className
      )}
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden rounded-bento img-zoom">
        <img
          src={imageUrl}
          alt={perfume.perfumeName}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      </div>

      {/* Concentration Badge */}
      <div className="absolute top-4 right-4 z-10">
        <span className={cn(
          "px-3 py-1.5 rounded-xl text-xs font-semibold shadow-lg",
          concentrationStyles[perfume.concentration] || 'bg-mocha text-white'
        )}>
          {perfume.concentration}
        </span>
      </div>

      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-4 left-4 z-10 animate-bounce-in">
          <span className="px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 shadow-lg shimmer animate-bento-glow" style={{ backgroundColor: '#D4AF37', color: '#3D2C24' }}>
            <svg className="w-3 h-3 animate-wiggle" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Featured
          </span>
        </div>
      )}

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        {/* Brand */}
        <span className="text-gold text-sm font-medium tracking-wide">
          {perfume.brand?.brandName || 'Premium Brand'}
        </span>

        {/* Name */}
        <h3 className={cn(
          "font-heading font-bold text-white mt-1 transition-colors",
          size === "2x2" || size === "1x2" ? "text-2xl" : "text-lg",
          "group-hover:text-gold"
        )}>
          {perfume.perfumeName}
        </h3>

        {/* Details */}
        <div className="flex items-center gap-3 mt-2 text-white/70 text-sm">
          <span>{perfume.volume || '100'}ml</span>
          <span className="w-1 h-1 rounded-full bg-white/50" />
          <span>{perfume.targetAudience}</span>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between mt-4">
          <div>
            <span className="text-gold text-xl font-bold">
              ${perfume.price?.toLocaleString() || '99'}
            </span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
            View Details
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-mocha/20 to-transparent" />
      </div>
    </Link>
  );
};

export default ProductBentoCard;
