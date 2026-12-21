
import mongoose from "mongoose";

const favouriteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Same user aik product ko dobara favourite na kar sake.
favouriteSchema.index(
  { userId: 1, productId: 1 },
  { unique: true }
);

const Favourite =
  mongoose.models.Favourite ||
  mongoose.model("Favourite", favouriteSchema);

export default Favourite;
