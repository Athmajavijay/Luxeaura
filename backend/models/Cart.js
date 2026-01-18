import mongoose from "mongoose";

/**
 * Each cart item stores:
 * - product reference
 * - quantity
 * - price snapshot (important for price consistency)
 */
const cartItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    // Snapshot of product price at time of adding to cart
    price: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
);

/**
 * Cart Schema
 * - One cart per user
 * - Totals are derived (never manually set)
 */
const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    items: [cartItemSchema],

    // Derived fields (computed automatically)
    totalQty: { type: Number, default: 0 },
    totalPrice: { type: Number, default: 0 },
  },
  { timestamps: true }
);

/**
 * PRE-SAVE HOOK
 * Always keeps totals consistent
 * This ensures:
 * - No controller/service forgets to update totals
 * - Single source of truth
 */
cartSchema.pre("save", function () {
  this.totalQty = this.items.reduce((acc, item) => acc + item.quantity, 0);

  this.totalPrice = this.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
});

export default mongoose.model("Cart", cartSchema);
