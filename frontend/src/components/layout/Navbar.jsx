import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  Store,
  ShieldCheck,
  Package,
  RotateCcw,
  LogOut,
  Sparkles,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { useDebounce } from '../../hooks/useDebounce';
import { productApi } from '../../api/product.api';
import { NAV_CATEGORIES } from '../../utils/constants';
import { formatPrice } from '../../utils/formatPrice';
import { Dropdown, DropdownItem, DropdownDivider } from '../ui/Dropdown';
import { Button } from '../ui/Button';
import { Container } from './Container';

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, isSeller, isAdmin, logout } = useAuth();
  const { totalItems, wishlist, openCart } = useCart();

  // Search State
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchDrop, setShowSearchDrop] = useState(false);
  const searchContainerRef = useRef(null);

  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const debouncedSearch = useDebounce(searchTerm, 300);

  // Close search and mobile drawer on route change
  useEffect(() => {
    setShowSearchDrop(false);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Live search query effect
  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    const fetchSearch = async () => {
      setIsSearching(true);
      try {
        const res = await productApi.getProducts({ search: debouncedSearch, limit: 5 });
        setSearchResults(res.products || []);
      } catch {
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    };

    fetchSearch();
  }, [debouncedSearch]);

  // Click outside to close search dropdown
  useEffect(() => {
    const handleSearchClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setShowSearchDrop(false);
      }
    };
    document.addEventListener('mousedown', handleSearchClickOutside);
    return () => document.removeEventListener('mousedown', handleSearchClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchTerm.trim())}`);
      setShowSearchDrop(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      {/* Top Banner Bar */}
      <div className="bg-slate-900 text-slate-300 text-[11px] font-semibold py-1.5 px-4 text-center tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <span>Summer Grand Sale: Use code <strong className="text-white bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">AURORA20</strong> for 20% off luxury tech & apparel</span>
        <span className="hidden md:inline text-slate-500">•</span>
        <span className="hidden md:inline text-slate-400">Free priority shipping on orders over $100</span>
      </div>

      <Container>
        <div className="flex items-center justify-between h-16 gap-4 sm:gap-6">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 flex items-center justify-center text-white font-black text-lg shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              A
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 leading-none">
                AURORA<span className="text-indigo-600">.</span>
              </span>
              <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase mt-0.5">Enterprise Store</span>
            </div>
          </Link>

          {/* Search Bar with Live Results */}
          <div ref={searchContainerRef} className="relative flex-1 max-w-xl hidden md:block">
            <form onSubmit={handleSearchSubmit}>
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setShowSearchDrop(true);
                  }}
                  onFocus={() => setShowSearchDrop(true)}
                  placeholder="Search products, brands, categories (e.g. Sony, MacBook, Nike)..."
                  className="w-full bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-slate-900 placeholder:text-slate-400 text-xs font-medium pl-10 pr-10 py-2.5 rounded-full border border-transparent focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      setSearchResults([]);
                    }}
                    className="absolute right-3 text-slate-400 hover:text-slate-600 p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </form>

            {/* Live Search Results Dropdown */}
            {showSearchDrop && searchTerm.trim().length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="p-3 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>Quick Results for "{searchTerm}"</span>
                  {isSearching && <span className="text-indigo-600 animate-pulse">Searching...</span>}
                </div>

                <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                  {searchResults.length > 0 ? (
                    searchResults.map((prod) => (
                      <Link
                        key={prod.id}
                        to={`/product/${prod.slug}`}
                        onClick={() => setShowSearchDrop(false)}
                        className="flex items-center gap-3.5 p-3 hover:bg-slate-50 transition-colors group"
                      >
                        <img
                          src={prod.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                          alt={prod.name}
                          className="w-10 h-10 object-cover rounded-lg border border-slate-100 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-slate-900 truncate group-hover:text-indigo-600">
                            {prod.name}
                          </p>
                          <p className="text-[11px] text-slate-500">{prod.brand} • {prod.categoryName}</p>
                        </div>
                        <div className="text-xs font-bold text-slate-900">{formatPrice(prod.price)}</div>
                      </Link>
                    ))
                  ) : !isSearching ? (
                    <div className="p-6 text-center text-xs text-slate-500">
                      No matching products found for "{searchTerm}".
                    </div>
                  ) : null}
                </div>

                <div className="p-2.5 bg-slate-50/80 border-t border-slate-100 text-center">
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1 cursor-pointer"
                  >
                    View all matching results <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Nav Items & Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Catalog Link */}
            <Link
              to="/products"
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 hover:text-indigo-600 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <Package className="w-4 h-4" />
              <span>Catalog</span>
            </Link>

            {/* Wishlist Link */}
            <Link
              to={isAuthenticated ? '/wishlist' : '/login?redirect=/wishlist'}
              className="relative p-2.5 text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition-colors"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Drawer Trigger */}
            <button
              type="button"
              onClick={openCart}
              className="relative flex items-center gap-2 p-2.5 text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              title="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 px-1 bg-indigo-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow-xs animate-in zoom-in-75">
                  {totalItems}
                </span>
              )}
            </button>

            {/* User Account / Auth Actions */}
            {isAuthenticated ? (
              <Dropdown
                trigger={
                  <div className="flex items-center gap-2 p-1.5 pr-2.5 rounded-full hover:bg-slate-100 transition-colors border border-slate-200">
                    <img
                      src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                      alt={user?.name}
                      className="w-7 h-7 rounded-full object-cover ring-2 ring-indigo-500/20"
                    />
                    <div className="hidden xl:flex flex-col text-left">
                      <span className="text-xs font-bold text-slate-800 leading-tight truncate max-w-[100px]">
                        {user?.name}
                      </span>
                      <span className="text-[10px] font-semibold text-indigo-600 uppercase">
                        {user?.role}
                      </span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                }
              >
                <div className="px-3 py-2 border-b border-slate-100">
                  <p className="text-xs font-bold text-slate-900">{user?.name}</p>
                  <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
                </div>

                {isAdmin && (
                  <DropdownItem
                    icon={<ShieldCheck className="w-4 h-4 text-purple-600" />}
                    onClick={() => navigate('/admin')}
                  >
                    Admin Console
                  </DropdownItem>
                )}

                {isSeller && (
                  <DropdownItem
                    icon={<Store className="w-4 h-4 text-emerald-600" />}
                    onClick={() => navigate('/seller')}
                  >
                    Seller Portal
                  </DropdownItem>
                )}

                <DropdownItem
                  icon={<User className="w-4 h-4" />}
                  onClick={() => navigate('/profile')}
                >
                  My Profile & Addresses
                </DropdownItem>

                <DropdownItem
                  icon={<Package className="w-4 h-4" />}
                  onClick={() => navigate('/orders')}
                >
                  My Orders
                </DropdownItem>

                <DropdownItem
                  icon={<RotateCcw className="w-4 h-4" />}
                  onClick={() => navigate('/returns')}
                >
                  Returns & Refunds
                </DropdownItem>

                <DropdownDivider />

                <DropdownItem
                  icon={<LogOut className="w-4 h-4" />}
                  danger
                  onClick={logout}
                >
                  Sign Out
                </DropdownItem>
              </Dropdown>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link to="/register" className="hidden sm:block">
                  <Button variant="primary" size="sm">
                    Register
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="p-2 text-slate-700 hover:bg-slate-100 rounded-xl md:hidden cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <nav className="hidden md:flex items-center gap-6 py-2.5 border-t border-slate-100 text-xs font-semibold text-slate-600 overflow-x-auto">
          <Link
            to="/products"
            className="text-slate-900 font-bold hover:text-indigo-600 transition-colors shrink-0"
          >
            All Products
          </Link>
          {NAV_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/products?category=${cat.slug}`}
              className="hover:text-indigo-600 transition-colors shrink-0 flex items-center gap-1"
            >
              {cat.name}
            </Link>
          ))}
          <Link
            to="/products?inStock=true"
            className="text-emerald-700 font-bold hover:text-emerald-800 transition-colors ml-auto shrink-0 flex items-center gap-1"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Trending Deals</span>
          </Link>
        </nav>
      </Container>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-4 animate-in slide-in-from-top duration-200">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-slate-100 text-slate-900 text-xs px-9 py-2.5 rounded-xl border border-slate-200 outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </form>

          <div className="space-y-1 text-sm font-semibold text-slate-700">
            <p className="text-[11px] font-bold uppercase text-slate-400 tracking-wider px-2 pt-2">
              Browse Categories
            </p>
            <Link
              to="/products"
              className="block px-3 py-2 rounded-lg hover:bg-slate-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              All Products Catalog
            </Link>
            {NAV_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/products?category=${cat.slug}`}
                className="block px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-600"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {!isAuthenticated && (
            <div className="pt-3 border-t border-slate-100 flex gap-2">
              <Link to="/login" className="flex-1" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="outline" size="sm" fullWidth>
                  Sign In
                </Button>
              </Link>
              <Link to="/register" className="flex-1" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="primary" size="sm" fullWidth>
                  Register
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
