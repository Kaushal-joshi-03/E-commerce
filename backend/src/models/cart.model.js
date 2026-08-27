import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    variantSku: {
      type: String,
      trim: true,
      default: null,
    },
    quantity: {
      type: Number,
      required: true,
      min: [1, 'Quantity must be at least 1'],
      default: 1,
    },
    priceSnapshot: {
      type: Number,
      required: true,
      min: 0,
    },
    titleSnapshot: {
      type: String,
      required: true,
    },
    imageSnapshot: {
      type: String,
      default: '',
    },
  },
  { _id: true, timestamps: true }
);

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    items: [cartItemSchema],
    coupon: {
      code: { type: String, trim: true, uppercase: true, default: null },
      discountPercentage: { type: Number, default: 0, min: 0, max: 100 },
      maxDiscount: { type: Number, default: 0, min: 0 },
    },
  },
  {
    timestamps: true,
  }
);

// Virtual for subtotal
cartSchema.virtual('subtotal').get(function () {
  if (!this.items || this.items.length === 0) return 0;
  return this.items.reduce((total, item) => total + (item.priceSnapshot * item.quantity), 0);
});

export const Cart = mongoose.model('Cart', cartSchema);
export default Cart;
