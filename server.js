import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "node:dns";

import Room from "./models/Room.js";
import Customer from "./models/Customer.js";
import Booking from "./models/Booking.js";

dotenv.config();

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Common error handling
function handleError(res, error) {
  if (error.code === 11000) {
    return res.status(409).json({
      error: "Duplicate value already exists"
    });
  }

  if (
    error.name === "ValidationError" ||
    error.name === "CastError"
  ) {
    return res.status(400).json({
      error: error.message
    });
  }

  return res.status(500).json({
    error: "Server error"
  });
}


// =======================================
// MODULE 1: ROOM MANAGEMENT
// =======================================


// API 1: Add Room
app.post("/api/rooms", async (req, res) => {
  try {
    const room = await Room.create(req.body);

    res.status(201).json({
      message: "Room added successfully",
      room
    });
  } catch (error) {
    handleError(res, error);
  }
});


// API 2: Get All Rooms
app.get("/api/rooms", async (req, res) => {
  try {
    const rooms = await Room.find();

    res.status(200).json(rooms);
  } catch (error) {
    handleError(res, error);
  }
});


// API 3: Get Room by ID
app.get("/api/rooms/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        error: "Invalid room ID"
      });
    }

    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        error: "Room not found"
      });
    }

    res.status(200).json(room);
  } catch (error) {
    handleError(res, error);
  }
});


// API 4: Update Room
app.put("/api/rooms/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        error: "Invalid room ID"
      });
    }

    const room = await Room.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!room) {
      return res.status(404).json({
        error: "Room not found"
      });
    }

    res.status(200).json({
      message: "Room updated successfully",
      room
    });
  } catch (error) {
    handleError(res, error);
  }
});


// API 5: Delete Room
app.delete("/api/rooms/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        error: "Invalid room ID"
      });
    }

    const room = await Room.findByIdAndDelete(req.params.id);

    if (!room) {
      return res.status(404).json({
        error: "Room not found"
      });
    }

    res.status(200).json({
      message: "Room deleted successfully"
    });
  } catch (error) {
    handleError(res, error);
  }
});


// =======================================
// MODULE 2: CUSTOMER MANAGEMENT
// =======================================


// API 6: Register Customer
app.post("/api/customers", async (req, res) => {
  try {
    const customer = await Customer.create(req.body);

    res.status(201).json({
      message: "Customer registered successfully",
      customer
    });
  } catch (error) {
    handleError(res, error);
  }
});


// API 7: Get All Customers
app.get("/api/customers", async (req, res) => {
  try {
    const customers = await Customer.find();

    res.status(200).json(customers);
  } catch (error) {
    handleError(res, error);
  }
});


// API 8: Get Customer by ID
app.get("/api/customers/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        error: "Invalid customer ID"
      });
    }

    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({
        error: "Customer not found"
      });
    }

    res.status(200).json(customer);
  } 