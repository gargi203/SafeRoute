import mongoose from "mongoose";

const sosSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    location: {
      type: String,
      default: "Unknown Location",
    },

    status: {
      type: String,
      default: "Active",
    },

  },
  {
    timestamps: true,
  }
);

const SOS = mongoose.model(
  "SOS",
  sosSchema
);

export default SOS;