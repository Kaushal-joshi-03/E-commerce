import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  CreditCard,
  ShieldCheck,
  Lock,
  ArrowRight,
  Truck,
  CheckCircle2,
  AlertCircle,
  QrCode,
  DollarSign,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { orderApi } from '../../api/order.api';
import { paymentApi } from '../../api/payment.api';
import { Container } from '../../components/layout/Container';
import { AddressSelector } from '../../components/order/AddressSelector';
import { OrderSummaryCard } from '../../components/cart/OrderSummaryCard';
import { Button } from '../../components/ui/Button';
import { toast } from '../../components/ui/Toast';
import { formatPrice } from '../../utils/formatPrice';

export const Checkout = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const { items, totalItems, subtotal, discountAmount, tax, shippingFee, grandTotal, clearCart } =
    useCart();

  const [addresses, setAddresses] = useState(user?.addresses || []);
  const [selectedAddressId, setSelectedAddressId] = useState(
    user?.addresses?.[0]?.id || ''
  );
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAddAddress = (newAddr) => {
    const updated = [...addresses, newAddr];
    setAddresses(updated);
    setSelectedAddressId(newAddr.id);
    updateUser({ addresses: updated });
    toast.success('Address saved and selected');
  };

  const selectedAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  const handlePayAndPlaceOrder = async () => {
    if (!selectedAddress) {
      toast.error('Please select or add a shipping address');
      return;
    }

    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setIsProcessing(true);

    try {
      if (paymentMethod === 'razorpay' && window.Razorpay) {
        // 1. Create order on backend / Razorpay
        const rzpOrder = await paymentApi.createRazorpayOrder({
          amount: grandTotal,
          currency: 'USD',
          receipt: 'rcpt_' + Date.now(),
        });

        // 2. Open Razorpay Modal
        const options = {
          key: rzpOrder.keyId || 'rzp_test_mockKey',
          amount: rzpOrder.amount,
          currency: rzpOrder.currency,
          name: 'AURORA Marketplace',
          description: `Order for ${totalItems} items`,
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100',
          order_id: rzpOrder.id,
          handler: async (response) => {
            try {
              // 3. Verify Payment
              await paymentApi.verifyRazorpayPayment(response);

              // 4. Create Order
              const created = await orderApi.createOrder({
                items,
                shippingAddress: selectedAddress,
                subtotal,
                tax,
                discount: discountAmount,
                shippingFee,
                totalAmount: grandTotal,
                paymentMethod: 'Razorpay / UPI / Card',
                paymentId: response.razorpay_payment_id,
              });

              clearCart();
              toast.success('Payment authorized and order confirmed!');
              navigate(`/order-success/${created.id}`);
            } catch (err) {
              toast.error(err.message || 'Payment verification failed');
            }
          },
          prefill: {
            name: user?.name || selectedAddress.name,
            email: user?.email || 'customer@aurora.io',
            contact: selectedAddress.phone || '+15552348901',
          },
          theme: {
            color: '#4f46e5',
          },
          modal: {
            ondismiss: () => {
              setIsProcessing(false);
              toast.info('Payment window closed');
            },
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        // Fallback simulated payment or COD
        await new Promise((r) => setTimeout(r, 1200));

        const created = await orderApi.createOrder({
          items,
          shippingAddress: selectedAddress,
          subtotal,
          tax,
          discount: discountAmount,
          shippingFee,
          totalAmount: grandTotal,
          paymentMethod: paymentMethod === 'cod' ? 'Cash on Delivery' : 'Direct Card Pay',
          paymentId: 'pay_simulated_' + Date.now(),
        });

        clearCart();
        toast.success('Order placed successfully!');
        navigate(`/order-success/${created.id}`);
      }
    } catch (err) {
      toast.error(err.message || 'Checkout failed');
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <Container className="py-20 text-center">
        <h2 className="text-xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
        <p className="text-xs text-slate-500 mb-6">Add items before accessing checkout.</p>
        <Link to="/products">
          <Button variant="primary">Return to Catalog</Button>
        </Link>
      </Container>
    );
  }

  return (
    <div className="py-8 sm:py-12">
      <Container>
        {/* Header */}
        <div className="pb-6 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Express Checkout
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Securely complete your acquisition with Razorpay or card
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
            <Lock className="w-4 h-4" />
            <span>256-Bit Encrypted</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
          {/* Main Form Steps */}
          <div className="lg:col-span-8 space-y-8">
            {/* Step 1: Shipping Address */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <h3 className="text-base font-bold text-slate-900">Destination & Shipping</h3>
              </div>

              <AddressSelector
                addresses={addresses}
                selectedAddressId={selectedAddressId}
                onSelectAddress={setSelectedAddressId}
                onAddAddress={handleAddAddress}
              />
            </div>

            {/* Step 2: Payment Gateway Selection */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <h3 className="text-base font-bold text-slate-900">Payment Gateway</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {/* Razorpay Option */}
                <div
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer select-none ${
                    paymentMethod === 'razorpay'
                      ? 'border-indigo-600 bg-indigo-50/20 ring-2 ring-indigo-600/10'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-indigo-600" />
                      <span className="text-xs font-bold text-slate-900">
                        Razorpay Global Pay
                      </span>
                    </div>
                    <span className="text-[10px] font-bold uppercase bg-indigo-600 text-white px-2 py-0.5 rounded">
                      Instant
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    Supports Cards, UPI, NetBanking, Apple Pay & Google Pay.
                  </p>
                </div>

                {/* Cash on Delivery */}
                <div
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer select-none ${
                    paymentMethod === 'cod'
                      ? 'border-indigo-600 bg-indigo-50/20 ring-2 ring-indigo-600/10'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-emerald-600" />
                      <span className="text-xs font-bold text-slate-900">
                        Cash on Delivery (COD)
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    Pay upon doorstep package delivery via cash or card.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3: Items In Order Review */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                  3
                </span>
                <h3 className="text-base font-bold text-slate-900">Item Review ({totalItems})</h3>
              </div>

              <div className="divide-y divide-slate-100">
                {items.map((it) => (
                  <div key={it.id || it.key} className="flex items-center justify-between py-3 text-xs">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={it.product?.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                        alt={it.product?.name}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-100 shrink-0"
                      />
                      <div className="min-w-0">
                        <h5 className="font-bold text-slate-900 truncate max-w-xs sm:max-w-md">
                          {it.product?.name}
                        </h5>
                        <span className="text-slate-400">Qty: {it.quantity}</span>
                      </div>
                    </div>
                    <span className="font-black text-slate-900 shrink-0">
                      {formatPrice((it.unitPrice || it.product?.price || 0) * it.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Checkout Summary Column */}
          <div className="lg:col-span-4 sticky top-24 space-y-4">
            <OrderSummaryCard showCheckoutBtn={false} />

            <Button
              variant="primary"
              size="xl"
              fullWidth
              isLoading={isProcessing}
              onClick={handlePayAndPlaceOrder}
              leftIcon={<ShieldCheck className="w-5 h-5 text-emerald-300" />}
            >
              Complete Order ({formatPrice(grandTotal)})
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Checkout;
