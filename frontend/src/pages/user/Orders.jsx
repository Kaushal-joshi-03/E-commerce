import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowRight, Eye, RotateCcw, Calendar, Truck } from 'lucide-react';
import { orderApi } from '../../api/order.api';
import { Container } from '../../components/layout/Container';
import { Sidebar } from '../../components/layout/Sidebar';
import { StatusBadge } from '../../components/dashboard/StatusBadge';
import { Button } from '../../components/ui/Button';
import { formatPrice } from '../../utils/formatPrice';

export const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await orderApi.getMyOrders();
        setOrders(res || []);
      } catch (err) {
        console.error('Failed to fetch orders', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const filteredOrders = orders.filter((o) => {
    if (filterStatus === 'ALL') return true;
    if (filterStatus === 'ACTIVE') return ['PENDING', 'PROCESSING', 'SHIPPED', 'OUT_FOR_DELIVERY'].includes(o.status);
    if (filterStatus === 'DELIVERED') return o.status === 'DELIVERED';
    if (filterStatus === 'CANCELLED') return o.status === 'CANCELLED';
    return true;
  });

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Customer Navigation Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Orders Main Content */}
          <div className="lg:col-span-9 space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                  My Orders History
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Manage, track shipments, and request returns
                </p>
              </div>

              {/* Status Filter Buttons */}
              <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto">
                {['ALL', 'ACTIVE', 'DELIVERED', 'CANCELLED'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setFilterStatus(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      filterStatus === st
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Orders Listing */}
            {isLoading ? (
              <div className="py-16 text-center">
                <div className="w-8 h-8 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin mx-auto" />
              </div>
            ) : filteredOrders.length > 0 ? (
              <div className="space-y-4">
                {filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs hover:border-slate-300 transition-all space-y-4"
                  >
                    {/* Top Row: ID, Date, Status */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black text-slate-900">{order.id}</span>
                          <StatusBadge status={order.status} />
                        </div>
                        <span className="text-[11px] text-slate-400 mt-0.5 block">
                          Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-black text-slate-900 block">
                          {formatPrice(order.totalAmount)}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {order.items?.length} {order.items?.length === 1 ? 'item' : 'items'}
                        </span>
                      </div>
                    </div>

                    {/* Item Thumbnails Preview */}
                    <div className="flex items-center gap-3 overflow-x-auto py-1">
                      {order.items?.map((it) => (
                        <div key={it.id} className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-100 shrink-0">
                          <img
                            src={it.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                            alt={it.name}
                            className="w-10 h-10 rounded-lg object-cover border border-slate-200"
                          />
                          <div className="text-left max-w-[140px]">
                            <p className="text-[11px] font-bold text-slate-800 truncate">{it.name}</p>
                            <span className="text-[10px] text-slate-400">Qty: {it.quantity}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1 text-xs font-semibold text-slate-500">
                        <Truck className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Carrier: {order.carrier || 'FedEx Priority'}</span>
                      </div>

                      <Link to={`/orders/${order.id}`}>
                        <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                          View Timeline & Invoice
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center shadow-xs">
                <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h4 className="text-base font-bold text-slate-900 mb-1">No orders found</h4>
                <p className="text-xs text-slate-500 mb-6">
                  You have no recorded orders in the selected status filter.
                </p>
                <Link to="/products">
                  <Button variant="primary" size="sm">
                    Browse Products
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Orders;
