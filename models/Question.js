
import mongoose from "mongoose";

const replySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
  },
  { timestamps: true }
);

const questionSchema = new mongoose.Schema(
  {
    // New context system
    contextType: {
      type: String,
      enum: ["brand", "product", "gift-card", "order", "page"],
      trim: true,
      lowercase: true,
      index: true,
    },

    contextId: {
      type: String,
      trim: true,
      index: true,
    },

    // Legacy brand fields (optional)
    // Old brand questions will remain supported
    brandSlug: {
      type: String,
      lowercase: true,
      trim: true,
      index: true,
    },

    brandName: {
      type: String,
      trim: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    question: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },

    replies: [replySchema],
  },
  { timestamps: true }
);

// Context-based index
questionSchema.index({
  contextType: 1,
  contextId: 1,
  createdAt: -1,
});

// Legacy brand-based index
questionSchema.index({
  brandSlug: 1,
  createdAt: -1,
});

// Remove previously cached model during development
if (mongoose.models.Question) {
  delete mongoose.models.Question;
}

// Compile updated model
const Question = mongoose.model("Question", questionSchema);

export default Question;
