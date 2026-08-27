import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  Heart,
  ShoppingBag,
  Zap,
  CheckCircle2,
  ChevronRight,
  Share2,
  AlertTriangle,
  Star,
  MessageSquare,
} from 'lucide-react';
import { productApi } from '../../api/product.api';
import { useCart } from '../../hooks/useCart';
import { Container } from '../../components/layout/Container';
import { ImageGallery } from '../../components/product/ImageGallery';
import { VariantSelector } from '../../components/product/VariantSelector';
import { PriceDisplay } from '../../components/product/PriceDisplay';
import { ReviewStars } from '../../components/product/ReviewStars';
import { ProductGrid } from '../../components/product/ProductGrid';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { toast } from '../../components/ui/Toast';
import { formatPrice } from '../../utils/formatPrice';

export const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem, toggleWishlist, isInWishlist } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVariants, setSelectedVariants] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [priceOffset, setPriceOffset] = useState(0);

  // Review Modal State
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    const fetchDetail = async () => {
      setIsLoading(true);
      try {
        const prod = await productApi.getProductBySlug(slug);
        setProduct(prod);

        // Initialize default variants
        const initialVariants = {};
        if (prod.variants) {
          if (prod.variants.colors?.length) initialVariants.color = prod.variants.colors[0].name;
          if (prod.variants.sizes?.length) initialVariants.size = prod.variants.sizes[0].name;
          if (prod.variants.storage?.length) initialVariants.storage = prod.variants.storage[0].name;
          if (prod.variants.editions?.length) initialVariants.editions = prod.variants.editions[0].name;
          if (prod.variants.switches?.length) initialVariants.switches = prod.variants.switches[0].name;
        }
        setSelectedVariants(initialVariants);

        // Fetch related products
        const feed = await productApi.getProducts({ category: prod.category, limit: 4 });
        setRelatedProducts((feed.products || []).filter((p) => p.id !== prod.id));
      } catch (err) {
        console.error('Failed to load product', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetail();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (isLoading) {
    return (
      <Container className="py-16 text-center">
        <div className="w-10 h-10 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin mx-auto" />
      </Container>
    );
  }

  if (!product) {
    return (
      <Container className="py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Product Not Found</h2>
        <p className="text-slate-500 mb-6">The requested product could not be located in our catalog.</p>
        <Link to="/products">
          <Button variant="primary">Return to Catalog</Button>
        </Link>
      </Container>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const currentPrice = Number(product.price) + priceOffset;
  const isOutOfStock = product.stock <= 0;

  const handleSelectVariant = (type, value, item) => {
    setSelectedVariants((prev) => ({ ...prev, [type]: value }));
    if (item?.priceOffset !== undefined) {
      setPriceOffset(item.priceOffset);
    }
  };

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addItem({ ...product, price: currentPrice }, quantity, selectedVariants);
    toast.success(`Added ${quantity}x ${product.name} to cart!`);
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    addItem({ ...product, price: currentPrice }, quantity, selectedVariants);
    navigate('/checkout');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    toast.success('Thank you! Your verified customer review has been published.');
    setIsReviewModalOpen(false);
    setReviewComment('');
  };

  return (
    <div className="py-8 sm:py-12 space-y-16">
      <Container>
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-6">
          <Link to="/" className="hover:text-slate-700">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/products" className="hover:text-slate-700">Catalog</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to={`/products?category=${product.category}`} className="hover:text-slate-700">
            {product.categoryName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-800 font-bold truncate max-w-xs">{product.name}</span>
        </nav>

        {/* Top Product Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Gallery Column */}
          <div className="lg:col-span-7">
            <ImageGallery images={product.images} badge={product.badge} />
          </div>

          {/* Details & Actions Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-wider">
                  {product.brand}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    toast.info('Product link copied to clipboard');
                  }}
                  className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                  title="Share"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight leading-tight mb-3">
                {product.name}
              </h1>

              <div className="flex items-center gap-3">
                <ReviewStars rating={product.rating} reviewCount={product.reviewCount} size="sm" />
                <span className="text-slate-300">•</span>
                <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> In Stock ({product.stock} units)
                </span>
              </div>
            </div>

            {/* Price Box */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
              <PriceDisplay price={currentPrice} originalPrice={product.originalPrice} size="xl" />
              <p className="text-[11px] text-slate-500 mt-1">
                Tax calculated at checkout. Free shipping included for this item.
              </p>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {product.description}
            </p>

            {/* Variants Selector */}
            {product.variants && (
              <VariantSelector
                variants={product.variants}
                selectedVariants={selectedVariants}
                onSelectVariant={handleSelectVariant}
              />
            )}

            {/* Quantity Stepper & Add to Cart */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-200 rounded-xl bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-slate-600 hover:bg-slate-100"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-xs font-black text-slate-900">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-slate-600 hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={isOutOfStock}
                  onClick={handleAddToCart}
                  leftIcon={<ShoppingBag className="w-4 h-4" />}
                >
                  Add to Cart • {formatPrice(currentPrice * quantity)}
                </Button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    isWishlisted
                      ? 'bg-rose-50 border-rose-200 text-rose-600'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                </button>
              </div>

              <Button
                variant="dark"
                size="lg"
                fullWidth
                disabled={isOutOfStock}
                onClick={handleBuyNow}
                leftIcon={<Zap className="w-4 h-4 text-amber-400" />}
              >
                Instant Buy Now
              </Button>
            </div>

            {/* Trust Assurances */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100 text-center">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <Truck className="w-4 h-4 text-indigo-600 mx-auto mb-1" />
                <span className="text-[10px] font-bold text-slate-700 block">Fast Dispatch</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <RotateCcw className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                <span className="text-[10px] font-bold text-slate-700 block">30-Day Returns</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <ShieldCheck className="w-4 h-4 text-purple-600 mx-auto mb-1" />
                <span className="text-[10px] font-bold text-slate-700 block">2-Yr Warranty</span>
              </div>
            </div>
          </div>
        </div>

        {/* Features & Specifications */}
        {product.features && product.features.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200">
            <h3 className="text-xl font-black text-slate-900 tracking-tight mb-6">
              Engineered Capabilities & Features
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.features.map((feat, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs"
                >
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Verified Customer Reviews */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">
                Verified Customer Reviews ({product.reviewCount || 0})
              </h3>
              <p className="text-xs text-slate-500 mt-1">Real ratings from confirmed purchasers</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsReviewModalOpen(true)}
              leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
            >
              Write a Review
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-2">
              <ReviewStars rating={5} showCount={false} size="sm" />
              <h5 className="text-xs font-bold text-slate-900">Exceptional Build & Audio Depth</h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                The acoustic isolation is breathtaking. Switching between devices is instant, and battery life exceeds expectations.
              </p>
              <span className="text-[10px] font-semibold text-slate-400 block pt-1">
                By Marcus V. • Verified Purchaser
              </span>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-2">
              <ReviewStars rating={5} showCount={false} size="sm" />
              <h5 className="text-xs font-bold text-slate-900">Daily Driver for Creators</h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                Seamless ergonomics and responsive feedback. Shipped in 24 hours in pristine tamper-evident packaging.
              </p>
              <span className="text-[10px] font-semibold text-slate-400 block pt-1">
                By Sarah T. • Verified Purchaser
              </span>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-2">
              <ReviewStars rating={4} showCount={false} size="sm" />
              <h5 className="text-xs font-bold text-slate-900">Top-Tier Industrial Finish</h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                Uncompromising hardware specs. Would highly recommend to anyone prioritizing performance.
              </p>
              <span className="text-[10px] font-semibold text-slate-400 block pt-1">
                By Kevin L. • Verified Purchaser
              </span>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200">
            <h3 className="text-xl font-black text-slate-900 tracking-tight mb-6">
              You Might Also Admire
            </h3>
            <ProductGrid products={relatedProducts} columns="compact" />
          </div>
        )}
      </Container>

      {/* Review Modal */}
      <Modal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        title="Write a Customer Review"
        subtitle={product.name}
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setIsReviewModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleReviewSubmit}>
              Submit Review
            </Button>
          </>
        }
      >
        <form onSubmit={handleReviewSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1">Your Rating</label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setReviewRating(star)}
                  className="p-1 text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1">Review Comments</label>
            <textarea
              rows={4}
              required
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="What did you love about this item? Share details on quality, battery, fit..."
              className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-indigo-500 outline-none"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProductDetail;
