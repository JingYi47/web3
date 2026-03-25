import mongoose from "mongoose";

const userBehaviorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      default: null,
    },

    action: {
      type: String,
      enum: ["view", "search", "cart", "buy", "wishlist", "abandon"],
      required: true,
    },

    keyword: {
      type: String,
      default: null,
    },
    score: { type: Number, default: 1 },
  },

  {
    timestamps: true,
  },
);

export default mongoose.models.Behavior ||
  mongoose.model("Behavior", userBehaviorSchema);
