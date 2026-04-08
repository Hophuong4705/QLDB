import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      index: true
    },

    phone: {
      type: String,
      required: true,
      index: true
    },

    email: {
      type: String,
      trim: true
    },

    address: {
      type: String,
      trim: true
    },

    city: {
      type: String,
      index: true
    },

    company: {
      type: String,
      index: true
    },

    group: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
      index: true
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    isFavorite: {
      type: Boolean,
      default: false,
      index: true
    },

    interactionCount: {
      type: Number,
      default: 0,
      index: true
    }
  },
  { timestamps: true }
);


contactSchema.index({ fullName: 1, user: 1 });
contactSchema.index({ group: 1, user: 1 });
contactSchema.index({ city: 1, user: 1 });
contactSchema.index({ company: 1, user: 1 });

export default mongoose.model("Contact", contactSchema);