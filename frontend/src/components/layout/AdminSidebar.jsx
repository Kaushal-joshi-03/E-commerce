import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  Package,
  Layers,
  Tag,
  Image as ImageIcon,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { cn } from '../../utils/cn';

export const AdminSidebar = () => {
  const links = [
    { label: 'Platform GMV & Metrics', to: '/admin', icon: LayoutDashboard, end: true },
    { label: 'User Directory & RBAC', to: '/admin/users', icon: Users },
    { label: 'Seller Verification', to: '/admin/sellers', icon: Building2 },
    { label: 'Catalog Moderation', to: '/admin/products', icon: Package },
    { label: 'Category Hierarchy', to: '/admin/categories', icon: Layers },
    { label: 'Brand Registry', to: '/admin/brands', icon: Tag },
    { label: 'Banners & Promotions', to: '/admin/banners', icon: ImageIcon },
  ];

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-6">
        {/* Admin Header */}
        <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
          <div className="w-11 h-11 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 font-bold text-lg shadow-xs">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-bold text-slate-900 truncate">System Console</h4>
            <span className="inline-block mt-0.5 text-[10px] font-bold text-purple-700 uppercase tracking-wider bg-purple-50 px-2 py-0.5 rounded-md border border-purple-100">
              PLATFORM ROOT
            </span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all',
                    isActive
                      ? 'bg-purple-50 text-purple-700 shadow-xs border border-purple-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  )
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Back to Marketplace */}
        <div className="pt-4 border-t border-slate-100">
          <NavLink
            to="/"
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Customer View</span>
          </NavLink>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
