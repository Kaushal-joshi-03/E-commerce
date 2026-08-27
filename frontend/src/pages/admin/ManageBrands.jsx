import React, { useState, useEffect } from 'react';
import { Tag, Plus, Trash2, Image as ImageIcon } from 'lucide-react';
import { adminApi } from '../../api/admin.api';
import { Container } from '../../components/layout/Container';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { toast } from '../../components/ui/Toast';

export const ManageBrands = () => {
  const [brands, setBrands] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', slug: '', logo: '' });

  const fetchBrands = async () => {
    try {
      const res = await adminApi.manageBrands();
      setBrands(res || []);
    } catch (err) {
      console.error('Failed to load brands', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!formData.name) return;
    const newBrand = {
      id: 'b-' + Date.now(),
      name: formData.name,
      slug: formData.slug || formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      logo: formData.logo || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100',
    };
    setBrands((prev) => [...prev, newBrand]);
    toast.success(`Brand "${formData.name}" added to registry.`);
    setIsModalOpen(false);
    setFormData({ name: '', slug: '', logo: '' });
  };

  const handleDelete = (id, name) => {
    if (!window.confirm(`Delete brand "${name}"?`)) return;
    setBrands((prev) => prev.filter((b) => b.id !== id));
    toast.success('Brand removed.');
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
                  Brand Registry
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Manage certified manufacturer & merchant brand identities
                </p>
              </div>

              <Button
                variant="primary"
                size="md"
                onClick={() => setIsModalOpen(true)}
                leftIcon={<Plus className="w-4 h-4" />}
              >
                Register Brand
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {brands.map((b) => (
                <div
                  key={b.id || b.slug}
                  className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={b.logo}
                      alt={b.name}
                      className="w-12 h-12 rounded-2xl object-cover border border-slate-200"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{b.name}</h4>
                      <span className="text-[11px] text-slate-400 font-semibold">/{b.slug}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(b.id, b.name)}
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Register Certified Brand"
        size="md"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleCreate}>
              Save Brand
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Brand Name"
            required
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
                slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              })
            }
            placeholder="e.g. Bang & Olufsen"
          />

          <Input
            label="Brand Slug"
            required
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            placeholder="bang-olufsen"
          />

          <Input
            label="Brand Logo / Emblem URL"
            value={formData.logo}
            onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
            placeholder="https://images.unsplash.com/..."
            leftIcon={<ImageIcon className="w-4 h-4" />}
          />
        </form>
      </Modal>
    </div>
  );
};

export default ManageBrands;
