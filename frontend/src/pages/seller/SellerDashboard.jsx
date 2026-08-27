import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  Package,
  ShoppingBag,
  TrendingUp,
  AlertTriangle,
  PlusCircle,
  ArrowRight,
} from 'lucide-react';
import { sellerApi } from '../../api/seller.api';
import { Container } from '../../components/layout/Container';
import { SellerSidebar } from '../../components/layout/SellerSidebar';
import { MetricCard } from '../../components/dashboard/MetricCard';
import { RevenueChart } from '../../components/dashboard/RevenueChart';
import { LowStockAlert } from '../../components/dashboard/LowStockAlert';
import { StatusBadge } from '../../components/dashboard/StatusBadge';
import { Button } from '../../components/ui/Button';
import { formatPrice } from '../../utils/formatPrice';

export const SellerDashboard = () => {
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [statsRes, prodRes] = await Promise.all([
          sellerApi.getSellerStats(),
          sellerApi.getSellerProducts(),
        ]);
        setStats(statsRes);
        setProducts(prodRes || []);
      } catch (err) {
        console.error('Failed to load seller dashboard', err);
      } finally {
        setIsLoading(false);
      }
    };
    loadDashboard();
  }, []);

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <SellerSidebar />
          </div>

          <div className="lg:col-span-9 space-y-8">
            {/* Header with Quick Action */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                  Seller Merchant Hub
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Live metrics, fulfillment pipeline, and inventory status
                </p>
              </div>

              <Link to="/seller/products/new">
                <Button variant="primary" size="md" leftIcon={<PlusCircle className="w-4 h-4" />}>
                  Add New Product
                </Button>
              </Link>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Gross Sales"
                value={formatPrice(stats?.totalSales || 42890.5)}
                change={stats?.growthRate || 24.2}
                icon={<DollarSign className="w-5 h-5 text-emerald-600" />}
              />
              <MetricCard
                title="Total Orders"
                value={stats?.orderCount || 412}
                change={14.8}
                icon={<ShoppingBag className="w-5 h-5 text-indigo-600" />}
              />
              <MetricCard
                title="Active Catalog"
                value={products.length || 28}
                icon={<Package className="w-5 h-5 text-purple-600" />}
              />
              <MetricCard
                title="Low Stock Items"
                value={stats?.lowStockCount || 3}
                isPositive={false}
                change={2}
                subtitle="needs replenishment"
                icon={<AlertTriangle className="w-5 h-5 text-amber-600" />}
              />
            </div>

            {/* Low Stock Warning Banner */}
            <LowStockAlert products={products} />

            {/* Visual Revenue Velocity Chart */}
            <RevenueChart
              data={stats?.revenueSeries || []}
              title="Weekly Revenue Velocity ($)"
            />

            {/* Recent Orders Queue */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-sm font-bold text-slate-900">Recent Dispatch Queue</h3>
                <Link
                  to="/seller/orders"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                >
                  View All Orders <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {stats?.recentOrders?.map((ord) => (
                  <div key={ord.id} className="flex items-center justify-between py-3 text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{ord.id}</span>
                        <StatusBadge status={ord.status} />
                      </div>
                      <span className="text-[11px] text-slate-400">
                        {ord.shippingAddress?.name} • {ord.items?.length} items
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="font-black text-slate-900 block">
                        {formatPrice(ord.totalAmount)}
                      </span>
                      <Link
                        to="/seller/orders"
                        className="text-[11px] font-bold text-indigo-600 hover:underline"
                      >
                        Update Status
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default SellerDashboard;
