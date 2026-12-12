import mongoose from "mongoose";

export const TOI_TYPES = ["Wedding", "Sundet toi", "Tusau kesu", "Anniversary", "Other"];

const toiSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title must be at most 100 characters"],
    },
    type: {
      type: String,
      required: [true, "Choose the type of toi"],
      enum: { values: TOI_TYPES, message: "Choose the type of toi from the list" },
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
    },
    hall: {
      type: String,
      required: [true, "Hall is required"],
      trim: true,
      maxlength: [100, "Hall must be at most 100 characters"],
    },
    host: {
      type: String,
      required: [true, "Host name is required"],
      trim: true,
      maxlength: [60, "Host name must be at most 60 characters"],
    },
    budget: {
      type: Number,
      required: [true, "Budget is required"],
      min: [0, "Budget cannot be negative"],
    },
  },
  // Mongoose adds and updates createdAt and updatedAt by itself.
  { timestamps: true }
);

export const Toi = mongoose.model("Toi", toiSchema);
