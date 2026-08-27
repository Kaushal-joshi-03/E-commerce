import React, { useState } from 'react';
import { Plus, MapPin, CheckCircle2, Phone, Home } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

export const AddressSelector = ({
  addresses = [],
  selectedAddressId,
  onSelectAddress,
  onAddAddress,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
    phone: '',
    isDefault: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.street || !formData.city || !formData.postalCode) return;

    const newAddr = {
      id: 'addr-' + Date.now(),
      ...formData,
    };

    onAddAddress(newAddr);
    setIsModalOpen(false);
    setFormData({
      name: '',
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'United States',
      phone: '',
      isDefault: false,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
          Shipping Address
        </h4>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add New Address
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {addresses.map((addr) => {
          const isSelected = selectedAddressId === addr.id;
          return (
            <div
              key={addr.id}
              onClick={() => onSelectAddress(addr.id)}
              className={cn(
                'relative p-4 rounded-2xl border-2 transition-all cursor-pointer select-none bg-white',
                isSelected
                  ? 'border-indigo-600 ring-2 ring-indigo-600/10 shadow-sm'
                  : 'border-slate-200 hover:border-slate-300'
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-900">{addr.name}</span>
                  {addr.isDefault && (
                    <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.2 rounded border border-indigo-100 uppercase">
                      Default
                    </span>
                  )}
                </div>
                <div
                  className={cn(
                    'w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0',
                    isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'
                  )}
                >
                  {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
              </div>

              <div className="mt-2 text-xs text-slate-600 space-y-0.5">
                <p className="font-medium">{addr.street}</p>
                <p>
                  {addr.city}, {addr.state} {addr.postalCode}
                </p>
                {addr.phone && (
                  <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                    <Phone className="w-3 h-3" /> {addr.phone}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Address Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Shipping Address"
        subtitle="Please enter the exact destination where items should be delivered."
        size="md"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSubmit}>
              Save Address
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <Input
            label="Recipient Full Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Alex Vance"
          />
          <Input
            label="Street Address & Apt / Suite"
            required
            value={formData.street}
            onChange={(e) => setFormData({ ...formData, street: e.target.value })}
            placeholder="742 Evergreen Terrace, Suite 400"
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="City"
              required
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              placeholder="San Francisco"
            />
            <Input
              label="State / Province"
              required
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              placeholder="CA"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Postal / ZIP Code"
              required
              value={formData.postalCode}
              onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
              placeholder="94107"
            />
            <Input
              label="Contact Phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AddressSelector;
