import React, { useState } from 'react';
import { User, Mail, Phone, Lock, MapPin, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { authApi } from '../../api/auth.api';
import { Container } from '../../components/layout/Container';
import { Sidebar } from '../../components/layout/Sidebar';
import { AddressSelector } from '../../components/order/AddressSelector';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { toast } from '../../components/ui/Toast';

export const Profile = () => {
  const { user, updateUser } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await authApi.updateProfile(formData);
      updateUser(formData);
      toast.success('Profile details updated successfully!');
    } catch (err) {
      toast.error(err.message || 'Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddAddress = (newAddr) => {
    const updated = [...(user?.addresses || []), newAddr];
    updateUser({ addresses: updated });
    toast.success('New address added to your address book.');
  };

  const handleSelectAddress = (id) => {
    const updated = (user?.addresses || []).map((a) => ({
      ...a,
      isDefault: a.id === id,
    }));
    updateUser({ addresses: updated });
    toast.success('Default address updated.');
  };

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          <div className="lg:col-span-9 space-y-8">
            {/* Profile Overview Card */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="pb-4 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Account Profile
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Update your identity, contact phone, and security credentials
                  </p>
                </div>
                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-xl uppercase">
                  {user?.role}
                </span>
              </div>

              <form onSubmit={handleProfileSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    leftIcon={<User className="w-4 h-4" />}
                  />

                  <Input
                    label="Email Address"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    leftIcon={<Mail className="w-4 h-4" />}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    leftIcon={<Phone className="w-4 h-4" />}
                  />

                  <div className="flex items-end">
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      isLoading={isSaving}
                      className="w-full"
                    >
                      Save Profile Changes
                    </Button>
                  </div>
                </div>
              </form>
            </div>

            {/* Address Book Management */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="pb-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900">Saved Address Book</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Manage multiple shipping destinations for rapid checkout
                </p>
              </div>

              <AddressSelector
                addresses={user?.addresses || []}
                selectedAddressId={user?.addresses?.find((a) => a.isDefault)?.id}
                onSelectAddress={handleSelectAddress}
                onAddAddress={handleAddAddress}
              />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Profile;
