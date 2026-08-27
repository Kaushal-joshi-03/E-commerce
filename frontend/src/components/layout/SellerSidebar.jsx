import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  ShoppingBag,
  RotateCcw,
  Store,
  ExternalLink,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { cn } from '../../utils/cn';

export const SellerSidebar = () => {
  const { user } = useAuth();

  const links = [
    { label: 'Overview & Metrics', to: '/seller', icon: LayoutDashboard, end: true },
    { label: 'Product Inventory', to: '/seller/products', icon: Package, end: true },
    { label: 'Add New Product', to: '/seller/products/new', icon: PlusCircle },
    { label: 'Orders & Dispatch', to: '/seller/orders', icon: ShoppingBag },
    { label: 'Returns Inspection', to: '/seller/returns', icon: RotateCcw },
  ];

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-6">
        {/* Store Profile */}
        <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 font-bold text-lg shadow-xs">
            <Store className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-bold text-slate-900 truncate">
              {user?.sellerProfile?.storeName || 'Seller Store'}
            </h4>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                {user?.sellerProfile?.status || 'VERIFIED SELLER'}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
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
                      ? 'bg-emerald-50 text-emerald-700 shadow-xs border border-emerald-100'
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

export default SellerSidebar;
