
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    brand: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    oldPrice: {
      type: Number,
      default: null,
      min: 0,
    },

    rating: {
      type: Number,
      default: 0,
    },

    category: {
      type: String,
      required: true,
    },

    pet: {
      type: String,
      default: "",
    },

    rossicon: {
      type: Boolean,
      default: false,
    },

    badge: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    images: {
      type: [String],
      default: [],
    },

    sizes: {
      type: [String],
      default: [],
    },

    flavours: {
      type: [String],
      default: [],
    },

    defaultSize: {
      type: String,
      default: "",
    },

    defaultFlavour: {
      type: String,
      default: "",
    },

    stock: {
      type: String,
      default: "In Stock",
    },

    delivery: {
      type: String,
      default: "",
    },

    details: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    hutPass: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    buyOnce: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    offers: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },

    createdBy: {
      type: String,
      enum: ["platform", "seller"],
      default: "platform",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product =
  mongoose.models.Product ||
  mongoose.model("Product", productSchema);

export default Product;
