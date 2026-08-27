import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, Package, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { orderApi } from '../../api/order.api';
import { Container } from '../../components/layout/Container';
import { Sidebar } from '../../components/layout/Sidebar';
import { StatusBadge } from '../../components/dashboard/StatusBadge';
import { Button } from '../../components/ui/Button';
import { formatPrice } from '../../utils/formatPrice';

export const Returns = () => {
  const [returns, setReturns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchReturns = async () => {
      try {
        const res = await orderApi.getReturns();
        setReturns(res || []);
      } catch (err) {
        console.error('Failed to load returns', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchReturns();
  }, []);

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          <div className="lg:col-span-9 space-y-6">
            <div className="pb-6 border-b border-slate-200">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                Returns & Refund Requests
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Track inspection status, shipping labels, and payment reversals
              </p>
            </div>

            {isLoading ? (
              <div className="py-16 text-center">
                <div className="w-8 h-8 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin mx-auto" />
              </div>
            ) : returns.length > 0 ? (
              <div className="space-y-4">
                {returns.map((ret) => (
                  <div
                    key={ret.id}
                    className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black text-slate-900">{ret.id}</span>
                          <StatusBadge status={ret.status} />
                        </div>
                        <span className="text-[11px] text-slate-400 mt-0.5 block">
                          Linked to Order #{ret.orderId} • Requested on {new Date(ret.requestedAt).toLocaleDateString()}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-black text-emerald-600 block">
                          Refund: {formatPrice(ret.refundAmount)}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          Label: {ret.trackingNumber || 'Pending'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <img
                        src={ret.productImage || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                        alt={ret.productName}
                        className="w-14 h-14 rounded-2xl object-cover border border-slate-100"
                      />
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">{ret.productName}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Reason: <strong className="text-slate-700 font-semibold">{ret.reason}</strong>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center shadow-xs">
                <RotateCcw className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h4 className="text-base font-bold text-slate-900 mb-1">No return requests found</h4>
                <p className="text-xs text-slate-500 mb-6 max-w-sm mx-auto">
                  You can initiate a return on any delivered order within 30 days of receipt.
                </p>
                <Link to="/orders">
                  <Button variant="primary" size="sm">
                    View Delivered Orders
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

export default Returns;
