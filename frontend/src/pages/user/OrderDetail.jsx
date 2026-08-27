import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  RotateCcw,
  Ban,
  MapPin,
  CreditCard,
  Phone,
  Truck,
  CheckCircle2,
} from 'lucide-react';
import { orderApi } from '../../api/order.api';
import { Container } from '../../components/layout/Container';
import { Sidebar } from '../../components/layout/Sidebar';
import { OrderStatusTracker } from '../../components/order/OrderStatusTracker';
import { OrderItemRow } from '../../components/order/OrderItemRow';
import { ReturnModal } from '../../components/order/ReturnModal';
import { StatusBadge } from '../../components/dashboard/StatusBadge';
import { Button } from '../../components/ui/Button';
import { toast } from '../../components/ui/Toast';
import { formatPrice } from '../../utils/formatPrice';

export const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Return Modal State
  const [returnItem, setReturnItem] = useState(null);
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);

  const fetchOrder = async () => {
    try {
      const res = await orderApi.getOrderById(id);
      setOrder(res);
    } catch (err) {
      console.error('Failed to load order detail', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handleCancelOrder = async () => {
    if (!window.confirm('Are you sure you wish to cancel this order?')) return;
    try {
      await orderApi.cancelOrder(id, 'Cancelled by user');
      toast.success('Order cancelled and refund queued.');
      fetchOrder();
    } catch (err) {
      toast.error(err.message || 'Failed to cancel order');
    }
  };

  const handleInitiateReturn = (item) => {
    setReturnItem(item);
    setIsReturnModalOpen(true);
  };

  const handleSubmitReturn = async (returnData) => {
    try {
      await orderApi.initiateReturn(returnData);
      toast.success('Return requested! Prepaid shipping label generated.');
      setIsReturnModalOpen(false);
      fetchOrder();
    } catch (err) {
      toast.error(err.message || 'Failed to initiate return');
    }
  };

  if (isLoading) {
    return (
      <Container className="py-20 text-center">
        <div className="w-8 h-8 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin mx-auto" />
      </Container>
    );
  }

  if (!order) {
    return (
      <Container className="py-20 text-center">
        <h3 className="text-lg font-bold text-slate-900 mb-2">Order Not Found</h3>
        <p className="text-xs text-slate-500 mb-6">Could not find record for order #{id}</p>
        <Link to="/orders">
          <Button variant="primary">Return to Orders</Button>
        </Link>
      </Container>
    );
  }

  const canCancel = ['PENDING', 'PROCESSING'].includes(order.status);

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          <div className="lg:col-span-9 space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <Link to="/orders" className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50">
                  <ArrowLeft className="w-4 h-4 text-slate-600" />
                </Link>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      Order #{order.id}
                    </h1>
                    <StatusBadge status={order.status} />
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Placed on {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toast.success(`Invoice for #${order.id} downloaded.`)}
                  leftIcon={<Download className="w-3.5 h-3.5" />}
                >
                  Invoice PDF
                </Button>

                {canCancel && (
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={handleCancelOrder}
                    leftIcon={<Ban className="w-3.5 h-3.5" />}
                  >
                    Cancel Order
                  </Button>
                )}
              </div>
            </div>

            {/* Stepper Status Tracker */}
            <OrderStatusTracker
              currentStatus={order.status}
              trackingNumber={order.trackingNumber}
              carrier={order.carrier}
              estimatedDelivery={order.estimatedDelivery}
              timeline={order.timeline}
            />

            {/* Order Items */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Order Items ({order.items?.length || 0})
              </h3>
              <div className="divide-y divide-slate-100">
                {order.items?.map((it) => (
                  <OrderItemRow
                    key={it.id}
                    item={it}
                    orderStatus={order.status}
                    onInitiateReturn={handleInitiateReturn}
                  />
                ))}
              </div>
            </div>

            {/* Delivery & Financial Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Shipping Address */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900">
                  <MapPin className="w-4 h-4 text-indigo-600" />
                  <span>Delivery Address</span>
                </div>
                <div className="text-xs text-slate-600 space-y-1 pt-1 font-medium">
                  <p className="font-bold text-slate-900">{order.shippingAddress?.name}</p>
                  <p>{order.shippingAddress?.street}</p>
                  <p>
                    {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode}
                  </p>
                  <p>{order.shippingAddress?.country}</p>
                  {order.shippingAddress?.phone && <p>Contact: {order.shippingAddress?.phone}</p>}
                </div>
              </div>

              {/* Payment Receipt */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900">
                  <CreditCard className="w-4 h-4 text-emerald-600" />
                  <span>Payment Details</span>
                </div>
                <div className="space-y-2 pt-1 text-xs font-semibold text-slate-600">
                  <div className="flex justify-between">
                    <span>Payment Method</span>
                    <span className="font-bold text-slate-900">{order.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-slate-900">{formatPrice(order.subtotal)}</span>
                  </div>
                  {order.discount > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span>Discount</span>
                      <span>-{formatPrice(order.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Sales Tax</span>
                    <span className="font-bold text-slate-900">{formatPrice(order.tax)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-bold text-slate-900">
                      {order.shippingFee === 0 ? 'Free' : formatPrice(order.shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-100 text-sm font-black text-slate-900">
                    <span>Total Paid</span>
                    <span className="text-indigo-600">{formatPrice(order.totalAmount)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Return Modal */}
      <ReturnModal
        isOpen={isReturnModalOpen}
        onClose={() => setIsReturnModalOpen(false)}
        item={returnItem}
        orderId={order.id}
        onSubmitReturn={handleSubmitReturn}
      />
    </div>
  );
};

export default OrderDetail;
