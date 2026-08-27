import React, { useState, useEffect } from 'react';
import { Layers, Plus, Trash2, Folder, Image as ImageIcon } from 'lucide-react';
import { adminApi } from '../../api/admin.api';
import { Container } from '../../components/layout/Container';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { toast } from '../../components/ui/Toast';

export const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
  });

  const fetchCategories = async () => {
    try {
      const res = await adminApi.manageCategories();
      setCategories(res || []);
    } catch (err) {
      console.error('Failed to load categories', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!formData.name) return;
    try {
      await adminApi.createCategory(formData);
      toast.success(`Category "${formData.name}" created!`);
      setIsModalOpen(false);
      setFormData({ name: '', slug: '', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600' });
      fetchCategories();
    } catch (err) {
      toast.error(err.message || 'Failed to create category');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    try {
      await adminApi.deleteCategory(id);
      toast.success('Category deleted.');
      fetchCategories();
    } catch (err) {
      toast.error(err.message || 'Failed to delete');
    }
  };

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <AdminSidebar />
          </div>

          <div className="lg:col-span-9 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                  Category Hierarchy
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Manage department navigation and category hero imagery
                </p>
              </div>

              <Button
                variant="primary"
                size="md"
                onClick={() => setIsModalOpen(true)}
                leftIcon={<Plus className="w-4 h-4" />}
              >
                Add Category
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((cat) => (
                <div
                  key={cat.id || cat.slug}
                  className="bg-white rounded-3xl border border-slate-200/80 p-4 shadow-xs flex flex-col justify-between group"
                >
                  <div className="aspect-video rounded-2xl overflow-hidden bg-slate-100 mb-3 relative">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleDelete(cat.id, cat.name)}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-white/90 text-rose-600 hover:bg-white shadow-xs cursor-pointer"
                      title="Delete category"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{cat.name}</h4>
                    <span className="text-[11px] text-slate-400 font-semibold">
                      Slug: /{cat.slug} • {cat.productCount || 0} products
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* Add Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Catalog Category"
        size="md"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleCreate}>
              Save Category
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Category Name"
            required
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
                slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              })
            }
            placeholder="e.g. Smart Drones & Robotics"
          />

          <Input
            label="URL Slug"
            required
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            placeholder="drones-robotics"
          />

          <Input
            label="Cover Image URL"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            placeholder="https://images.unsplash.com/..."
            leftIcon={<ImageIcon className="w-4 h-4" />}
          />
        </form>
      </Modal>
    </div>
  );
};

export default ManageCategories;
