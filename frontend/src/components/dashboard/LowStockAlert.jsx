import React from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/formatPrice';

export const LowStockAlert = ({ products = [] }) => {
  const lowStockItems = products.filter((p) => p.stock < 15);

  if (lowStockItems.length === 0) return null;

  return (
    <div className="bg-amber-50/70 rounded-3xl border border-amber-200/80 p-5 shadow-xs">
      <div className="flex items-center justify-between pb-3 border-b border-amber-200/60">
        <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          <span>Low Inventory Alert ({lowStockItems.length} items)</span>
        </div>
        <Link
          to="/seller/products"
          className="text-xs font-bold text-amber-700 hover:text-amber-900 flex items-center gap-1"
        >
          Manage Inventory <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="divide-y divide-amber-200/40 mt-1">
        {lowStockItems.slice(0, 3).map((item) => (
          <div key={item.id} className="flex items-center justify-between py-2.5 text-xs">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={item.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                alt={item.name}
                className="w-8 h-8 rounded-lg object-cover border border-amber-200"
              />
              <span className="font-bold text-amber-950 truncate max-w-xs">{item.name}</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-black text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">
                Only {item.stock} left
              </span>
              <span className="font-bold text-slate-700">{formatPrice(item.price)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LowStockAlert;
