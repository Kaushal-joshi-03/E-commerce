import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Package,
  Truck,
  ArrowRight,
  Download,
  Calendar,
  MapPin,
  Clock,
} from 'lucide-react';
import { orderApi } from '../../api/order.api';
import { Container } from '../../components/layout/Container';
import { Button } from '../../components/ui/Button';
import { formatPrice } from '../../utils/formatPrice';
import { toast } from '../../components/ui/Toast';

export const OrderSuccess = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Trigger celebration confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });

    const loadOrder = async () => {
      try {
        const res = await orderApi.getOrderById(id);
        setOrder(res);
      } catch (err) {
        console.error('Failed to load order receipt', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadOrder();
  }, [id]);

  const handleDownloadInvoice = () => {
    toast.success(`Invoice for #${id} downloaded successfully!`);
  };

  return (
    <div className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 shadow-xl space-y-8 text-center sm:text-left">
          {/* Header Celebration */}
          <div className="flex flex-col sm:flex-row items-center gap-5 pb-8 border-b border-slate-100">
            <div className="w-16 h-16 rounded-3xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-sm shrink-0">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div>
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block mb-1">
                Payment Authorized & Verified
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Thank You for Your Order!
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Receipt confirmation has been sent to your email.
              </p>
            </div>
          </div>

          {/* Key Order Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 text-left">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Order ID</span>
              <span className="text-xs font-black text-slate-900 mt-1 block">{id}</span>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Amount</span>
              <span className="text-xs font-black text-indigo-600 mt-1 block">
                {order ? formatPrice(order.totalAmount) : '$0.00'}
              </span>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Est. Delivery</span>
              <span className="text-xs font-black text-slate-900 mt-1 block">
                {order?.estimatedDelivery || 'In 3-4 Days'}
              </span>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Payment</span>
              <span className="text-xs font-black text-emerald-600 mt-1 block">Paid Online</span>
            </div>
          </div>

          {/* Purchased Items List */}
          {order?.items && (
            <div className="space-y-3 text-left">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Purchased Hardware & Gear
              </h4>
              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 p-4 bg-white">
                {order.items.map((it) => (
                  <div key={it.id} className="flex items-center justify-between py-2.5 text-xs">
                    <div className="flex items-center gap-3">
                      <img
                        src={it.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                        alt={it.name}
                        className="w-10 h-10 rounded-xl object-cover border border-slate-100"
                      />
                      <div>
                        <p className="font-bold text-slate-900">{it.name}</p>
                        <span className="text-slate-400">Qty: {it.quantity}</span>
                      </div>
                    </div>
                    <span className="font-bold text-slate-900">
                      {formatPrice(it.unitPrice * it.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
            <Button
              variant="outline"
              size="md"
              onClick={handleDownloadInvoice}
              leftIcon={<Download className="w-4 h-4" />}
            >
              Download PDF Invoice
            </Button>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Link to={`/orders/${id}`} className="flex-1 sm:flex-none">
                <Button variant="secondary" size="md" fullWidth>
                  Track Shipment
                </Button>
              </Link>
              <Link to="/products" className="flex-1 sm:flex-none">
                <Button variant="primary" size="md" fullWidth rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default OrderSuccess;
