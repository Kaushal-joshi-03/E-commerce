export const buildProductFilter = (queryParams = {}) => {
  const {
    search,
    category,
    brand,
    minPrice,
    maxPrice,
    minRating,
    inStock,
    seller,
    isFeatured,
    isActive,
    sortBy = 'newest',
  } = queryParams;

  const filter = {};

  // Status filter (defaults to active unless specified otherwise)
  if (isActive !== undefined) {
    filter.isActive = isActive === 'true' || isActive === true;
  } else {
    filter.isActive = true;
  }

  // Text search on title or description
  if (search && search.trim()) {
    filter.$or = [
      { title: { $regex: search.trim(), $options: 'i' } },
      { description: { $regex: search.trim(), $options: 'i' } },
      { sku: { $regex: search.trim(), $options: 'i' } },
    ];
  }

  // Category filter
  if (category) {
    if (Array.isArray(category)) {
      filter.category = { $in: category };
    } else if (category.includes(',')) {
      filter.category = { $in: category.split(',').map((c) => c.trim()) };
    } else {
      filter.category = category;
    }
  }

  // Brand filter
  if (brand) {
    if (Array.isArray(brand)) {
      filter.brand = { $in: brand };
    } else if (brand.includes(',')) {
      filter.brand = { $in: brand.split(',').map((b) => b.trim()) };
    } else {
      filter.brand = brand;
    }
  }

  // Price range filter
  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};
    if (minPrice !== undefined && !isNaN(Number(minPrice))) {
      filter.price.$gte = Number(minPrice);
    }
    if (maxPrice !== undefined && !isNaN(Number(maxPrice))) {
      filter.price.$lte = Number(maxPrice);
    }
  }

  // Rating filter
  if (minRating !== undefined && !isNaN(Number(minRating))) {
    filter['ratings.average'] = { $gte: Number(minRating) };
  }

  // In Stock filter
  if (inStock !== undefined) {
    if (inStock === 'true' || inStock === true) {
      filter.stock = { $gt: 0 };
    } else if (inStock === 'false' || inStock === false) {
      filter.stock = { $lte: 0 };
    }
  }

  // Seller filter
  if (seller) {
    filter.seller = seller;
  }

  // Featured filter
  if (isFeatured !== undefined) {
    filter.isFeatured = isFeatured === 'true' || isFeatured === true;
  }

  // Sorting parser
  let sort = { createdAt: -1 }; // default newest
  switch (sortBy) {
    case 'price_asc':
      sort = { price: 1 };
      break;
    case 'price_desc':
      sort = { price: -1 };
      break;
    case 'rating':
      sort = { 'ratings.average': -1, 'ratings.count': -1 };
      break;
    case 'popular':
      sort = { soldCount: -1 };
      break;
    case 'oldest':
      sort = { createdAt: 1 };
      break;
    case 'newest':
    default:
      sort = { createdAt: -1 };
      break;
  }

  return { filter, sort };
};

export default buildProductFilter;
