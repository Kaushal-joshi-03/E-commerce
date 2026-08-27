import React from 'react';
import { CheckCircle2, Clock, Truck, Package, Home, AlertCircle } from 'lucide-react';
import { cn } from '../../utils/cn';

const steps = [
  { key: 'PENDING', label: 'Order Placed', icon: Clock },
  { key: 'PROCESSING', label: 'Confirmed', icon: Package },
  { key: 'SHIPPED', label: 'Shipped', icon: Truck },
  { key: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', icon: Truck },
  { key: 'DELIVERED', label: 'Delivered', icon: Home },
];

export const OrderStatusTracker = ({
  currentStatus = 'PROCESSING',
  trackingNumber,
  carrier,
  estimatedDelivery,
  timeline = [],
  className,
}) => {
  if (currentStatus === 'CANCELLED') {
    return (
      <div className={cn('p-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-3', className)}>
        <AlertCircle className="w-6 h-6 text-rose-600 shrink-0" />
        <div>
          <h4 className="text-sm font-bold">Order Cancelled</h4>
          <p className="text-xs text-rose-600">This order has been cancelled and refunded if payment was captured.</p>
        </div>
      </div>
    );
  }

  // Find step index
  const statusIndexMap = {
    PENDING: 0,
    PROCESSING: 1,
    SHIPPED: 2,
    OUT_FOR_DELIVERY: 3,
    DELIVERED: 4,
    RETURN_REQUESTED: 4,
    RETURNED: 4,
  };

  const activeStepIdx = statusIndexMap[currentStatus] ?? 1;

  return (
    <div className={cn('bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-6', className)}>
      {/* Tracking Metadata Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Carrier & Tracking</span>
          <p className="text-sm font-bold text-slate-900 mt-0.5">
            {carrier || 'FedEx Priority'} • <span className="text-indigo-600">{trackingNumber || 'TRK-PENDING'}</span>
          </p>
        </div>
        {estimatedDelivery && (
          <div className="text-right">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Estimated Delivery</span>
            <p className="text-sm font-bold text-emerald-600 mt-0.5">{estimatedDelivery}</p>
          </div>
        )}
      </div>

      {/* Stepper Progress Bar */}
      <div className="relative py-2">
        <div className="hidden sm:block absolute top-1/2 left-6 right-6 -translate-y-1/2 h-1 bg-slate-100 rounded-full z-0">
          <div
            className="h-full bg-indigo-600 rounded-full transition-all duration-500"
            style={{ width: `${(activeStepIdx / (steps.length - 1)) * 100}%` }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 relative z-10">
          {steps.map((step, idx) => {
            const isCompleted = idx < activeStepIdx;
            const isCurrent = idx === activeStepIdx;
            const StepIcon = step.icon;

            return (
              <div key={step.key} className="flex flex-col items-center text-center">
                <div
                  className={cn(
                    'w-10 h-10 rounded-2xl flex items-center justify-center transition-all mb-2',
                    isCompleted
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-500/30'
                      : isCurrent
                      ? 'bg-indigo-600 text-white ring-4 ring-indigo-100 shadow-md shadow-indigo-500/30 animate-pulse'
                      : 'bg-slate-100 text-slate-400 border border-slate-200'
                  )}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <StepIcon className="w-5 h-5" />
                  )}
                </div>
                <span
                  className={cn(
                    'text-xs font-bold',
                    isCompleted || isCurrent ? 'text-slate-900' : 'text-slate-400'
                  )}
                >
                  {step.label}
                </span>
                {isCurrent && (
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider mt-0.5">
                    In Progress
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Timeline entries if provided */}
      {timeline.length > 0 && (
        <div className="pt-5 border-t border-slate-100 space-y-3">
          <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Activity History</h5>
          <div className="space-y-3">
            {timeline.map((item, i) => (
              <div key={i} className="flex items-start gap-3 text-xs">
                <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                <div className="flex-1">
                  <span className="font-bold text-slate-800">{item.status}</span>
                  <p className="text-slate-500 text-[11px]">{item.description}</p>
                </div>
                <span className="text-[10px] text-slate-400 font-semibold shrink-0">{item.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderStatusTracker;
