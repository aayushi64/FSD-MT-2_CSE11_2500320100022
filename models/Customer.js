import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: /^\S+@\S+\.\S+$/
  },

  phone: {
    type: String,
    required: true,
    trim: true
  },

  address: {
    type: String,
    required: true,
    trim: true
  },

  idProofType: {
    type: String,
    required: true,
    enum: ["Aadhar", "Passport", "Driving License"]
  },

  createdAt: {
    type: Date,
    default: Date.now,
    immutable: true
  }
});

export default mongoose.model("Customer", customerSchema);