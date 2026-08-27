import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  SlidersHorizontal,
  LayoutGrid,
  List,
  Sparkles,
  RotateCcw,
  X,
} from 'lucide-react';
import { productApi } from '../../api/product.api';
import { useQueryFilters } from '../../hooks/useQueryFilters';
import { Container } from '../../components/layout/Container';
import { ProductGrid } from '../../components/product/ProductGrid';
import { FilterSidebar } from '../../components/filter/FilterSidebar';
import { SortDropdown } from '../../components/filter/SortDropdown';
import { ActiveFilters } from '../../components/filter/ActiveFilters';
import { DataPagination } from '../../components/dashboard/DataPagination';
import { Drawer } from '../../components/ui/Drawer';
import { Button } from '../../components/ui/Button';

export const ProductList = () => {
  const { categorySlug } = useParams();
  const {
    filters,
    updateFilter,
    toggleArrayFilter,
    resetFilters,
    hasActiveFilters,
  } = useQueryFilters();

  const [productsData, setProductsData] = useState({
    products: [],
    total: 0,
    page: 1,
    totalPages: 1,
  });
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // If path is `/c/:categorySlug`, auto sync category filter
  useEffect(() => {
    if (categorySlug && !filters.category.includes(categorySlug)) {
      updateFilter('category', [categorySlug]);
    }
  }, [categorySlug, filters.category, updateFilter]);

  // Load Categories & Brands
  useEffect(() => {
    const loadMetadata = async () => {
      try {
        const [catRes, brandRes] = await Promise.all([
          productApi.getCategories(),
          productApi.getBrands(),
        ]);
        setCategories(catRes || []);
        setBrands(brandRes || []);
      } catch (err) {
        console.error('Failed to load filter metadata', err);
      }
    };
    loadMetadata();
  }, []);

  // Fetch filtered products whenever filters change
  useEffect(() => {
    const fetchCatalog = async () => {
      setIsLoading(true);
      try {
        const res = await productApi.getProducts({
          search: filters.search,
          category: filters.category,
          brand: filters.brand,
          minPrice: filters.minPrice,
          maxPrice: filters.maxPrice,
          rating: filters.rating,
          inStock: filters.inStock,
          sort: filters.sort,
          page: filters.page,
          limit: 12,
        });
        setProductsData(res);
      } catch (err) {
        console.error('Failed to fetch catalog', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCatalog();
  }, [
    filters.search,
    filters.category,
    filters.brand,
    filters.minPrice,
    filters.maxPrice,
    filters.rating,
    filters.inStock,
    filters.sort,
    filters.page,
  ]);

  return (
    <div className="py-8 sm:py-10">
      <Container>
        {/* Top Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {filters.category.length === 1
                ? `${filters.category[0].toUpperCase()} Catalog`
                : 'Explore All Products'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Showing {productsData.total} performance hardware, audio, wearables & gear
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Mobile Filter Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-xs font-bold rounded-xl text-slate-800 shadow-xs cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-indigo-600" />
              )}
            </button>

            {/* Sort Dropdown */}
            <SortDropdown
              value={filters.sort}
              onChange={(val) => updateFilter('sort', val)}
            />
          </div>
        </div>

        {/* Active Filter Badges */}
        <div className="pt-4">
          <ActiveFilters
            filters={filters}
            onRemoveFilter={updateFilter}
            onResetAll={resetFilters}
          />
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-4">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-24">
              <FilterSidebar
                filters={filters}
                categories={categories}
                brands={brands}
                onUpdateFilter={updateFilter}
                onToggleArrayFilter={toggleArrayFilter}
                onResetFilters={resetFilters}
              />
            </div>
          </div>

          {/* Product Grid Area */}
          <div className="lg:col-span-3 space-y-6">
            <ProductGrid
              products={productsData.products}
              isLoading={isLoading}
              onResetFilters={resetFilters}
              columns="compact"
            />

            {/* Pagination Controls */}
            <DataPagination
              currentPage={productsData.page}
              totalPages={productsData.totalPages}
              totalRecords={productsData.total}
              limit={12}
              onPageChange={(p) => updateFilter('page', p)}
            />
          </div>
        </div>
      </Container>

      {/* Mobile Filters Drawer */}
      <Drawer
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        title="Filter Catalog"
        subtitle={`${productsData.total} matching items`}
        size="md"
        footer={
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="md"
              onClick={() => {
                resetFilters();
                setIsMobileFilterOpen(false);
              }}
            >
              Reset
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => setIsMobileFilterOpen(false)}
            >
              Show Results
            </Button>
          </div>
        }
      >
        <FilterSidebar
          filters={filters}
          categories={categories}
          brands={brands}
          onUpdateFilter={updateFilter}
          onToggleArrayFilter={toggleArrayFilter}
          onResetFilters={resetFilters}
          className="border-0 p-0 shadow-none"
        />
      </Drawer>
    </div>
  );
};

export default ProductList;
