import mongoose from 'mongoose';

/**
 * Order Item Schema
 * Snapshot of product at purchase time
 */
const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    image: { type: String },
  },
  { _id: false }
);

/**
 * Order Schema
 */
const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    orderItems: [orderItemSchema],

    paymentMethod: {
      type: String,
      default: 'Stripe Checkout',
    },

    paymentResult: {
      id: String,
      status: String,
      email: String,
    },

    itemsPrice: Number,
    taxPrice: Number,
    totalPrice: Number,

    isPaid: {
      type: Boolean,
      default: false,
    },
    paidAt: Date,

    status: {
      type: String,
      default: 'Placed',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
