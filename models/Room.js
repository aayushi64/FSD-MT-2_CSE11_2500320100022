import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  roomType: {
    type: String,
    required: true,
    enum: ["single", "double", "delux"]
  },

  pricePerNight: {
    type: Number,
    required: true,
    min: 0
  },

  capacity: {
    type: Number,
    required: true,
    min: 1,
    validate: Number.isInteger
  },

  amenities: {
    type: [String],
    default: []
  },

  status: {
    type: String,
    enum: ["Available", "maintenance"],
    default: "Available"
  },

  createdAt: {
    type: Date,
    default: Date.now,
    immutable: true
  }
});

export default mongoose.model("Room", roomSchema);