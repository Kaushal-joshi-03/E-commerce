import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Check } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatPrice';
import { ReviewStars } from './ReviewStars';
import { PriceDisplay } from './PriceDisplay';
import { Badge } from '../ui/Badge';
import { toast } from '../ui/Toast';
import { cn } from '../../utils/cn';

export const ProductCard = ({ product, className }) => {
  const { addItem, toggleWishlist, isInWishlist } = useCart();
  const isWishlisted = isInWishlist(product.id);
  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    addItem(product, 1);
    toast.success(`Added ${product.name.slice(0, 30)}... to cart`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    if (!isWishlisted) {
      toast.info(`Added to wishlist`);
    } else {
      toast.info(`Removed from wishlist`);
    }
  };

  return (
    <div
      className={cn(
        'group relative flex flex-col bg-white rounded-2xl border border-slate-200/80 p-3.5 sm:p-4 hover:shadow-xl hover:border-indigo-100 transition-all duration-300',
        className
      )}
    >
      {/* Thumbnail Box */}
      <Link to={`/product/${product.slug}`} className="relative block aspect-square rounded-xl overflow-hidden bg-slate-100 mb-3.5">
        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1.5 items-start">
          {product.badge && (
            <Badge variant="primary" size="sm" className="shadow-xs backdrop-blur-md">
              {product.badge}
            </Badge>
          )}
          {isOutOfStock && (
            <Badge variant="danger" size="sm">
              Out of Stock
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlist}
          className={cn(
            'absolute top-2.5 right-2.5 z-10 p-2 rounded-full backdrop-blur-md transition-all cursor-pointer shadow-xs',
            isWishlisted
              ? 'bg-rose-50 text-rose-500 hover:bg-rose-100'
              : 'bg-white/80 text-slate-500 hover:text-rose-500 hover:bg-white'
          )}
          title="Wishlist"
        >
          <Heart className={cn('w-4 h-4', isWishlisted && 'fill-rose-500')} />
        </button>

        {/* Product Image */}
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Quick View Overlay Bar */}
        <div className="absolute inset-x-3 bottom-3 z-10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 hidden sm:flex items-center justify-center gap-2">
          <span className="w-full py-2 bg-slate-900/90 backdrop-blur-md text-white text-xs font-bold rounded-xl text-center shadow-lg flex items-center justify-center gap-1.5 hover:bg-slate-900">
            <Eye className="w-3.5 h-3.5" /> View Details
          </span>
        </div>
      </Link>

      {/* Brand & Category */}
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
          {product.brand}
        </span>
        <span className="text-[11px] font-semibold text-slate-400">
          {product.categoryName || product.category}
        </span>
      </div>

      {/* Title */}
      <Link to={`/product/${product.slug}`} className="mb-2">
        <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-indigo-600 line-clamp-2 transition-colors leading-snug">
          {product.name}
        </h3>
      </Link>

      {/* Rating */}
      <div className="mb-3">
        <ReviewStars rating={product.rating} reviewCount={product.reviewCount} size="xs" />
      </div>

      {/* Pricing & Add to Cart Action */}
      <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <PriceDisplay price={product.price} originalPrice={product.originalPrice} size="md" />

        <button
          type="button"
          disabled={isOutOfStock}
          onClick={handleAddToCart}
          className={cn(
            'p-2.5 rounded-xl transition-all cursor-pointer shadow-xs flex items-center justify-center shrink-0',
            isOutOfStock
              ? 'bg-slate-100 text-slate-300 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white shadow-indigo-500/20 hover:shadow-indigo-500/30'
          )}
          title="Add to Cart"
        >
          <ShoppingBag className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
