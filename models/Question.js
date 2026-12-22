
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
    brandSlug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    brandName: {
      type: String,
      required: true,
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

questionSchema.index({ brandSlug: 1, createdAt: -1 });

const Question =
  mongoose.models.Question ||
  mongoose.model("Question", questionSchema);

export default Question;
