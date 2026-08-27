import { useSearchParams } from 'react-router-dom';
import { useCallback, useMemo } from 'react';

export function useQueryFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read current filters from URL search params
  const filters = useMemo(() => {
    return {
      search: searchParams.get('q') || searchParams.get('search') || '',
      category: searchParams.get('category') ? searchParams.get('category').split(',') : [],
      brand: searchParams.get('brand') ? searchParams.get('brand').split(',') : [],
      minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : '',
      maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : '',
      rating: searchParams.get('rating') ? Number(searchParams.get('rating')) : '',
      inStock: searchParams.get('inStock') === 'true',
      sort: searchParams.get('sort') || 'popular',
      page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
      viewMode: searchParams.get('view') || 'grid', // 'grid' | 'list'
    };
  }, [searchParams]);

  // Set single or multiple filters with clean URL encoding
  const updateFilter = useCallback(
    (key, value) => {
      const nextParams = new URLSearchParams(searchParams);

      if (key !== 'page') {
        nextParams.set('page', '1'); // Reset to page 1 on filter change
      }

      if (value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0)) {
        nextParams.delete(key);
        if (key === 'search') nextParams.delete('q');
      } else if (Array.isArray(value)) {
        nextParams.set(key, value.join(','));
      } else if (typeof value === 'boolean') {
        if (value) {
          nextParams.set(key, 'true');
        } else {
          nextParams.delete(key);
        }
      } else {
        nextParams.set(key, String(value));
      }

      setSearchParams(nextParams, { replace: false });
    },
    [searchParams, setSearchParams]
  );

  // Toggle multi-select items (e.g. categories or brands)
  const toggleArrayFilter = useCallback(
    (key, itemValue) => {
      const currentList = searchParams.get(key) ? searchParams.get(key).split(',') : [];
      let updatedList;
      if (currentList.includes(itemValue)) {
        updatedList = currentList.filter((item) => item !== itemValue);
      } else {
        updatedList = [...currentList, itemValue];
      }
      updateFilter(key, updatedList);
    },
    [searchParams, updateFilter]
  );

  // Clear all filters
  const resetFilters = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  // Check if any filters are active
  const hasActiveFilters = useMemo(() => {
    return (
      !!filters.search ||
      filters.category.length > 0 ||
      filters.brand.length > 0 ||
      filters.minPrice !== '' ||
      filters.maxPrice !== '' ||
      filters.rating !== '' ||
      filters.inStock
    );
  }, [filters]);

  return {
    filters,
    updateFilter,
    toggleArrayFilter,
    resetFilters,
    hasActiveFilters,
    searchParams,
  };
}

export default useQueryFilters;
