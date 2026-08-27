import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Upload,
  Plus,
  Trash2,
  Image as ImageIcon,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { sellerApi } from '../../api/seller.api';
import { productApi } from '../../api/product.api';
import { Container } from '../../components/layout/Container';
import { SellerSidebar } from '../../components/layout/SellerSidebar';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { toast } from '../../components/ui/Toast';

export const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: 'electronics',
    categoryName: 'Electronics & Gadgets',
    price: '',
    originalPrice: '',
    stock: '25',
    description: '',
    badge: 'NEW',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'],
    features: ['Aerospace titanium finish', 'Ultra-long battery life with rapid charging'],
  });

  const [newFeature, setNewFeature] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');

  useEffect(() => {
    const initForm = async () => {
      try {
        const catRes = await productApi.getCategories();
        setCategories(catRes || []);

        if (isEditing) {
          const prod = await productApi.getProductBySlug(id);
          if (prod) {
            setFormData({
              name: prod.name || '',
              brand: prod.brand || '',
              category: prod.category || 'electronics',
              categoryName: prod.categoryName || 'Electronics & Gadgets',
              price: String(prod.price || ''),
              originalPrice: String(prod.originalPrice || ''),
              stock: String(prod.stock || '0'),
              description: prod.description || '',
              badge: prod.badge || 'NEW',
              images: prod.images?.length ? prod.images : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'],
              features: prod.features?.length ? prod.features : [],
            });
          }
        }
      } catch (err) {
        console.error('Failed to load form metadata', err);
      }
    };

    initForm();
  }, [id, isEditing]);

  const handleAddFeature = () => {
    if (!newFeature.trim()) return;
    setFormData((prev) => ({ ...prev, features: [...prev.features, newFeature.trim()] }));
    setNewFeature('');
  };

  const handleRemoveFeature = (idx) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== idx),
    }));
  };

  const handleAddImage = () => {
    if (!newImageUrl.trim()) return;
    setFormData((prev) => ({ ...prev, images: [...prev.images, newImageUrl.trim()] }));
    setNewImageUrl('');
  };

  const handleRemoveImage = (idx) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.brand) {
      toast.error('Please provide product name, brand, and pricing');
      return;
    }

    setIsLoading(true);

    try {
      if (isEditing) {
        await sellerApi.updateProduct(id, formData);
        toast.success('Product updated successfully!');
      } else {
        await sellerApi.createProduct(formData);
        toast.success('New product listed successfully!');
      }
      navigate('/seller/products');
    } catch (err) {
      toast.error(err.message || 'Failed to save product');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <SellerSidebar />
          </div>

          <div className="lg:col-span-9 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between pb-6 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <Link to="/seller/products" className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50">
                  <ArrowLeft className="w-4 h-4 text-slate-600" />
                </Link>
                <div>
                  <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                    {isEditing ? 'Edit Product Listing' : 'Create New Product'}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    Configure specifications, imagery, inventory, and pricing
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Basic Specs */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 pb-3 border-b border-slate-100">
                  General Product Information
                </h3>

                <Input
                  label="Product Title"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Sony WH-1000XM5 Wireless Noise-Cancelling Headphones"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Brand Name"
                    required
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="e.g. Sony, Apple, Bose"
                  />

                  <div>
                    <label className="text-xs font-semibold text-slate-700 tracking-wide block mb-1.5">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => {
                        const selected = categories.find((c) => c.slug === e.target.value);
                        setFormData({
                          ...formData,
                          category: e.target.value,
                          categoryName: selected?.name || e.target.value,
                        });
                      }}
                      className="w-full text-xs font-semibold px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 outline-none bg-white"
                    >
                      {categories.map((cat) => (
                        <option key={cat.slug || cat.id} value={cat.slug}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 tracking-wide block mb-1.5">
                    Product Description
                  </label>
                  <textarea
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Detailed explanation of design, acoustic tuning, hardware architecture..."
                    className="w-full text-xs p-3.5 rounded-xl border border-slate-200 focus:border-indigo-500 outline-none resize-none font-medium"
                  />
                </div>
              </div>

              {/* Pricing & Stock */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 pb-3 border-b border-slate-100">
                  Pricing & Inventory Control
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Input
                    label="Selling Price ($)"
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="399.99"
                  />

                  <Input
                    label="Original MSRP ($)"
                    type="number"
                    step="0.01"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                    placeholder="449.99"
                  />

                  <Input
                    label="Initial Stock Inventory"
                    type="number"
                    required
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    placeholder="50"
                  />
                </div>
              </div>

              {/* Media Imagery Builder */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 pb-3 border-b border-slate-100">
                  High-Resolution Imagery
                </h3>

                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Input
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      placeholder="Paste Image URL (Unsplash or Cloudinary)..."
                      leftIcon={<ImageIcon className="w-4 h-4" />}
                    />
                  </div>
                  <Button type="button" variant="secondary" size="md" onClick={handleAddImage}>
                    Add Photo
                  </Button>
                </div>

                {/* Thumbnails grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {formData.images.map((url, idx) => (
                    <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border border-slate-200 group">
                      <img src={url} alt="Uploaded" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="absolute top-2 right-2 p-1.5 rounded-lg bg-rose-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove photo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features List Builder */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 pb-3 border-b border-slate-100">
                  Key Features & Highlights
                </h3>

                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Input
                      value={newFeature}
                      onChange={(e) => setNewFeature(e.target.value)}
                      placeholder="e.g. 40-hour continuous battery life with fast charging..."
                    />
                  </div>
                  <Button type="button" variant="secondary" size="md" onClick={handleAddFeature}>
                    Add Feature
                  </Button>
                </div>

                <div className="space-y-2 pt-2">
                  {formData.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-800">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature(idx)}
                        className="text-slate-400 hover:text-rose-600 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4">
                <Link to="/seller/products">
                  <Button variant="outline" size="lg">
                    Cancel
                  </Button>
                </Link>
                <Button type="submit" variant="primary" size="lg" isLoading={isLoading}>
                  {isEditing ? 'Save Product Changes' : 'Publish Product to Catalog'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ProductForm;
