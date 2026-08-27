import React, { useState, useEffect } from 'react';
import { Image as ImageIcon, Plus, Trash2, ExternalLink } from 'lucide-react';
import { adminApi } from '../../api/admin.api';
import { Container } from '../../components/layout/Container';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { toast } from '../../components/ui/Toast';

export const ManageBanners = () => {
  const [banners, setBanners] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    tag: 'NEW RELEASE',
    ctaText: 'Shop Collection',
    ctaLink: '/products',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200',
  });

  const fetchBanners = async () => {
    try {
      const res = await adminApi.manageBanners();
      setBanners(res || []);
    } catch (err) {
      console.error('Failed to load banners', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!formData.title) return;
    try {
      await adminApi.createBanner(formData);
      toast.success('Hero banner added to homepage rotation!');
      setIsModalOpen(false);
      fetchBanners();
    } catch (err) {
      toast.error(err.message || 'Failed to create banner');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this banner from rotation?')) return;
    try {
      await adminApi.deleteBanner(id);
      toast.success('Banner removed.');
      fetchBanners();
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
                  Hero Banners & Campaigns
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Manage flagship promotional slider placements and call-to-actions
                </p>
              </div>

              <Button
                variant="primary"
                size="md"
                onClick={() => setIsModalOpen(true)}
                leftIcon={<Plus className="w-4 h-4" />}
              >
                Create Banner
              </Button>
            </div>

            <div className="space-y-4">
              {banners.map((ban) => (
                <div
                  key={ban.id}
                  className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs flex flex-col md:flex-row items-center gap-5 group"
                >
                  <img
                    src={ban.image}
                    alt={ban.title}
                    className="w-full md:w-56 aspect-video rounded-2xl object-cover border border-slate-100 shrink-0"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                      {ban.tag}
                    </span>
                    <h4 className="text-base font-bold text-slate-900 truncate">{ban.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2">{ban.description}</p>
                    <span className="text-[11px] font-semibold text-slate-400 block pt-1">
                      Link: {ban.ctaLink} ({ban.ctaText})
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(ban.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 cursor-pointer shrink-0"
                    title="Delete banner"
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
        title="Create Hero Campaign Banner"
        size="md"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleCreate}>
              Publish Banner
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Banner Main Headline"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Spatial Studio Sound 3.0"
          />

          <Input
            label="Subtitle"
            value={formData.subtitle}
            onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
            placeholder="Next-Gen Wireless Noise Cancelling"
          />

          <Input
            label="Promotional Tag Badge"
            value={formData.tag}
            onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
            placeholder="FLAGSHIP LAUNCH"
          />

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">Description</label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Highlight audio beamforming, titanium chassis, or battery..."
              className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-indigo-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="CTA Button Text"
              value={formData.ctaText}
              onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })}
              placeholder="Explore Now"
            />
            <Input
              label="CTA Target Link"
              value={formData.ctaLink}
              onChange={(e) => setFormData({ ...formData, ctaLink: e.target.value })}
              placeholder="/products"
            />
          </div>

          <Input
            label="High-Res Background Image URL"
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

export default ManageBanners;
