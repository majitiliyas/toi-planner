import mongoose from "mongoose";
import crypto from "crypto";

export const STATUSES = ["invited", "coming", "declined"];

const guestSchema = new mongoose.Schema(
  {
    // Every guest belongs to one toi. ref: "Toi" lets us use populate("toi").
    toi: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Toi",
      required: true,
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [60, "Name must be at most 60 characters"],
    },
    phone: {
      type: String,
      trim: true,
      match: [/^\+?\d{10,12}$/, "Phone must be 10-12 digits, for example +77011234567"],
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: "Choose a status from the list" },
      default: "invited",
    },
    adults: {
      type: Number,
      required: [true, "Number of adults is required"],
      min: [1, "At least 1 adult"],
      max: [10, "At most 10 adults"],
      default: 1,
    },
    kids: {
      type: Number,
      required: [true, "Number of kids is required (0 if none)"],
      min: [0, "Kids cannot be negative"],
      max: [10, "At most 10 kids"],
      default: 0,
    },
    plusOne: {
      type: String,
      trim: true,
      maxlength: [100, "\"Coming with\" must be at most 100 characters"],
    },
    comment: {
      type: String,
      trim: true,
      maxlength: [300, "Comment must be at most 300 characters"],
    },
    // Short random code for the personal RSVP link (/rsvp/<code>).
    // The _id is not used in the link, so nobody can guess another guest's link.
    code: {
      type: String,
      unique: true,
      default: () => crypto.randomBytes(3).toString("hex"),
    },
  },
  { timestamps: true }
);

export const Guest = mongoose.model("Guest", guestSchema);
