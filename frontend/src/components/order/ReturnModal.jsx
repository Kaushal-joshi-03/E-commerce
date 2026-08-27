import React, { useState } from 'react';
import { RotateCcw, AlertCircle } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { formatPrice } from '../../utils/formatPrice';

const returnReasons = [
  'Defective / Not functioning properly',
  'Item arrived damaged in transit',
  'Different from description / wrong item sent',
  'Bought by mistake / Changed mind',
  'Quality not as expected',
];

export const ReturnModal = ({
  isOpen,
  onClose,
  item,
  orderId,
  onSubmitReturn,
}) => {
  const [reason, setReason] = useState(returnReasons[0]);
  const [comments, setComments] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!item) return null;

  const refundAmount = (item.unitPrice || 0) * (item.quantity || 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmitReturn({
        orderId,
        itemId: item.id || item.productId,
        productName: item.name,
        productImage: item.image,
        reason,
        comments,
        refundAmount,
      });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Request Item Return & Refund"
      subtitle={`Order #${orderId}`}
      size="md"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" isLoading={isSubmitting} onClick={handleSubmit}>
            Submit Return Request
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Item Summary */}
        <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
          <img
            src={item.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
            alt={item.name}
            className="w-14 h-14 rounded-xl object-cover border border-slate-200"
          />
          <div className="flex-1 min-w-0">
            <h5 className="text-xs font-bold text-slate-900 truncate">{item.name}</h5>
            <p className="text-[11px] text-slate-500">Qty: {item.quantity}</p>
            <p className="text-xs font-black text-slate-900 mt-0.5">
              Estimated Refund: {formatPrice(refundAmount)}
            </p>
          </div>
        </div>

        {/* Reason Selector */}
        <div>
          <label className="text-xs font-bold text-slate-800 block mb-1.5">
            Reason for Return <span className="text-rose-500">*</span>
          </label>
          <select
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full text-xs font-semibold px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 outline-none bg-white"
          >
            {returnReasons.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        {/* Additional Details */}
        <div>
          <label className="text-xs font-bold text-slate-800 block mb-1.5">
            Additional Details (Optional)
          </label>
          <textarea
            rows={3}
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Describe the issue with the product..."
            className="w-full text-xs font-medium px-3.5 py-2 rounded-xl border border-slate-200 focus:border-indigo-500 outline-none resize-none"
          />
        </div>

        <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 text-[11px] text-indigo-900 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
          <span>
            Once approved, an instant prepaid shipping label will be generated. The refund will be credited back to your original payment method.
          </span>
        </div>
      </form>
    </Modal>
  );
};

export default ReturnModal;
