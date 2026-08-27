import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { Container } from '../../components/layout/Container';
import { PriceDisplay } from '../../components/product/PriceDisplay';
import { Button } from '../../components/ui/Button';
import { toast } from '../../components/ui/Toast';

export const Wishlist = () => {
  const { wishlist, toggleWishlist, addItem } = useCart();

  const handleMoveToCart = (product) => {
    addItem(product, 1);
    toggleWishlist(product);
    toast.success(`Moved ${product.name} to your cart`);
  };

  return (
    <div className="py-8 sm:py-12">
      <Container>
        {/* Header */}
        <div className="pb-6 border-b border-slate-200">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            My Wishlist ({wishlist.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Products you saved for future review and acquisition
          </p>
        </div>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
            {wishlist.map((product) => (
              <div
                key={product.id}
                className="group relative flex flex-col bg-white rounded-3xl border border-slate-200/80 p-4 shadow-xs hover:shadow-xl transition-all"
              >
                {/* Thumbnail */}
                <Link
                  to={`/product/${product.slug || product.id}`}
                  className="aspect-square rounded-2xl overflow-hidden bg-slate-100 mb-3.5 relative block"
                >
                  <img
                    src={product.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      toggleWishlist(product);
                    }}
                    className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 text-rose-500 hover:bg-white shadow-xs cursor-pointer"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </Link>

                {/* Details */}
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider mb-1">
                  {product.brand}
                </span>
                <Link to={`/product/${product.slug || product.id}`} className="mb-2">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-indigo-600 line-clamp-2 transition-colors">
                    {product.name}
                  </h4>
                </Link>

                {/* Price & Move to Cart CTA */}
                <div className="mt-auto pt-3 border-t border-slate-100 flex flex-col gap-2.5">
                  <PriceDisplay price={product.price} originalPrice={product.originalPrice} size="md" />

                  <Button
                    variant="primary"
                    size="sm"
                    fullWidth
                    onClick={() => handleMoveToCart(product)}
                    leftIcon={<ShoppingBag className="w-3.5 h-3.5" />}
                  >
                    Move to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-white rounded-3xl border border-slate-200/80 my-8">
            <div className="w-16 h-16 rounded-3xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 mx-auto mb-4 shadow-sm">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Your wishlist is currently empty</h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-6 max-w-sm mx-auto">
              Save your favorite items by tapping the heart icon on any product card.
            </p>
            <Link to="/products">
              <Button variant="primary" size="md">
                Browse Trending Gear
              </Button>
            </Link>
          </div>
        )}
      </Container>
    </div>
  );
};

export default Wishlist;
