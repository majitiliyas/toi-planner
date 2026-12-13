import mongoose from "mongoose";

const giftSchema = new mongoose.Schema(
  {
    // A gift has two references: the toi it was given at and the guest who gave it.
    toi: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Toi",
      required: true,
    },
    guest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Guest",
      required: true,
    },
    item: {
      type: String,
      required: [true, "Gift name is required"],
      trim: true,
      maxlength: [100, "Gift name must be at most 100 characters"],
    },
    // Not required: sometimes the family does not know the price.
    value: {
      type: Number,
      min: [0, "Value cannot be negative"],
    },
  },
  { timestamps: true }
);

export const Gift = mongoose.model("Gift", giftSchema);
