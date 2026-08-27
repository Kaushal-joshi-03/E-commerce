import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  Users,
  Building2,
  Package,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { adminApi } from '../../api/admin.api';
import { Container } from '../../components/layout/Container';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { MetricCard } from '../../components/dashboard/MetricCard';
import { RevenueChart } from '../../components/dashboard/RevenueChart';
import { Button } from '../../components/ui/Button';
import { formatPrice } from '../../utils/formatPrice';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await adminApi.getAdminStats();
        setStats(res);
      } catch (err) {
        console.error('Failed to load admin stats', err);
      } finally {
        setIsLoading(false);
      }
    };
    loadStats();
  }, []);

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <AdminSidebar />
          </div>

          <div className="lg:col-span-9 space-y-8">
            {/* Header */}
            <div className="pb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                  Platform Operations Root
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Global Gross Merchandise Value (GMV), merchant KYC, and catalog telemetry
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Link to="/admin/sellers">
                  <Button variant="primary" size="sm">
                    Review Merchant Applications ({stats?.pendingSellerApprovals || 4})
                  </Button>
                </Link>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Platform GMV"
                value={formatPrice(stats?.totalRevenue || 248920.8)}
                change={stats?.monthlyGrowth || 18.4}
                icon={<DollarSign className="w-5 h-5 text-indigo-600" />}
              />
              <MetricCard
                title="Active Users"
                value={(stats?.activeUsers || 12450).toLocaleString()}
                change={8.2}
                icon={<Users className="w-5 h-5 text-emerald-600" />}
              />
              <MetricCard
                title="Verified Sellers"
                value={stats?.totalSellers || 148}
                change={12.5}
                icon={<Building2 className="w-5 h-5 text-purple-600" />}
              />
              <MetricCard
                title="Total Orders"
                value={(stats?.totalOrders || 3840).toLocaleString()}
                change={14.1}
                icon={<Package className="w-5 h-5 text-amber-600" />}
              />
            </div>

            {/* Platform Velocity Chart */}
            <RevenueChart
              data={stats?.revenueSeries || []}
              title="Platform GMV Velocity (Monthly)"
            />

            {/* Quick Access Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                to="/admin/sellers"
                className="p-5 rounded-3xl bg-white border border-slate-200/80 hover:border-indigo-300 hover:shadow-md transition-all group"
              >
                <Building2 className="w-8 h-8 text-emerald-600 mb-3" />
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600">
                  Seller Approvals
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Inspect store applications and grant seller permissions.
                </p>
              </Link>

              <Link
                to="/admin/categories"
                className="p-5 rounded-3xl bg-white border border-slate-200/80 hover:border-indigo-300 hover:shadow-md transition-all group"
              >
                <Layers className="w-8 h-8 text-indigo-600 mb-3" />
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600">
                  Category Builder
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Manage department hierarchies and featured tags.
                </p>
              </Link>

              <Link
                to="/admin/banners"
                className="p-5 rounded-3xl bg-white border border-slate-200/80 hover:border-indigo-300 hover:shadow-md transition-all group"
              >
                <ShieldCheck className="w-8 h-8 text-purple-600 mb-3" />
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600">
                  Banner Manager
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Update home page hero promotions and launch campaigns.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AdminDashboard;
