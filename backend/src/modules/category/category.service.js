import Category from '../../models/category.model.js';
import ApiError from '../../utils/ApiError.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../../utils/uploadToCloudinary.js';
import slugify from 'slugify';

export class CategoryService {
  static async createCategory(categoryData, imageFile = null) {
    const { name, description, parentCategory, order, isActive } = categoryData;

    let ancestors = [];
    let level = 0;

    if (parentCategory) {
      const parent = await Category.findById(parentCategory);
      if (!parent) {
        throw ApiError.notFound('Parent category not found.');
      }
      ancestors = [...parent.ancestors, { _id: parent._id, name: parent.name, slug: parent.slug }];
      level = parent.level + 1;
    }

    let image = { url: '', publicId: '' };
    if (imageFile) {
      const uploadRes = await uploadToCloudinary(imageFile.buffer, 'categories', {
        mimeType: imageFile.mimetype,
      });
      image = { url: uploadRes.url, publicId: uploadRes.publicId };
    }

    const category = await Category.create({
      name,
      description,
      parentCategory: parentCategory || null,
      ancestors,
      level,
      order: order || 0,
      isActive: isActive !== undefined ? isActive : true,
      image,
    });

    return category;
  }

  static async updateCategory(id, updateData, imageFile = null) {
    const category = await Category.findById(id);
    if (!category) {
      throw ApiError.notFound('Category not found.');
    }

    if (updateData.name) {
      category.name = updateData.name;
      category.slug = slugify(updateData.name, { lower: true, strict: true });
    }
    if (updateData.description !== undefined) category.description = updateData.description;
    if (updateData.order !== undefined) category.order = updateData.order;
    if (updateData.isActive !== undefined) category.isActive = updateData.isActive;

    if (updateData.parentCategory !== undefined) {
      if (updateData.parentCategory && updateData.parentCategory.toString() === id.toString()) {
        throw ApiError.badRequest('A category cannot be its own parent.');
      }

      if (updateData.parentCategory) {
        const parent = await Category.findById(updateData.parentCategory);
        if (!parent) {
          throw ApiError.notFound('Parent category not found.');
        }
        category.parentCategory = parent._id;
        category.ancestors = [...parent.ancestors, { _id: parent._id, name: parent.name, slug: parent.slug }];
        category.level = parent.level + 1;
      } else {
        category.parentCategory = null;
        category.ancestors = [];
        category.level = 0;
      }
    }

    if (imageFile) {
      if (category.image && category.image.publicId) {
        await deleteFromCloudinary(category.image.publicId);
      }
      const uploadRes = await uploadToCloudinary(imageFile.buffer, 'categories', {
        mimeType: imageFile.mimetype,
      });
      category.image = { url: uploadRes.url, publicId: uploadRes.publicId };
    }

    await category.save();
    return category;
  }

  static async deleteCategory(id) {
    const category = await Category.findById(id);
    if (!category) {
      throw ApiError.notFound('Category not found.');
    }

    // Check if category has child categories
    const childCount = await Category.countDocuments({ parentCategory: id });
    if (childCount > 0) {
      throw ApiError.badRequest(`Cannot delete category. It has ${childCount} child subcategories.`);
    }

    if (category.image && category.image.publicId) {
      await deleteFromCloudinary(category.image.publicId);
    }

    await Category.findByIdAndDelete(id);
    return { message: 'Category deleted successfully.' };
  }

  static async getCategoryById(id) {
    const category = await Category.findById(id).populate('parentCategory', 'name slug');
    if (!category) {
      throw ApiError.notFound('Category not found.');
    }
    return category;
  }

  static async getCategoryBySlug(slug) {
    const category = await Category.findOne({ slug }).populate('parentCategory', 'name slug');
    if (!category) {
      throw ApiError.notFound('Category not found.');
    }
    return category;
  }

  static async getAllCategories(queryParams = {}) {
    const filter = {};
    if (queryParams.isActive !== undefined) {
      filter.isActive = queryParams.isActive === 'true' || queryParams.isActive === true;
    }
    if (queryParams.parentCategory !== undefined) {
      filter.parentCategory = queryParams.parentCategory === 'null' ? null : queryParams.parentCategory;
    }

    return await Category.find(filter).sort({ order: 1, name: 1 });
  }

  static async getCategoryTree() {
    const allCategories = await Category.find({ isActive: true }).sort({ order: 1, name: 1 }).lean();

    const buildTree = (parentId = null) => {
      return allCategories
        .filter((cat) => (parentId === null ? !cat.parentCategory : cat.parentCategory?.toString() === parentId.toString()))
        .map((cat) => ({
          ...cat,
          children: buildTree(cat._id),
        }));
    };

    return buildTree(null);
  }
}

export default CategoryService;
