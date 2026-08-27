import mongoose from 'mongoose';
import { RETURN_STATUS, RETURN_STATUS_LIST } from '../constants/returnStatus.js';

const returnItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    variantSku: {
      type: String,
      default: null,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: true }
);

const returnSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
      index: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    items: [returnItemSchema],
    reason: {
      type: String,
      required: [true, 'Return reason is required'],
      trim: true,
      maxlength: 500,
    },
    refundAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: RETURN_STATUS_LIST,
      default: RETURN_STATUS.REQUESTED,
      index: true,
    },
    adminNotes: {
      type: String,
      trim: true,
      default: null,
    },
    processedAt: {
      type: Date,
      default: null,
    },
    processedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

returnSchema.index({ user: 1, createdAt: -1 });
returnSchema.index({ status: 1, createdAt: -1 });

export const Return = mongoose.model('Return', returnSchema);
export default Return;
