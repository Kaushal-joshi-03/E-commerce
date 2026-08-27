import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Zap,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Star,
  Award,
  Layers,
} from 'lucide-react';
import { productApi } from '../../api/product.api';
import { mockBanners, mockCategories, mockProducts } from '../../api/mockData';
import { Container } from '../../components/layout/Container';
import { ProductCard } from '../../components/product/ProductCard';
import { ProductGrid } from '../../components/product/ProductGrid';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { formatPrice } from '../../utils/formatPrice';

export const Home = () => {
  const [feedData, setFeedData] = useState({
    banners: mockBanners,
    categories: mockCategories,
    trending: mockProducts.filter((p) => p.isTrending),
    featured: mockProducts.filter((p) => p.isFeatured),
    newArrivals: mockProducts.slice(0, 4),
  });
  const [isLoading, setIsLoading] = useState(true);
  const [currentBannerIdx, setCurrentBannerIdx] = useState(0);

  useEffect(() => {
    const loadHomeFeed = async () => {
      try {
        const res = await productApi.getHomeFeed();
        if (res) {
          setFeedData({
            banners: res.banners?.length ? res.banners : mockBanners,
            categories: res.categories?.length ? res.categories : mockCategories,
            trending: res.trending?.length ? res.trending : mockProducts.filter((p) => p.isTrending),
            featured: res.featured?.length ? res.featured : mockProducts.filter((p) => p.isFeatured),
            newArrivals: res.newArrivals?.length ? res.newArrivals : mockProducts.slice(0, 4),
          });
        }
      } catch (err) {
        console.error('Failed to load home feed', err);
      } finally {
        setIsLoading(false);
      }
    };
    loadHomeFeed();
  }, []);

  const banners = feedData.banners || mockBanners;
  const categories = feedData.categories || mockCategories;
  const trending = feedData.trending || [];

  // Auto rotate banners
  useEffect(() => {
    if (!banners.length) return;
    const interval = setInterval(() => {
      setCurrentBannerIdx((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [banners.length]);

  const activeBanner = banners[currentBannerIdx] || banners[0] || mockBanners[0];

  return (
    <div className="space-y-16 sm:space-y-20 pb-20">
      {/* Hero Banner Carousel */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        {activeBanner ? (
          <div className="relative min-h-[540px] sm:min-h-[620px] flex items-center">
            {/* Background Glows */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-10 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

            <Container className="relative z-10 py-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Text Content */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-bold text-indigo-300">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>{activeBanner.tag || 'FLAGSHIP LAUNCH'}</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
                    {activeBanner.title}
                  </h1>

                  <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                    {activeBanner.description}
                  </p>

                  <div className="flex items-center gap-3 pt-2">
                    <Link to={activeBanner.ctaLink || '/products'}>
                      <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                        {activeBanner.ctaText || 'Explore Now'}
                      </Button>
                    </Link>
                    <Link to="/products">
                      <Button variant="dark" size="lg" className="bg-white/10 hover:bg-white/20 border-white/20">
                       Catalog
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Hero Showcase Image */}
                <div className="lg:col-span-5 relative flex justify-center">
                  <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-indigo-500/10 group">
                    <img
                      src={activeBanner.image}
                      alt={activeBanner.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider block">
                          Featured Drop
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-white truncate max-w-[200px]">
                          {activeBanner.subtitle}
                        </h4>
                      </div>
                      <Link to={activeBanner.ctaLink || '/products'}>
                        <button className="p-2 rounded-xl bg-white text-slate-900 font-bold hover:bg-indigo-50 transition-colors cursor-pointer">
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Container>

            {/* Slider Navigation Dots */}
            {banners.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                {banners.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentBannerIdx(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      currentBannerIdx === idx ? 'w-8 bg-indigo-500' : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        ) : null}
      </section>

      {/* Featured Categories Grid */}
      <section>
        <Container>
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">
                Explore Universe
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Curated Collections
              </h2>
            </div>
            <Link
              to="/products"
              className="text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1.5"
            >
              Browse All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/products?category=${cat.slug}`}
                className="group relative rounded-3xl overflow-hidden bg-white border border-slate-200/80 p-4 hover:shadow-xl hover:border-indigo-200 transition-all flex flex-col items-center text-center"
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden bg-slate-100 mb-3">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 line-clamp-1 transition-colors">
                  {cat.name}
                </h4>
                <span className="text-[10px] font-semibold text-slate-400 mt-0.5">
                  {cat.productCount || 40}+ items
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Trending Innovations */}
      <section>
        <Container>
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
                <TrendingUp className="w-4 h-4" />
                <span>High Velocity</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Trending
              </h2>
            </div>
            <Link
              to="/products?sort=popular"
              className="text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1.5"
            >
              View Trending <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ProductGrid products={trending} isLoading={isLoading} columns="default" />
        </Container>
      </section>

      {/* Flagship Promotional Showcase Banner */}
      <section>
        <Container>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-12 lg:p-16 border border-slate-800 shadow-2xl">
            <div className="relative z-10 max-w-xl space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
                <Zap className="w-3.5 h-3.5" /> PRO PERFORMANCE ACCELERATOR
              </span>
              <h3 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                Next-Gen Apple Silicon & Quantum Displays
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Transform your workstation with industry-defining compute power, pro-calibrated OLED panels, and aerospace titanium peripherals.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <Link to="/product/apple-macbook-pro-16-m3-max">
                  <Button variant="primary" size="md">
                    Shop Flagship Pro
                  </Button>
                </Link>
                <Link to="/products?category=gaming">
                  <Button variant="secondary" size="md">
                    Explore Curved Panels
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Verified Merchant Portal CTA */}
      <section>
        <Container>
          <div className="bg-emerald-950 text-white rounded-3xl p-8 sm:p-12 border border-emerald-800/60 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Merchant Ecosystem
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Scale Your Brand Globally on Aurora
              </h3>
              <p className="text-xs sm:text-sm text-emerald-200 leading-relaxed">
                Connect with hundreds of thousands of active buyers with zero listing fees, automated fulfillment tracking, and real-time revenue analytics.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link to="/register?role=SELLER">
                <Button
                  variant="success"
                  size="lg"
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold"
                >
                  Apply as Merchant
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Home;
